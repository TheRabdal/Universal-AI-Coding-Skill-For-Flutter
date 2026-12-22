import { promises as fs, existsSync, readFileSync } from 'fs';
import path from 'path';

export const HOOK_MARKER = 'TRrunner-reminder';
export const ANTI_AI_ONLY_HEADER = '# Mode: anti-ai-only';
const HOOK_EVENT = 'UserPromptSubmit';

const REMINDER_ID = `[${HOOK_MARKER}] TRrunner aktif. Jawab selalu dalam Bahasa Indonesia. Patuhi .trrunner tanpa pengecualian: baca ulang bagian yang relevan sebelum mengubah kode; StatelessWidget sebagai standar; maksimal 300 baris/file; UI tidak mengakses service atau client server langsung; tanpa komentar selain ///; tanpa if bersarang; tanpa operator ! dan catch kosong; gaya multi-line; secret dan API key rahasia hanya di backend, jangan ditulis di kode, log, atau chat; jangan run/build/test tanpa izin; project enterprise wajib mengikuti bagian 20 sampai 38. Jika permintaan bertentangan dengan .trrunner, sebutkan aturannya dan minta konfirmasi dulu. Setelah mengubah kode, tulis "Cek TRrunner: lulus" atau sebutkan pelanggaran yang tersisa.`;

const REMINDER_EN = `[${HOOK_MARKER}] TRrunner is active. Always reply in English. Follow .trrunner without exception: re-read the relevant sections before changing code; StatelessWidget by default; at most 300 lines per file; UI never calls services or the server client directly; no comments except ///; no nested if; no ! operator or empty catch; multi-line style; secrets and private API keys stay on the backend, never in code, logs, or chat; never run/build/test without permission; enterprise projects must follow sections 20 to 38. If a request conflicts with .trrunner, name the rule and ask for confirmation first. After changing code, write "TRrunner check: passed" or list the remaining violations.`;

const ANTI_AI_ID = ' MODE ANTI-AI ON: jangan membuat atau mengubah file dan jangan menulis kode siap pakai; bantu hanya sebagai mentor.';
const ANTI_AI_EN = ' ANTI-AI MODE ON: do not create or edit files and do not write ready-to-use code; help only as a mentor.';

export function settingsPath(root) {
  return path.join(root, '.claude', 'settings.json');
}

export async function readSettings(filePath) {
  if (!existsSync(filePath)) {
    return {};
  }

  const raw = await fs.readFile(filePath, 'utf-8');
  if (!raw.trim()) {
    return {};
  }

  try {
    return JSON.parse(raw);
  } catch {
    throw new Error(`${filePath} bukan JSON yang valid / is not valid JSON. Pengaturan Claude Code tidak diubah / Claude Code settings not changed.`);
  }
}

export async function writeSettings(filePath, settings) {
  if (Object.keys(settings).length === 0) {
    await fs.rm(filePath, { force: true });
    return;
  }

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, `${JSON.stringify(settings, null, 2)}\n`, 'utf-8');
}

function reminderScript(lang) {
  const isId = lang === 'id';
  const message = JSON.stringify(isId ? REMINDER_ID : REMINDER_EN);
  const antiAi = JSON.stringify(isId ? ANTI_AI_ID : ANTI_AI_EN);
  const antiAiOnly = JSON.stringify(`[${HOOK_MARKER}]${isId ? ANTI_AI_ID : ANTI_AI_EN}`);
  return [
    "const fs = require('fs');",
    "const path = require('path');",
    "const os = require('os');",
    'const dirs = [process.env.CLAUDE_PROJECT_DIR || process.cwd(), os.homedir()];',
    "const file = dirs.map((dir) => path.join(dir, '.trrunner')).find((item) => fs.existsSync(item));",
    'if (file) {',
    "  const head = fs.readFileSync(file, 'utf8').split(/\\r?\\n/).slice(0, 15);",
    "  const extra = head.includes('# Anti-AI: ON') ? " + antiAi + " : '';",
    `  const full = ${message} + extra;`,
    `  console.log(head.includes('${ANTI_AI_ONLY_HEADER}') ? ${antiAiOnly} : full);`,
    '}',
  ].join('\n');
}

function isOurGroup(group) {
  return (group.hooks || []).some((hook) => (hook.args || []).join(' ').includes(HOOK_MARKER));
}

function withoutOurHook(settings) {
  const hooks = { ...(settings.hooks || {}) };
  const groups = (hooks[HOOK_EVENT] || []).filter((group) => !isOurGroup(group));
  const next = { ...settings };

  delete hooks[HOOK_EVENT];
  if (groups.length > 0) {
    hooks[HOOK_EVENT] = groups;
  }

  delete next.hooks;
  if (Object.keys(hooks).length > 0) {
    next.hooks = hooks;
  }

  return next;
}

export function hasReminderHook(filePath) {
  if (!existsSync(filePath)) {
    return false;
  }

  try {
    const settings = JSON.parse(readFileSync(filePath, 'utf-8'));
    return ((settings.hooks || {})[HOOK_EVENT] || []).some(isOurGroup);
  } catch {
    return false;
  }
}

export async function installReminderHook(filePath, lang) {
  const settings = withoutOurHook(await readSettings(filePath));
  const hooks = settings.hooks || {};
  const group = {
    hooks: [
      {
        type: 'command',
        command: 'node',
        args: [
          '-e',
          reminderScript(lang),
        ],
      },
    ],
  };

  settings.hooks = {
    ...hooks,
    [HOOK_EVENT]: [
      ...(hooks[HOOK_EVENT] || []),
      group,
    ],
  };
  await writeSettings(filePath, settings);
  return [
    {
      path: filePath,
      skipped: false,
    },
  ];
}

export async function removeReminderHook(filePath) {
  if (!existsSync(filePath)) {
    return;
  }

  await writeSettings(filePath, withoutOurHook(await readSettings(filePath)));
}
