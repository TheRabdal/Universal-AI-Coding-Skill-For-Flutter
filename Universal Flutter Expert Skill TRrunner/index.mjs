#!/usr/bin/env node

import path from 'path';
import { createInterface } from 'readline';
import { UI_MESSAGES } from './i18n.mjs';
import { fmt, showWelcome, printCard, selectRadioItem, selectCheckboxItems } from './ui.mjs';
import { REPO_ROOT, HOME_DIR, loadVersion } from './builder.mjs';
import { checkForUpdate } from './update.mjs';
import { ADAPTERS, detectInstalledTargets } from './adapters.mjs';
import { runInstallation, runUninstallation } from './installer.mjs';

const VERSION = loadVersion();

async function selectAdapters(keys, uiLang = 'id') {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  const items = keys.map((key) => ({
    id: key,
    label: `${ADAPTERS[key].icon} ${ADAPTERS[key].name}`,
    desc: ADAPTERS[key].desc,
  }));
  return selectCheckboxItems(items, {
    initiallySelected: [],
    prompt: t.adapterPrompt,
    emptyInputSelection: [],
    selectionName: t.adapterSelectionName,
    uiLang,
  });
}

async function promptAction() {
  const chosen = await selectRadioItem(
    [
      {
        id: 'install',
        label: 'Install',
        desc: 'Pasang atau perbarui TRrunner / Install or update',
      },
      {
        id: 'uninstall',
        label: 'Remove',
        desc: 'Hapus TRrunner yang terpasang / Uninstall installed rules',
      },
    ],
    {
      title: 'LANGKAH 1 · Pilih aksi / Select action',
      prompt: 'Pilihan / Choice [1/2] (default: 1): ',
      defaultIndex: 0,
      controlsHint: '↑/↓: pindah • 1-2: cepat • Enter: pilih • Esc: batal',
      uiLang: 'id',
    },
  );

  if (chosen) {
    return chosen.id;
  }

  return null;
}

async function resolveLanguage(choice, action) {
  if (choice === 'en') {
    return {
      uiLang: 'en',
      selectedLang: 'en',
      langLabel: 'English',
    };
  }

  if (choice !== 'other') {
    return {
      uiLang: 'id',
      selectedLang: 'id',
      langLabel: 'Bahasa Indonesia',
    };
  }

  const uiLang = 'en';
  if (action === 'uninstall') {
    return {
      uiLang,
      selectedLang: 'en',
      langLabel: 'English',
    };
  }

  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  const customLang = (await new Promise((resolve) => {
    rl.question(
      `  ${fmt.slate('│')}  Specify AI language (leave blank for English): `,
      resolve,
    );
  })).trim();
  rl.close();
  console.log(`  ${fmt.slate('│')}`);

  if (customLang) {
    return {
      uiLang,
      selectedLang: 'other',
      langLabel: customLang,
    };
  }

  return {
    uiLang,
    selectedLang: 'en',
    langLabel: 'English',
  };
}

async function handleUninstall(scope, projectRoot, uiLang, t) {
  const targetRoot = scope === 'global'
    ? HOME_DIR
    : projectRoot;
  const detected = detectInstalledTargets(targetRoot);
  if (detected.length === 0) {
    console.log(fmt.yellow(t.uninstallNone(targetRoot)));
    return;
  }

  const chosenIds = await selectCheckboxItems(
    detected,
    {
      initiallySelected: detected.map((d) => d.id),
      prompt: t.uninstallSelectPrompt,
      emptyInputSelection: [],
      selectionName: t.uninstallSelectName,
      uiLang,
    },
  );
  if (!chosenIds || chosenIds.length === 0) {
    console.log(fmt.yellow(t.cancelled));
    return;
  }

  const toRemove = detected.filter((d) => chosenIds.includes(d.id));
  const confirmItem = await selectRadioItem(
    [
      {
        id: 'yes',
        label: t.uninstallConfirmYes,
      },
      {
        id: 'no',
        label: t.uninstallConfirmNo,
      },
    ],
    {
      title: t.uninstallConfirmTitle(toRemove.length, targetRoot),
      prompt: t.uninstallConfirmPrompt,
      defaultIndex: 1,
      uiLang,
    },
  );
  if (!confirmItem || confirmItem.id !== 'yes') {
    console.log(fmt.yellow(t.cancelled));
    return;
  }

  await runUninstallation(scope, toRemove, projectRoot, uiLang);
}

