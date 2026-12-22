const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');

const END_MARKER = 'AKHIR INSTRUKSI';
const END_LINE = `## ${END_MARKER}`;
const WRITE_TOOLS = [
  'Edit',
  'Write',
  'NotebookEdit',
];
const TERMINAL_TOOLS = [
  'Bash',
  'PowerShell',
];
const READ_COMMANDS = [
  'cat',
  'cd',
  'dir',
  'echo',
  'find',
  'get-childitem',
  'get-content',
  'get-location',
  'grep',
  'head',
  'ls',
  'pwd',
  'rg',
  'select-string',
  'tail',
  'type',
  'wc',
];
const READ_GIT = [
  'blame',
  'diff',
  'log',
  'ls-files',
  'show',
  'status',
];
const UNSAFE_SHELL = /[`>()]|\$\{|\s-(delete|exec|execdir|ok|okdir|fprint\w*|fls)\b|\s--(output|pre|ext-diff)\b/;
const TEXT = {
  id: {
    terminal: (root) => `Mode Anti-AI aktif di project ${root}. Di terminal hanya perintah baca (misalnya ls, cat, grep, git status) yang diizinkan. Minta pengguna menjalankan perintah lain sendiri.`,
    antiAi: (root) => `Mode Anti-AI aktif di project ${root}. Jangan membuat atau mengubah file di sana. Bantu pengguna hanya sebagai mentor.`,
    unread: (file) => `Project ini dilindungi TRrunner. Baca dulu ${file} dengan tool Read sampai baris "${END_MARKER}" (lanjutkan dengan offset jika terpotong), lalu ulangi perubahan sesuai aturannya.`,
    context: (root, file) => `[TRrunner-guard] File ini milik project ${root} yang dilindungi TRrunner. Baca ${file} sampai baris "${END_MARKER}" dan patuhi seluruh aturannya, walaupun sesi ini dibuka dari folder lain.`,
  },
  en: {
    terminal: (root) => `Anti-AI mode is active in project ${root}. Only read commands (such as ls, cat, grep, git status) are allowed in the terminal. Ask the user to run other commands themselves.`,
    antiAi: (root) => `Anti-AI mode is active in project ${root}. Do not create or change files there. Help the user only as a mentor.`,
    unread: (file) => `This project is protected by TRrunner. First read ${file} with the Read tool up to the "${END_MARKER}" line (continue with offset if truncated), then retry the change following its rules.`,
    context: (root, file) => `[TRrunner-guard] This file belongs to project ${root}, which is protected by TRrunner. Read ${file} up to the "${END_MARKER}" line and follow all of its rules, even though this session was opened from another folder.`,
  },
};

function findRoot(target) {
  let current = target;
  while (true) {
    if (path.relative(current, os.homedir()) !== '' && fs.existsSync(path.join(current, '.trrunner'))) {
      return current;
    }

    const parent = path.dirname(current);
    if (parent === current) {
      return null;
    }

    current = parent;
  }
}

function isAntiAi(root) {
  const rulesFile = path.join(root, '.trrunner');
  return fs.existsSync(rulesFile)
    && fs.readFileSync(rulesFile, 'utf8').split(/\r?\n/).slice(0, 15).includes('# Anti-AI: ON');
}

function isReadCommand(part) {
  const [
    name = '',
    subcommand = '',
  ] = part.trim().toLowerCase().split(/\s+/);
  if (name === 'git') {
    return READ_GIT.includes(subcommand);
  }

  return name === '' || READ_COMMANDS.includes(name);
}

function isReadOnly(command) {
  const clean = command
    .replace(/\d?>\s*(&\d|\/dev\/null|\$null)(?=[\s;|&]|$)/gi, ' ');
  const plain = clean.replace(/'[^']*'/g, 'Q');
  if (/\$\(|`|\\["']/.test(plain)) {
    return false;
  }

  const shell = plain.replace(/"[^"]*"/g, 'Q');
  if (UNSAFE_SHELL.test(shell)) {
    return false;
  }

  return shell.split(/[;&|\r\n]+/).every(isReadCommand);
}

