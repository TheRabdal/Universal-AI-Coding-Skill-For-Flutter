import { promises as fs, existsSync, readFileSync } from 'fs';
import path from 'path';
import { syncAgentLocks } from './agent-locks.mjs';
import { CLI_DIR, HOME_DIR } from './builder.mjs';
import { readSettings, settingsPath, writeSettings } from './claude-settings.mjs';
import { UI_MESSAGES } from './i18n.mjs';
import { removeSharedBlock, upsertSharedFile, withFrontmatter } from './instructions.mjs';
import { agentsPaths, claudeMdPath, geminiMdPath } from './paths.mjs';
import { removeEmptyAncestors } from './targets.mjs';
import {
  fmt,
  printCard,
  printDetail,
  printEnd,
  printNote,
  printSection,
  sym,
} from './ui.mjs';

const GUARD_MARKER = 'TRrunner-guard';
const HOOK_NAME = 'guard-hook.cjs';
const GUARD_DIR = path.join(HOME_DIR, '.config', 'trrunner');
const HOOK_FILE = path.join(GUARD_DIR, HOOK_NAME);
const TEXT_FILE = path.join(GUARD_DIR, 'guard.md');
const PROJECTS_FILE = path.join(GUARD_DIR, 'guard-projects.json');
const ALL_PROJECTS = '*';
const HOOK_MATCHERS = {
  PreToolUse: 'Read|Edit|Write|NotebookEdit|Grep|Glob|Bash|PowerShell',
  PostToolUse: 'Read',
};

const GUARD_TEXT = {
  id: `# Pelindung TRrunner (WAJIB)

Berlaku di semua folder pada komputer ini, dari folder mana pun AI dibuka.

1. Sebelum membaca, membuat, atau mengubah file, periksa apakah folder file itu atau folder induknya berisi file \`.trrunner\`.
2. Jika ada, baca \`.trrunner\` terdekat sampai baris "AKHIR INSTRUKSI". Jika hasil bacaan terpotong, lanjutkan sampai habis.
3. Patuhi seluruh aturannya untuk semua file di folder itu dan subfoldernya, walaupun sesi ini dibuka dari folder lain.
4. Jika di bagian awalnya tertulis \`# Anti-AI: ON\`, jangan membuat atau mengubah file di sana dan jangan menulis kode siap pakai.
5. Jika \`.trrunner\` tidak dapat dibaca, beri tahu pengguna sebelum mengubah file.`,
  en: `# TRrunner Guard (MANDATORY)

Applies to every folder on this computer, whichever folder the AI was opened from.

1. Before reading, creating, or changing a file, check whether its folder or any parent folder contains a \`.trrunner\` file.
2. If so, read the nearest \`.trrunner\` up to the "AKHIR INSTRUKSI" line. If the output is truncated, continue until the end.
3. Follow all of its rules for every file in that folder and its subfolders, even if this session was opened from another folder.
4. If its first lines contain \`# Anti-AI: ON\`, do not create or change files there and do not write ready-to-use code.
5. If \`.trrunner\` cannot be read, tell the user before changing any file.`,
};

function sharedFiles() {
  return [
    claudeMdPath(HOME_DIR),
    geminiMdPath(HOME_DIR),
    ...agentsPaths(HOME_DIR).map((entry) => entry.path),
  ];
}

function ownedFiles(text) {
  return [
    {
      path: TEXT_FILE,
      content: `${text}\n`,
    },
    {
      path: path.join(HOME_DIR, '.kiro', 'steering', 'trrunner-guard.md'),
      content: withFrontmatter({ inclusion: 'always' }, `${text}\n`),
    },
    {
      path: path.join(HOME_DIR, '.continue', 'rules', 'trrunner-guard.md'),
      content: withFrontmatter({
        name: 'TRrunner Guard',
        alwaysApply: 'true',
      }, `${text}\n`),
    },
    {
      path: HOOK_FILE,
      content: readFileSync(path.join(CLI_DIR, HOOK_NAME), 'utf-8'),
    },
  ];
}

function isGuardGroup(group) {
  return (group.hooks || []).some((hook) => (hook.args || []).join(' ').includes(HOOK_NAME));
}

function withoutGuardHooks(settings) {
  const hooks = { ...(settings.hooks || {}) };
  for (const event of Object.keys(HOOK_MATCHERS)) {
    const groups = (hooks[event] || []).filter((group) => !isGuardGroup(group));
    delete hooks[event];
    if (groups.length > 0) {
      hooks[event] = groups;
    }
  }

  const next = { ...settings };
  delete next.hooks;
  if (Object.keys(hooks).length > 0) {
    next.hooks = hooks;
  }

  return next;
}

