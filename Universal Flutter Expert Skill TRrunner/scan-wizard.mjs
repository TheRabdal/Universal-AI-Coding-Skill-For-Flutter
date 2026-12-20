import { UI_MESSAGES } from './i18n.mjs';
import { printCancelled } from './ui.mjs';
import { selectRadioItem } from './prompts.mjs';
import {
  hasScanHook,
  runScanCommand,
  setScanHook,
} from './scan-cli.mjs';

async function chooseScanAction(t, uiLang, projectRoot) {
  const state = hasScanHook(projectRoot)
    ? 'ON'
    : 'OFF';
  const chosen = await selectRadioItem(
    [
      {
        id: 'all',
        label: t.scanMenuAll,
        desc: t.scanMenuAllDesc,
      },
      {
        id: 'staged',
        label: t.scanMenuStaged,
        desc: t.scanMenuStagedDesc,
      },
      {
        id: 'hook-on',
        label: t.scanMenuHookOn,
        desc: t.scanMenuHookOnDesc,
      },
      {
        id: 'hook-off',
        label: t.scanMenuHookOff,
        desc: t.scanMenuHookOffDesc,
      },
    ],
    {
      title: t.scanMenuTitle(state),
      prompt: t.scanMenuPrompt,
      defaultIndex: 0,
      uiLang,
    },
  );
  return chosen?.id || null;
}

export async function runScanWizard({ projectRoot, uiLang }) {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  const action = await chooseScanAction(t, uiLang, projectRoot);
  if (!action) {
    printCancelled(t.cancelled);
    return;
  }

  if (action === 'hook-on' || action === 'hook-off') {
    await setScanHook(projectRoot, action === 'hook-on', uiLang);
    return;
  }

  await runScanCommand(projectRoot, {
    staged: action === 'staged',
    uiLang,
  });
}
