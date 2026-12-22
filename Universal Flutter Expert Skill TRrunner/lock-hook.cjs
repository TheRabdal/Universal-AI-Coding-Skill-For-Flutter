const fs = require('fs');
const os = require('os');
const path = require('path');
const {
  TEXT,
  comparable,
  findRoot,
  isAntiAi,
  isReadOnly,
  lockedRoot,
  registeredProjects,
} = require('./guard-hook.cjs');
const { toolKind } = require('./lock-tools.cjs');

const [
  ,
  ,
  LANG,
  AGENT,
] = process.argv;
const LOCK_MARKER = 'lock-hook.cjs';
const GUARD_DIR = path.join(os.homedir(), '.config', 'trrunner');
const PATH_KEY = /path|file|uri|dir|folder|destination/i;
const PATCH_PATH = /^\*\*\* (?:(?:Add|Update|Delete) File|Move to): (.+)$/gm;
const SWITCH_OFF = /trrunner[^\n]*(\boff\b|\buninstall\b|\s-u\b)/i;

function parseArgs(value) {
  if (typeof value !== 'string') {
    return value || {};
  }

  try {
    return JSON.parse(value);
  } catch {
    return { input: value };
  }
}

function normalize(input) {
  const call = input.toolCall || {};
  const info = input.tool_info || {};
  const cascadeNames = {
    pre_run_command: 'run_command',
    pre_write_code: 'write_file',
  };
  const args = parseArgs(input.tool_input || input.toolArgs || call.args || info);
  const bases = [
    input.cwd,
    info.cwd,
    ...(input.workspace_roots || []),
    ...(input.workspacePaths || []),
    process.env.DEVIN_PROJECT_DIR,
    process.env.GEMINI_PROJECT_DIR,
  ].filter(Boolean).map(toNative);
  return {
    name: input.tool_name || input.toolName || call.name || cascadeNames[input.agent_action_name] || info.mcp_tool_name || '',
    args,
    bases: bases.length > 0
      ? bases
      : [process.cwd()],
  };
}

function toNative(value) {
  const plain = value.replace(/^file:\/\/(?=\/)/i, '');
  if (process.platform !== 'win32') {
    return plain;
  }

  return decodeUri(value, plain)
    .replace(/^\/([a-z]):/i, '$1:')
    .replace(/^\/([a-z])(?=\/|$)/i, '$1:/');
}

function decodeUri(value, plain) {
  if (!value.startsWith('file:')) {
    return plain;
  }

  try {
    return decodeURIComponent(plain);
  } catch {
    return plain;
  }
}

function stringsIn(value, key = '') {
  if (typeof value === 'string') {
    return [
      {
        key,
        value,
      },
    ];
  }

  if (!value || typeof value !== 'object') {
    return [];
  }

  return Object.entries(value).flatMap(([name, item]) => stringsIn(item, Array.isArray(value) ? key : name));
}

function pathsIn(args) {
  return stringsIn(args).flatMap((item) => {
    const patched = [...item.value.matchAll(PATCH_PATH)].map((match) => match[1].trim());
    const isPath = PATH_KEY.test(item.key) && item.value.length < 1000 && !item.value.includes('\n');
    return isPath
      ? [
        ...patched,
        item.value,
      ]
      : patched;
  }).map(toNative);
}

function realTarget(target) {
  let current = target;
  while (!fs.existsSync(current) && path.dirname(current) !== current) {
    current = path.dirname(current);
  }

  try {
    return path.join(fs.realpathSync.native(current), path.relative(current, target));
  } catch {
    return target;
  }
}

function lockedParent(target) {
  const root = [
    target,
    realTarget(target),
  ].map(findRoot).find((item) => item && isAntiAi(item));
  if (root) {
    return root;
  }

  return isAntiAi(os.homedir())
    ? os.homedir()
    : null;
}

function anyLocked(bases) {
  return [
    ...bases.map(lockedParent),
    ...registeredProjects().filter(isAntiAi),
  ].find(Boolean);
}

function isLockFile(target) {
  if (!path.relative(GUARD_DIR, target).startsWith('..') && !path.isAbsolute(path.relative(GUARD_DIR, target))) {
    return true;
  }

  try {
    return fs.readFileSync(target, 'utf8').includes(LOCK_MARKER);
  } catch {
    return false;
  }
}

function checkChange(args, bases) {
  const paths = pathsIn(args);
  if (paths.length === 0) {
    return bases.map(lockedParent).find(Boolean);
  }

  const targets = paths.flatMap((item) => bases.map((base) => path.resolve(base, item)));
  return targets.map(lockedParent).find(Boolean)
    || (targets.some(isLockFile) && anyLocked(bases));
}

function commandOf(args) {
  const command = args.command || args.CommandLine || args.command_line;
  if (Array.isArray(command)) {
    return command.join(' ');
  }

  return typeof command === 'string'
    ? command
    : stringsIn(args).map((item) => item.value).join('\n');
}

function checkCommand(args, bases) {
  const command = commandOf(args);
  if (command.trim() && isReadOnly(command)) {
    return null;
  }

  const folders = [
    ...bases,
    ...pathsIn(args).flatMap((item) => bases.map((base) => path.resolve(base, item))),
  ];
  const root = folders.map(lockedParent).find(Boolean)
    || bases.map((base) => lockedRoot(command, base)).find(Boolean);
  if (root) {
    return root;
  }

  const touchesLock = SWITCH_OFF.test(command)
    || /\.config\/trrunner|lock-hook\.cjs|guard-hook\.cjs/i.test(comparable(command));
  return touchesLock
    ? anyLocked(bases)
    : null;
}

function readInput() {
  try {
    return JSON.parse(fs.readFileSync(0, 'utf8').replace(/^\uFEFF/, ''));
  } catch {
    return {};
  }
}

function decide() {
  const text = TEXT[LANG] || TEXT.en;
  const { name, args, bases } = normalize(readInput());
  const kind = toolKind(name);
  if (kind === 'read') {
    return null;
  }

  if (kind === 'terminal') {
    const root = checkCommand(args, bases);
    return root
      ? text.terminal(root)
      : null;
  }

  const root = checkChange(args, bases);
  return root
    ? text.antiAi(root)
    : null;
}

const ALLOW = {
  antigravity: {},
  copilot: {},
  cursor: { permission: 'allow' },
  gemini: {},
};

function denial(reason) {
  return {
    antigravity: {
      decision: 'deny',
      reason,
    },
    codex: {
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: 'deny',
        permissionDecisionReason: reason,
      },
    },
    copilot: {
      permissionDecision: 'deny',
      permissionDecisionReason: reason,
    },
    cursor: {
      permission: 'deny',
      user_message: reason,
      agent_message: reason,
    },
    gemini: {
      decision: 'deny',
      reason,
    },
  }[AGENT];
}

function main() {
  const reason = decide();
  const output = reason
    ? denial(reason)
    : ALLOW[AGENT];
  if (output) {
    console.log(JSON.stringify(output));
    return;
  }

  if (reason) {
    console.error(reason);
    process.exitCode = 2;
  }
}

main();