function withGuardHooks(settings, lang) {
  const next = withoutGuardHooks(settings);
  const hooks = { ...(next.hooks || {}) };
  for (const [event, matcher] of Object.entries(HOOK_MATCHERS)) {
    hooks[event] = [
      ...(hooks[event] || []),
      {
        matcher,
        hooks: [
          {
            type: 'command',
            command: 'node',
            args: [
              HOOK_FILE,
              lang,
            ],
          },
        ],
      },
    ];
  }

  return {
    ...next,
    hooks,
  };
}

export function isGuardActive() {
  return existsSync(HOOK_FILE) && existsSync(TEXT_FILE);
}

function readProjects() {
  if (!isGuardActive()) {
    return [];
  }

  try {
    return JSON.parse(readFileSync(PROJECTS_FILE, 'utf-8'));
  } catch {
    return [ALL_PROJECTS];
  }
}

async function writeProjects(projects) {
  await fs.writeFile(PROJECTS_FILE, `${JSON.stringify([...new Set(projects)], null, 2)}\n`, 'utf-8');
}

async function enableGuard(lang, project) {
  const projects = [
    ...readProjects(),
    project,
  ];
  const text = GUARD_TEXT[lang] || GUARD_TEXT.en;
  const filePath = settingsPath(HOME_DIR);
  const settings = await readSettings(filePath);
  for (const file of sharedFiles()) {
    await upsertSharedFile(file, text, GUARD_MARKER);
  }

  for (const file of ownedFiles(text)) {
    await fs.mkdir(path.dirname(file.path), { recursive: true });
    await fs.writeFile(file.path, file.content, 'utf-8');
  }

  await writeProjects(projects);
  await writeSettings(filePath, withGuardHooks(settings, lang));
}

async function disableGuard() {
  const filePath = settingsPath(HOME_DIR);
  if (existsSync(filePath)) {
    await writeSettings(filePath, withoutGuardHooks(await readSettings(filePath)));
  }

  const shared = sharedFiles();
  for (const file of shared) {
    await removeSharedBlock(file, GUARD_MARKER);
  }

  const owned = [
    ...ownedFiles('').map((file) => file.path),
    PROJECTS_FILE,
  ];
  for (const file of owned) {
    await fs.rm(file, { force: true });
  }

  for (const file of [...shared, ...owned, filePath]) {
    await removeEmptyAncestors(file, HOME_DIR);
  }
}

export async function syncLocks(uiLang) {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  const projects = readProjects().filter((project) => project !== ALL_PROJECTS);
  const failed = await syncAgentLocks(projects, uiLang);
  if (failed.length > 0) {
    printNote(fmt.yellow('!'), fmt.yellow(t.lockSkipped(failed)));
  }
}

export async function runGuard(action, uiLang = 'id') {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  if (action === 'status') {
    printNote(fmt.cyan(sym.info), t.guardState(isGuardActive()));
    return;
  }

  if (action === 'off') {
    await disableGuard();
    await syncLocks(uiLang);
    printNote(fmt.green(sym.ok), t.guardOff);
    return;
  }

  await enableGuard(uiLang, ALL_PROJECTS);
  printSection(t.guardTitle);
  printDetail(t.folderLabelKey, fmt.cyan(HOME_DIR));
  printEnd();
  printCard([
    `${fmt.green(sym.ok)} ${fmt.bold(fmt.green(t.guardOnTitle))}`,
    fmt.dim(t.guardOnSubtitle),
    '',
    t.guardClaude,
    t.guardOthers,
    t.guardManual,
    fmt.cyan(TEXT_FILE),
  ], fmt.green);
  console.log('');
}

export async function protectOutside(root, uiLang) {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  if (path.resolve(root) === path.resolve(HOME_DIR)) {
    return;
  }

  try {
    await enableGuard(uiLang, path.resolve(root));
    await syncLocks(uiLang);
    printNote(fmt.green(sym.ok), t.guardProtected);
    printNote(fmt.cyan(sym.info), t.guardPaste(TEXT_FILE));
  } catch (error) {
    printNote(fmt.red(sym.fail), fmt.red(t.guardFailed(error.message)));
  }
}

async function releaseProjects() {
  if (!isGuardActive()) {
    return;
  }

  const remaining = readProjects().filter((project) => project === ALL_PROJECTS || existsSync(path.join(project, '.trrunner')));
  if (remaining.length === 0) {
    await disableGuard();
    return;
  }

  await writeProjects(remaining);
}

export async function releaseOutside(uiLang) {
  await releaseProjects();
  await syncLocks(uiLang);
}
