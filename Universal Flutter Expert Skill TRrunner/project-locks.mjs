import path from 'path';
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

const LOCK_FOLDER = '.trrunner-lock';
const TIMEOUT_SECONDS = 20;
const DENY = 'deny';
const INLINE_KEY = 'github.copilot.enable';

function hookTargets(root, lang) {
  const command = (agent) => `node ${LOCK_FOLDER}/${LOCK_HOOK} ${lang} ${agent}`;
  return [
    {
      file: path.join(root, '.cursor', 'hooks.json'),
      keys: [
        'hooks',
        'preToolUse',
      ],
      entry: {
        command: command('cursor'),
        timeout: TIMEOUT_SECONDS,
        failClosed: true,
      },
      base: { version: 1 },
    },
    {
      file: path.join(root, '.github', 'hooks', 'trrunner-lock.json'),
      keys: [
        'hooks',
        'preToolUse',
      ],
      entry: {
        type: 'command',
        command: command('copilot'),
        timeoutSec: TIMEOUT_SECONDS,
      },
      base: { version: 1 },
    },
    {
      file: path.join(root, '.kiro', 'hooks', 'trrunner-lock.json'),
      keys: ['hooks'],
      entry: {
        name: 'trrunner-lock',
        trigger: 'PreToolUse',
        action: {
          type: 'command',
          command: command('kiro'),
        },
        timeout: TIMEOUT_SECONDS,
      },
      base: { version: 'v1' },
    },
  ];
}

function openCodeRules(settings) {
  if (Array.isArray(settings.permissions)) {
    const rules = [
      'edit',
      'shell',
    ].map((action) => ({
      action,
      resource: '*',
      effect: DENY,
    }));
    return {
      key: 'permissions',
      value: [
        ...settings.permissions,
        ...rules,
      ],
    };
  }

  const permission = typeof settings.permission === 'string'
    ? { '*': settings.permission }
    : { ...(settings.permission || {}) };
  delete permission.edit;
  delete permission.bash;
  return {
    key: 'permission',
    value: {
      ...permission,
      edit: DENY,
      bash: DENY,
    },
  };
}

const PATCHES = [
  {
    file: 'opencode.json',
    build: openCodeRules,
  },
  {
    file: '.vscode/settings.json',
    build: () => ({
      key: INLINE_KEY,
      value: { '*': false },
    }),
  },
];

export async function removeProjectLocks(root) {
  const lockDir = path.join(root, LOCK_FOLDER);
  const targets = hookTargets(root, 'id');
  await collectFailures(targets, removeHook);
  await collectFailures(await readRecords(lockDir), (record) => revertPatch(root, record));
  await removeLockFiles(lockDir);
  const files = [
    ...targets.map((target) => target.file),
    ...PATCHES.map((patch) => path.join(root, patch.file)),
    path.join(lockDir, LOCK_HOOK),
  ];
  for (const file of files) {
    await removeEmptyAncestors(file, root);
  }
}

export async function installProjectLocks(root, lang) {
  await removeProjectLocks(root);
  const records = [];
  const failed = await collectFailures(hookTargets(root, lang), installHook);
  const patchFailed = await collectFailures(PATCHES, async (patch) => {
    records.push(await applyPatch(root, patch));
  });
  await writeLockFiles(path.join(root, LOCK_FOLDER), records);
  return [
    ...failed,
    ...patchFailed.map((file) => path.join(root, file)),
  ];
}
