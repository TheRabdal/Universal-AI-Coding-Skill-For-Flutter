import { promises as fs } from 'fs';
import path from 'path';
import { ADAPTERS } from './adapters.mjs';
import { displayPaths } from './paths.mjs';
import { hasReminderHook, removeReminderHook } from './claude-settings.mjs';
import {
  isTRrunnerFile,
  isTRrunnerShared,
  removeSharedBlock,
} from './instructions.mjs';

export function isInstalled(entry) {
  if (entry.hook) {
    return hasReminderHook(entry.path);
  }

  if (entry.shared) {
    return isTRrunnerShared(entry.path);
  }

  return isTRrunnerFile(entry.path);
}

export function detectInstalledTargets(targetRoot) {
  const detected = [];
  for (const key of Object.keys(ADAPTERS)) {
    const adapter = ADAPTERS[key];
    const entries = adapter.paths(targetRoot).filter(isInstalled);
    if (entries.length === 0) {
      continue;
    }

    detected.push({
      id: key,
      label: `${adapter.icon} ${adapter.name}`,
      desc: displayPaths(targetRoot, entries.map((entry) => entry.path)),
      files: entries,
    });
  }

  return detected;
}

export async function removeEntry(entry) {
  if (entry.hook) {
    await removeReminderHook(entry.path);
    return;
  }

  if (entry.shared) {
    await removeSharedBlock(entry.path);
    return;
  }

  await fs.rm(entry.path, { force: true });
}

export async function removeEmptyAncestors(filePath, stopRoot) {
  let current = path.dirname(filePath);
  const resolvedStop = path.resolve(stopRoot);
  while (path.resolve(current) !== resolvedStop && path.resolve(current).startsWith(resolvedStop)) {
    try {
      await fs.rmdir(current);
      current = path.dirname(current);
    } catch {
      break;
    }
  }
}
