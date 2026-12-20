import path from 'path';
import { UI_MESSAGES } from './i18n.mjs';
import {
  fmt,
  printCancelled,
  printCard,
  printNote,
  showWelcome,
  sym,
} from './ui.mjs';
import { selectCheckboxItems, selectRadioItem } from './prompts.mjs';
import { REPO_ROOT } from './builder.mjs';
import { checkForUpdate } from './update.mjs';
import { spinner } from './spinner.mjs';
import {
  ADAPTERS,
  DEFAULT_ADAPTERS,
  SELECTABLE_ADAPTERS,
  supportsScope,
} from './adapters.mjs';
import { runInstallation } from './installer.mjs';
import { handleUninstall } from './uninstall.mjs';
import { runAntiAiWizard } from './anti-ai-wizard.mjs';
import { showStatus } from './status.mjs';
import { runScanWizard } from './scan-wizard.mjs';

function messagesFor(lang) {
  return UI_MESSAGES[lang] || UI_MESSAGES.en;
}

async function notifyUpdate(version, t) {
  const progress = spinner(t.checkingUpdate);
  const { latest, updateAvailable } = await checkForUpdate(version);
  progress.clear();
  if (!updateAvailable) {
    return;
  }

  printCard([
    t.updateAvailable(version, latest),
    t.updateCmd,
  ], fmt.yellow);
  console.log('');
}

async function chooseAction(t, uiLang, options) {
  if (options.yes) {
    return 'install';
  }

  const chosen = await selectRadioItem(
    [
      {
        id: 'install',
        label: t.actionInstall,
        desc: t.actionInstallDesc,
      },
      {
        id: 'uninstall',
        label: t.actionUninstall,
        desc: t.actionUninstallDesc,
      },
      {
        id: 'status',
        label: t.actionStatus,
        desc: t.actionStatusDesc,
      },
      {
        id: 'anti-ai',
        label: t.actionAntiAi,
        desc: t.actionAntiAiDesc,
      },
      {
        id: 'scan',
        label: t.actionScan,
        desc: t.actionScanDesc,
      },
    ],
    {
      title: t.actionTitle,
      prompt: t.actionPrompt,
      defaultIndex: 0,
      uiLang,
    },
  );
  return chosen?.id || null;
}

async function chooseLanguage(t, uiLang, options) {
  if (options.lang) {
    return options.lang;
  }

  if (options.yes) {
    return 'id';
  }

  const chosen = await selectRadioItem(
    [
      {
        id: 'id',
        label: 'Bahasa Indonesia',
        desc: 'default',
      },
      {
        id: 'en',
        label: 'English',
      },
    ],
    {
      title: t.langTitle,
      prompt: t.langPrompt,
      defaultIndex: 0,
      uiLang,
    },
  );
  return chosen?.id || null;
}

const LANGUAGE_LABELS = {
  id: 'Bahasa Indonesia',
  en: 'English',
};

export async function chooseScope(t, uiLang, projectRoot, step, options) {
  if (options.global) {
    return 'global';
  }

  if (options.yes) {
    return 'project';
  }

  const chosen = await selectRadioItem(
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
      title: t.step3Title(step),
      prompt: t.step3Prompt,
      defaultIndex: 0,
      uiLang,
    },
  );
  return chosen?.id || null;
}

async function chooseAdapters(t, uiLang, scope, options) {
  const defaults = DEFAULT_ADAPTERS.filter((key) => supportsScope(key, scope));
  if (options.yes) {
    return defaults;
  }

  const keys = SELECTABLE_ADAPTERS.filter((key) => supportsScope(key, scope));
  const items = keys.map((key) => ({
    id: key,
    label: `${ADAPTERS[key].icon} ${ADAPTERS[key].name}`,
    desc: ADAPTERS[key].desc,
  }));
  return selectCheckboxItems(items, {
    initiallySelected: defaults,
    prompt: t.adapterPrompt,
    emptyInputSelection: defaults,
    selectionName: t.adapterSelectionName,
    uiLang,
  });
}

function isRepoRoot(scope, projectRoot) {
  return scope === 'project' && path.resolve(projectRoot) === path.resolve(REPO_ROOT);
}

async function runUninstallWizard(projectRoot, uiLang, t, options) {
  const scope = await chooseScope(t, uiLang, projectRoot, 3, options);
  if (!scope) {
    printCancelled(t.cancelled);
    return;
  }

  if (isRepoRoot(scope, projectRoot)) {
    printNote(fmt.red(sym.fail), fmt.red(t.repoRootErr));
    return;
  }

  await handleUninstall(scope, projectRoot, uiLang, t, options);
}

export async function runWizard({ projectRoot, version, forcedAction = null, options = {} }) {
  const startLang = options.lang || 'id';
  const startT = messagesFor(startLang);
  showWelcome(version, startT);
  await notifyUpdate(version, startT);

  const langChoice = await chooseLanguage(startT, startLang, options);
  if (!langChoice) {
    printCancelled(startT.cancelled);
    return;
  }

  const uiLang = langChoice === 'id'
    ? 'id'
    : 'en';
  const t = messagesFor(uiLang);
  const action = forcedAction || await chooseAction(t, uiLang, options);
  if (!action) {
    printCancelled(t.cancelled);
    return;
  }

  if (action === 'status') {
    showStatus(projectRoot, uiLang);
    return;
  }

  if (action === 'anti-ai') {
    await runAntiAiWizard({
      projectRoot,
      version,
      uiLang,
      options,
    });
    return;
  }

  if (action === 'scan') {
    await runScanWizard({
      projectRoot,
      uiLang,
    });
    return;
  }

  if (action === 'uninstall') {
    await runUninstallWizard(projectRoot, uiLang, t, options);
    return;
  }

  const selectedLang = uiLang;
  const langLabel = LANGUAGE_LABELS[uiLang];
  const scope = await chooseScope(t, uiLang, projectRoot, 3, options);
  if (!scope) {
    printCancelled(t.cancelled);
    return;
  }

  if (isRepoRoot(scope, projectRoot)) {
    printNote(fmt.red(sym.fail), fmt.red(t.repoRootErr));
    return;
  }

  const chosen = await chooseAdapters(t, uiLang, scope, options);
  if (chosen === null) {
    printCancelled(t.cancelled);
    return;
  }

  await runInstallation(scope, chosen, selectedLang, projectRoot, uiLang, langLabel, version);
}