async function showInteractiveMenu(projectRoot, forcedAction = null) {
  showWelcome(VERSION);
  const { latest, updateAvailable } = await checkForUpdate(VERSION);
  if (updateAvailable) {
    const t = UI_MESSAGES.id;
    const lines = [
      `${t.updateAvailable(VERSION, latest)}`,
      `${t.updateCmd}`,
    ];
    printCard(lines, fmt.yellow);
  }

  let action = forcedAction;
  if (!action) {
    action = await promptAction();
  }
  if (!action) {
    console.log(fmt.yellow('  ✖ Pemilihan dibatalkan.'));
    return;
  }

  const chosenLangItem = await selectRadioItem(
    [
      {
        id: 'id',
        label: 'Bahasa Indonesia',
        desc: '(default)',
      },
      {
        id: 'en',
        label: 'English',
      },
      {
        id: 'other',
        label: 'Lainnya / Other',
        desc: '(CLI default: English)',
      },
    ],
    {
      title: 'LANGKAH 2 · Pilih bahasa / Select language',
      prompt: 'Pilihan / Choice [1/2/3] (default: 1): ',
      defaultIndex: 0,
      controlsHint: '↑/↓: pindah • 1-3: cepat • Enter: pilih • Esc: batal',
      uiLang: 'id',
    },
  );

  if (!chosenLangItem) {
    console.log(fmt.yellow('  ✖ Pemilihan dibatalkan.'));
    return;
  }

  const {
    uiLang,
    selectedLang,
    langLabel,
  } = await resolveLanguage(chosenLangItem.id, action);

  const t = UI_MESSAGES[uiLang];
  const chosenScopeItem = await selectRadioItem(
    [
      {
        id: 'project',
        label: t.step3Opt1,
        desc: t.step3Opt1Desc(path.basename(projectRoot)),
      },
      {
        id: 'global',
        label: t.step3Opt2,
        desc: t.step3Opt2Desc,
      },
    ],
    {
      title: t.step3Title,
      prompt: t.step3Prompt,
      defaultIndex: 0,
      uiLang,
    },
  );

  if (!chosenScopeItem) {
    console.log(fmt.yellow(t.cancelled));
    return;
  }

  const selectedScope = chosenScopeItem.id;
  if (
    selectedScope === 'project'
    && path.resolve(projectRoot) === path.resolve(REPO_ROOT)
  ) {
    console.error(fmt.red(t.repoRootErr));
    return;
  }

  if (action === 'uninstall') {
    await handleUninstall(selectedScope, projectRoot, uiLang, t);
    return;
  }

  const keys = Object.keys(ADAPTERS).filter((key) => key !== 'universal');
  const chosen = await selectAdapters(
    keys,
    uiLang,
  );
  if (chosen === null) {
    console.log(fmt.yellow(t.cancelled));
    return;
  }

  await runInstallation(
    selectedScope,
    chosen,
    selectedLang,
    projectRoot,
    uiLang,
    langLabel,
    VERSION,
  );
}

async function main() {
  const args = process.argv.slice(2);

  if (args.includes('--help') || args.includes('-h')) {
    showWelcome(VERSION);
    console.log(`${fmt.bold('PENGGUNAAN')}
  trrunner               Jalankan wizard interaktif (Install / Remove)
  trrunner install       Langsung masuk ke wizard pasang / perbarui skill
  trrunner uninstall     Langsung masuk ke wizard hapus skill terpasang

  Urutan:
    Welcome -> Install / Remove -> Bahasa -> Cakupan -> Platform AI -> Loading -> Selesai

  Opsi:
    --uninstall, -u        Hapus TRrunner yang sudah terpasang
    --help, -h             Tampilkan bantuan
    --version, -v          Tampilkan versi
`);
    return;
  }

  if (args.includes('--version') || args.includes('-v')) {
    console.log(VERSION);
    return;
  }

  const projectRoot = process.cwd();
  if (args.includes('--uninstall') || args.includes('-u') || args[0] === 'uninstall') {
    await showInteractiveMenu(projectRoot, 'uninstall');
    return;
  }

  if (args[0] === 'install') {
    await showInteractiveMenu(projectRoot, 'install');
    return;
  }

  if (args.length > 0) {
    throw new Error('Gunakan perintah trrunner, install, uninstall, --uninstall, --help, atau --version.');
  }

  await showInteractiveMenu(projectRoot);
}

main().catch((err) => {
  console.error(fmt.red('\n  Error:'), err.message || err);
  process.exit(1);
});
