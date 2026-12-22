import path from 'path';
import { HOME_DIR } from './builder.mjs';
import { readState } from './anti-ai-rules.mjs';
import {
  applyPatch,
  collectFailures,
  installHook,
  LOCK_HOOK,
  readRecords,
  removeHook,
  removeLockFiles,
  revertPatch,
  writeLockFiles,
} from './lock-config.mjs';
import { removeEmptyAncestors } from './targets.mjs';

const LOCK_DIR = path.join(HOME_DIR, '.config', 'trrunner', 'lock');
const TIMEOUT_SECONDS = 20;
const OPENCODE_FILE = path.join('.config', 'opencode', 'opencode.json');

function slashed(filePath) {
  return filePath.replaceAll('\\', '/');
}

function devinConfig() {
  return process.platform === 'win32'
    ? path.join(HOME_DIR, 'AppData', 'Roaming', 'devin', 'config.json')
    : path.join(HOME_DIR, '.config', 'devin', 'config.json');
}

function hookTargets(lang) {
  const command = (agent) => `node "${slashed(path.join(LOCK_DIR, LOCK_HOOK))}" ${lang} ${agent}`;
  const grouped = (agent, timeout = TIMEOUT_SECONDS) => ({
    matcher: '.*',
    hooks: [
      {
        type: 'command',
        command: command(agent),
        timeout,
      },
    ],
  });
  const target = (parts, keys, entry, base = {}) => ({
    file: path.join(HOME_DIR, ...parts),
    keys,
    entry,
    base,
  });
  const windsurf = [
    'pre_write_code',
    'pre_run_command',
    'pre_mcp_tool_use',
  ].map((event) => target(['.codeium', 'windsurf', 'hooks.json'], ['hooks', event], {
    command: command('windsurf'),
    show_output: true,
  }));
  return [
    target(['.cursor', 'hooks.json'], ['hooks', 'preToolUse'], {
      command: command('cursor'),
      timeout: TIMEOUT_SECONDS,
      failClosed: true,
    }, { version: 1 }),
    target(['.codex', 'hooks.json'], ['hooks', 'PreToolUse'], grouped('codex')),
    target(['.gemini', 'settings.json'], ['hooks', 'BeforeTool'], grouped('gemini', TIMEOUT_SECONDS * 1000)),
    target(['.gemini', 'config', 'hooks.json'], ['trrunner-lock', 'PreToolUse'], grouped('antigravity')),
    target(['.copilot', 'hooks', 'trrunner-lock.json'], ['hooks', 'preToolUse'], {
      type: 'command',
      command: command('copilot'),
      timeoutSec: TIMEOUT_SECONDS,
    }, { version: 1 }),
    target(['.kiro', 'hooks', 'trrunner-lock.json'], ['hooks'], {
      name: 'trrunner-lock',
      trigger: 'PreToolUse',
      action: {
        type: 'command',
        command: command('kiro'),
      },
      timeout: TIMEOUT_SECONDS,
    }, { version: 'v1' }),
    {
      file: devinConfig(),
      keys: [
        'hooks',
        'PreToolUse',
      ],
      entry: grouped('devin'),
      base: {},
    },
    ...windsurf,
  ];
}

function rulesObject(value) {
  if (typeof value === 'string') {
    return { '*': value };
  }

  return value || {};
}

function denyPatterns(roots) {
  const edit = roots.map((root) => `${slashed(root)}/*`);
  const bash = roots.flatMap((root) => [
    `*${slashed(root)}*`,
    `*${root}*`,
  ]);
  return {
    edit: [...new Set(edit)],
    bash: [...new Set(bash)],
  };
}

function openCodePatch(roots) {
  const patterns = denyPatterns(roots);
  return {
    file: OPENCODE_FILE,
    build: (settings) => {
      if (Array.isArray(settings.permissions)) {
        const rules = (action, list) => list.map((resource) => ({
          action,
          resource,
          effect: 'deny',
        }));
        return {
          key: 'permissions',
          value: [
            ...settings.permissions,
            ...rules('edit', patterns.edit),
            ...rules('shell', patterns.bash),
          ],
        };
      }

      const permission = rulesObject(settings.permission);
      const denied = (list) => Object.fromEntries(list.map((pattern) => [
        pattern,
        'deny',
      ]));
      return {
        key: 'permission',
        value: {
          ...permission,
          edit: {
            ...rulesObject(permission.edit),
            ...denied(patterns.edit),
          },
          bash: {
            ...rulesObject(permission.bash),
            ...denied(patterns.bash),
          },
        },
      };
    },
  };
}

async function removeAgentLocks() {
  const targets = hookTargets('id');
  const records = await readRecords(LOCK_DIR);
  await collectFailures(targets, removeHook);
  await collectFailures(records, (record) => revertPatch(HOME_DIR, record));
  await removeLockFiles(LOCK_DIR);
  const files = [
    ...targets.map((target) => target.file),
    path.join(HOME_DIR, OPENCODE_FILE),
    path.join(LOCK_DIR, LOCK_HOOK),
  ];
  for (const file of files) {
    await removeEmptyAncestors(file, HOME_DIR);
  }
}

export async function syncAgentLocks(projects, lang) {
  const roots = [
    ...projects,
    HOME_DIR,
  ].filter((root) => readState(root).antiAi);
  await removeAgentLocks();
  if (roots.length === 0) {
    return [];
  }

  const records = [];
  const failed = await collectFailures(hookTargets(lang), installHook);
  const patchFailed = await collectFailures([openCodePatch(roots)], async (patch) => {
    records.push(await applyPatch(HOME_DIR, patch));
  });
  await writeLockFiles(LOCK_DIR, records);
  return [...new Set([
    ...failed,
    ...patchFailed.map((file) => path.join(HOME_DIR, file)),
  ])];
}
