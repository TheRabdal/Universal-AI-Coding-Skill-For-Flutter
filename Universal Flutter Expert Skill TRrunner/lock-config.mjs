import { promises as fs, existsSync } from 'fs';
import path from 'path';
import { isDeepStrictEqual } from 'util';
import { CLI_DIR } from './builder.mjs';
import { readSettings, writeSettings } from './claude-settings.mjs';

export const LOCK_HOOK = 'lock-hook.cjs';
const SCRIPTS = [
  LOCK_HOOK,
  'lock-tools.cjs',
  'guard-hook.cjs',
];
const STATE_FILE = 'state.json';

function isObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function withEntry(settings, [key, ...rest], entry) {
  if (rest.length === 0) {
    return {
      ...settings,
      [key]: [
        ...(settings[key] || []),
        entry,
      ],
    };
  }

  return {
    ...settings,
    [key]: withEntry(settings[key] || {}, rest, entry),
  };
}

function withoutEntry(settings, [key, ...rest]) {
  if (!settings[key]) {
    return settings;
  }

  const value = rest.length === 0
    ? settings[key].filter((item) => !JSON.stringify(item).includes(LOCK_HOOK))
    : withoutEntry(settings[key], rest);
  const next = {
    ...settings,
    [key]: value,
  };
  if (Object.keys(value).length === 0) {
    delete next[key];
  }

  return next;
}

function withoutBase(settings, base) {
  return isDeepStrictEqual(settings, base)
    ? {}
    : settings;
}

export async function installHook(target) {
  const settings = withoutEntry(await readSettings(target.file), target.keys);
  await writeSettings(target.file, {
    ...target.base,
    ...withEntry(settings, target.keys, target.entry),
  });
}

export async function removeHook(target) {
  if (!existsSync(target.file)) {
    return;
  }

  const settings = await readSettings(target.file);
  const next = withoutEntry(settings, target.keys);
  if (isDeepStrictEqual(settings, next)) {
    return;
  }

  await writeSettings(target.file, withoutBase(next, target.base));
}

function restoreObject(current, applied, previous) {
  const before = isObject(previous)
    ? previous
    : {};
  const next = { ...current };
  for (const key of Object.keys(applied)) {
    if (!isDeepStrictEqual(current[key], applied[key])) {
      continue;
    }

    delete next[key];
    if (key in before) {
      next[key] = before[key];
    }
  }

  return next;
}

function restoreValue(current, { applied, previous }) {
  if (isDeepStrictEqual(current, applied)) {
    return previous;
  }

  if (Array.isArray(current) && Array.isArray(applied)) {
    const added = applied.slice((previous || []).length);
    return current.filter((item) => !added.some((rule) => isDeepStrictEqual(rule, item)));
  }

  return isObject(current) && isObject(applied)
    ? restoreObject(current, applied, previous)
    : current;
}

export async function applyPatch(dir, patch) {
  const file = path.resolve(dir, patch.file);
  const settings = await readSettings(file);
  const change = patch.build(settings);
  if (!change) {
    return null;
  }

  await writeSettings(file, {
    ...settings,
    [change.key]: change.value,
  });
  return {
    file: patch.file,
    key: change.key,
    previous: settings[change.key],
    applied: change.value,
  };
}

export async function revertPatch(dir, record) {
  const file = path.resolve(dir, record.file);
  if (!existsSync(file)) {
    return;
  }

  const settings = await readSettings(file);
  const value = restoreValue(settings[record.key], record);
  const next = {
    ...settings,
    [record.key]: value,
  };
  if (value === undefined) {
    delete next[record.key];
  }

  await writeSettings(file, next);
}

export async function readRecords(lockDir) {
  return (await readSettings(path.join(lockDir, STATE_FILE))).records || [];
}

export async function writeLockFiles(lockDir, records) {
  await fs.mkdir(lockDir, { recursive: true });
  for (const name of SCRIPTS) {
    await fs.copyFile(path.join(CLI_DIR, name), path.join(lockDir, name));
  }

  await writeSettings(path.join(lockDir, STATE_FILE), { records });
}

export async function removeLockFiles(lockDir) {
  for (const name of [...SCRIPTS, STATE_FILE]) {
    await fs.rm(path.join(lockDir, name), { force: true });
  }
}

export async function collectFailures(items, action) {
  const failed = [];
  for (const item of items) {
    try {
      await action(item);
    } catch {
      failed.push(item.file);
    }
  }

  return failed;
}
