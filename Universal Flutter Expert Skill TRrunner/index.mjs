#!/usr/bin/env node

import { UI_MESSAGES } from './i18n.mjs';
import { fmt, showWelcome } from './ui.mjs';
import { loadVersion } from './builder.mjs';
import { runWizard } from './wizard.mjs';
import { showStatus } from './status.mjs';
import { runAntiAi } from './anti-ai.mjs';
import { runGuard } from './guard.mjs';
import { runScanCommand, setScanHook } from './scan-cli.mjs';

const VERSION = loadVersion();
const COMMANDS = [
  'install',
  'uninstall',
  'status',
  'anti-ai',
  'guard',
  'scan',
];
const SWITCH_ACTIONS = [
  'on',
  'off',
  'status',
];
const LANGS = [
  'id',
  'en',
];

function readLang(args) {
  const inline = args.find((arg) => arg.startsWith('--lang='));
  if (inline) {
    return inline.slice('--lang='.length);
  }

  const index = args.indexOf('--lang');
  if (index === -1) {
    return null;
  }

  return args[index + 1] || '';
}

function parseArgs(args) {
  const lang = readLang(args);
  if (lang !== null && !LANGS.includes(lang)) {
    throw new Error(`--lang harus id atau en / --lang must be id or en (got: ${lang || 'kosong'})`);
  }

  const known = [
    ...COMMANDS,
    '--uninstall',
    '-u',
    '--yes',
    '-y',
    '--global',
    '-g',
    '--lang',
    '--help',
    '-h',
    '--version',
    '-v',
    '--lock',
    '--staged',
    '--hook-on',
    '--hook-off',
    ...SWITCH_ACTIONS,
    ...LANGS,
  ];
  const unknown = args.filter((arg) => !known.includes(arg) && !arg.startsWith('--lang='));
  if (unknown.length > 0) {
    throw new Error(`Opsi tidak dikenal / Unknown option: ${unknown.join(' ')}. Jalankan / Run: trrunner --help`);
  }

  return {
    command: COMMANDS.find((command) => args[0] === command) || null,
    uninstall: args.includes('--uninstall') || args.includes('-u'),
    help: args.includes('--help') || args.includes('-h'),
    version: args.includes('--version') || args.includes('-v'),
    antiAiAction: args[0] === 'anti-ai'
      ? args[1] || 'status'
      : null,
    guardAction: args[0] === 'guard'
      ? args[1] || 'status'
      : null,
    options: {
      staged: args.includes('--staged'),
      hookOn: args.includes('--hook-on'),
      hookOff: args.includes('--hook-off'),
      yes: args.includes('--yes') || args.includes('-y'),
      global: args.includes('--global') || args.includes('-g'),
      lang,
    },
  };
}

function printHelp(uiLang) {
  showWelcome(VERSION, UI_MESSAGES[uiLang]);
  console.log(`${fmt.bold('PENGGUNAAN / USAGE')}
  trrunner                 Wizard interaktif / Interactive wizard
  trrunner install         Pasang atau perbarui / Install or update
  trrunner uninstall       Hapus TRrunner / Remove TRrunner
  trrunner status          Cek AI yang sudah membaca TRrunner / Check installed AIs
  trrunner anti-ai on      Larang AI menulis kode, AI jadi mentor / Forbid AI from writing code
  trrunner anti-ai off     Matikan mode Anti-AI / Disable Anti-AI mode
  trrunner anti-ai status  Lihat status Anti-AI / Show Anti-AI status
  trrunner guard off       Matikan pelindung luar folder / Disable the outside-folder guard
  trrunner scan            Pindai secret & API key bocor / Scan for leaked secrets & API keys

${fmt.bold('OPSI / OPTIONS')}
  -y, --yes                Pakai pilihan default tanpa bertanya / Use defaults, no prompts
  -g, --global             Cakupan global (~/) / Global scope (~/)
  --lang <id|en>           Bahasa AI dan CLI / AI and CLI language
  --staged                 (scan) Hanya file yang di-stage / Staged files only
  --hook-on                (scan) Pasang pre-commit hook / Install pre-commit hook
  --hook-off               (scan) Hapus pre-commit hook / Remove pre-commit hook
  -u, --uninstall          Sama dengan / Same as: trrunner uninstall
  -h, --help               Tampilkan bantuan / Show help
  -v, --version            Tampilkan versi / Show version

${fmt.bold('CONTOH / EXAMPLES')}
  npx trrunner -y                    Pasang default di project ini / Install defaults here
  npx trrunner install -g --lang en  Pasang global berbahasa Inggris / Global install in English
  npx trrunner status                Lihat status / Show status
  npx trrunner anti-ai on            Aktifkan Anti-AI tanpa install / Enable Anti-AI without installing
  npx trrunner scan                  Pindai secret di project / Scan the project for secrets
  npx trrunner scan --hook-on        Tolak commit yang berisi secret / Block commits with secrets
`);
}

async function main() {
  const parsed = parseArgs(process.argv.slice(2));
  const uiLang = parsed.options.lang || 'id';
  const projectRoot = process.cwd();

  if (parsed.help) {
    printHelp(uiLang);
    return;
  }

  if (parsed.version) {
    console.log(VERSION);
    return;
  }

  if (parsed.antiAiAction && !SWITCH_ACTIONS.includes(parsed.antiAiAction)) {
    throw new Error('Gunakan / Use: trrunner anti-ai on|off|status');
  }

  if (parsed.guardAction && !SWITCH_ACTIONS.includes(parsed.guardAction)) {
    throw new Error('Gunakan / Use: trrunner guard on|off|status');
  }

  if (parsed.guardAction) {
    await runGuard(parsed.guardAction, uiLang);
    return;
  }

  if (parsed.antiAiAction) {
    await runAntiAi(parsed.antiAiAction, {
      projectRoot,
      version: VERSION,
      scope: parsed.options.global ? 'global' : 'project',
      uiLang,
    });
    return;
  }

  if (parsed.command === 'scan' && (parsed.options.hookOn || parsed.options.hookOff)) {
    await setScanHook(projectRoot, parsed.options.hookOn, uiLang);
    return;
  }

  if (parsed.command === 'scan') {
    await runScanCommand(projectRoot, {
      staged: parsed.options.staged,
      uiLang,
    });
    return;
  }

  if (parsed.command === 'status') {
    showStatus(projectRoot, uiLang);
    return;
  }

  const forcedAction = parsed.uninstall
    ? 'uninstall'
    : parsed.command;
  await runWizard({
    projectRoot,
    version: VERSION,
    forcedAction,
    options: parsed.options,
  });
}

main().catch((err) => {
  console.error(fmt.red('\n  Error:'), err.message || err);
  process.exit(1);
});
