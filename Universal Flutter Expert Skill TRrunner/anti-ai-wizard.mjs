import { UI_MESSAGES } from './i18n.mjs';
import { printCancelled } from './ui.mjs';
import { selectRadioItem } from './prompts.mjs';
import { readState } from './anti-ai-rules.mjs';
import { runAntiAi } from './anti-ai.mjs';
import { chooseScope } from './wizard.mjs';

async function chooseMode(t, uiLang, projectRoot) {
  const current = readState(projectRoot).antiAi
    ? 'ON'
    : 'OFF';
  const chosen = await selectRadioItem(
    [
      {
        id: 'on',
        label: t.antiAiOn,
        desc: t.antiAiOnDesc,
      },
      {
        id: 'off',
        label: t.antiAiOff,
        desc: t.antiAiOffDesc,
      },
    ],
    {
      title: t.antiAiTitle(current),
      prompt: t.step3Prompt,
      defaultIndex: 0,
      uiLang,
    },
  );
  return chosen?.id || null;
}

async function chooseLock(t, uiLang, mode, options) {
  if (mode !== 'on' || options.lock) {
    return Boolean(options.lock);
  }

  const chosen = await selectRadioItem(
    [
      {
        id: 'yes',
        label: t.lockYes,
        desc: t.lockYesDesc,
      },
      {
        id: 'no',
        label: t.lockNo,
        desc: t.lockNoDesc,
      },
    ],
    {
      title: t.lockTitle,
      prompt: t.step3Prompt,
      defaultIndex: 0,
      uiLang,
    },
  );
  return chosen?.id === 'yes';
}

export async function runAntiAiWizard({ projectRoot, version, uiLang, options }) {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  const mode = await chooseMode(t, uiLang, projectRoot);
  if (!mode) {
    printCancelled(t.cancelled);
    return;
  }

  const scope = await chooseScope(t, uiLang, projectRoot, 4, options);
  if (!scope) {
    printCancelled(t.cancelled);
    return;
  }

  const lock = await chooseLock(t, uiLang, mode, options);
  await runAntiAi(mode, {
    projectRoot,
    version,
    scope,
    lock,
    uiLang,
  });
}