function comparable(text) {
  const slashed = text
    .replace(/\\+/g, '/')
    .replace(/(^|[\s"'=])\/([a-z])\//gi, '$1$2:/');
  return process.platform === 'win32'
    ? slashed.toLowerCase()
    : slashed;
}

function registeredProjects() {
  try {
    return JSON.parse(fs.readFileSync(path.join(os.homedir(), '.config', 'trrunner', 'guard-projects.json'), 'utf8'));
  } catch {
    return [];
  }
}

function lockedRoot(command, cwd) {
  const expanded = command.replace(/(^|[\s"'=])(~|\$HOME|\$env:USERPROFILE)(?=[\\/])/gi, (match, before) => `${before}${os.homedir()}`);
  const text = comparable(expanded);
  const named = registeredProjects().filter((project) => text.includes(comparable(project)));
  const tokens = text.match(/[^\s"'=;|&<>()]+/g) || [];
  const roots = [
    findRoot(cwd),
    ...named,
    ...tokens.map((token) => findRoot(path.resolve(cwd, token))),
  ];
  return roots.find((root) => root && isAntiAi(root));
}

function checkTerminal(input, cwd) {
  const command = (input.tool_input || {}).command || '';
  if (input.hook_event_name !== 'PreToolUse' || isReadOnly(command)) {
    return;
  }

  const root = lockedRoot(command, cwd);
  if (root) {
    deny((TEXT[process.argv[2]] || TEXT.en).terminal(root));
  }
}

function markFile(kind, session, root) {
  const key = crypto.createHash('sha256').update(`${session}|${root}`).digest('hex').slice(0, 32);
  return path.join(os.tmpdir(), 'trrunner-guard', `${key}.${kind}`);
}

function mark(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, '');
}

function reply(output) {
  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      ...output,
    },
  }));
}

function deny(reason) {
  reply({
    permissionDecision: 'deny',
    permissionDecisionReason: reason,
  });
}

function main() {
  const raw = fs.readFileSync(0, 'utf8');
  const input = JSON.parse(raw);
  const tool = input.tool_input || {};
  const cwd = input.cwd || process.cwd();
  if (TERMINAL_TOOLS.includes(input.tool_name)) {
    checkTerminal(input, cwd);
    return;
  }

  const target = path.resolve(cwd, tool.file_path || tool.notebook_path || tool.path || '.');
  const root = findRoot(target);
  if (!root || path.relative(root, process.env.CLAUDE_PROJECT_DIR || cwd) === '') {
    return;
  }

  const rulesFile = path.join(root, '.trrunner');
  const readMark = markFile('read', input.session_id, root);
  if (input.hook_event_name === 'PostToolUse') {
    if (path.relative(target, rulesFile) === '' && raw.includes(END_LINE)) {
      mark(readMark);
    }

    return;
  }

  const text = TEXT[process.argv[2]] || TEXT.en;
  const rules = fs.readFileSync(rulesFile, 'utf8');
  const isWrite = WRITE_TOOLS.includes(input.tool_name);
  if (isWrite && isAntiAi(root)) {
    deny(text.antiAi(root));
    return;
  }

  if (isWrite && rules.includes(END_LINE) && !fs.existsSync(readMark)) {
    deny(text.unread(rulesFile));
    return;
  }

  const seenMark = markFile('seen', input.session_id, root);
  if (fs.existsSync(seenMark)) {
    return;
  }

  mark(seenMark);
  reply({ additionalContext: text.context(root, rulesFile) });
}

if (require.main === module) {
  main();
}

module.exports = {
  TEXT,
  comparable,
  findRoot,
  isAntiAi,
  isReadOnly,
  lockedRoot,
  registeredProjects,
};
