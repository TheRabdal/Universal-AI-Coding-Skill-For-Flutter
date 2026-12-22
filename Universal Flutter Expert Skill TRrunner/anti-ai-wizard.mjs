import { readState } from './anti-ai-rules.mjs';
import { runAntiAi } from './anti-ai.mjs';
import { HOME_DIR } from './builder.mjs';
import { UI_MESSAGES } from './i18n.mjs';
import { selectRadioItem } from './prompts.mjs';
import { printCancelled } from './ui.mjs';

async function chooseMode(t, uiLang, active) {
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
      title: t.antiAiTitle(active),
      prompt: t.antiAiPrompt(active ? 2 : 1),
      defaultIndex: active ? 1 : 0,
      uiLang,
    },
  );
  return chosen?.id || null;
}

export async function runAntiAiWizard({ projectRoot, version, uiLang, options }) {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  const root = options.global
    ? HOME_DIR
    : projectRoot;
  const action = await chooseMode(t, uiLang, readState(root).antiAi);
  if (!action) {
    printCancelled(t.cancelled);
    return;
  }

  await runAntiAi(action, {
    projectRoot,
    version,
    scope: options.global ? 'global' : 'project',
    uiLang,
  });
}
