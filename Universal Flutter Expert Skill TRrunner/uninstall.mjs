import {
  fmt,
  printCancelled,
  printNote,
  sym,
} from './ui.mjs';
import { selectCheckboxItems, selectRadioItem } from './prompts.mjs';
import { HOME_DIR } from './builder.mjs';
import { detectInstalledTargets } from './targets.mjs';
import { releaseOutside } from './guard.mjs';
import { runUninstallation } from './installer.mjs';

async function confirmRemoval(t, uiLang, count, targetRoot, options) {
  if (options.yes) {
    return true;
  }

  const chosen = await selectRadioItem(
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
      title: t.uninstallConfirmTitle(count, targetRoot),
      prompt: t.uninstallConfirmPrompt,
      defaultIndex: 1,
      uiLang,
    },
  );
  return chosen?.id === 'yes';
}

export async function handleUninstall(scope, projectRoot, uiLang, t, options) {
  const targetRoot = scope === 'global'
    ? HOME_DIR
    : projectRoot;
  const detected = detectInstalledTargets(targetRoot);
  if (detected.length === 0) {
    printNote(fmt.cyan(sym.info), fmt.yellow(t.uninstallNone(targetRoot)));
    return;
  }

  const chosenIds = options.yes
    ? detected.map((item) => item.id)
    : await selectCheckboxItems(detected, {
      initiallySelected: detected.map((item) => item.id),
      prompt: t.uninstallSelectPrompt,
      emptyInputSelection: 'all',
      selectionName: t.uninstallSelectName,
      uiLang,
    });
  if (!chosenIds || chosenIds.length === 0) {
    printCancelled(t.cancelled);
    return;
  }

  const toRemove = detected.filter((item) => chosenIds.includes(item.id));
  const confirmed = await confirmRemoval(t, uiLang, toRemove.length, targetRoot, options);
  if (!confirmed) {
    printCancelled(t.cancelled);
    return;
  }

  await runUninstallation(scope, toRemove, projectRoot, uiLang);
  await releaseOutside(uiLang);
}
