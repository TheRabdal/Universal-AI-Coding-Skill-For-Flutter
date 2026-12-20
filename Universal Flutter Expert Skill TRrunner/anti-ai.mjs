import { UI_MESSAGES } from './i18n.mjs';
import {
  fmt,
  printCard,
  printNote,
  sym,
} from './ui.mjs';
import { HOME_DIR } from './builder.mjs';
import { detectInstalledTargets } from './targets.mjs';
import { runInstallation } from './installer.mjs';
import { applyLock, readState, releaseLock } from './anti-ai-rules.mjs';

function languageFor(langLabel) {
  if (langLabel === 'Bahasa Indonesia') {
    return 'id';
  }

  if (!langLabel || langLabel === 'English') {
    return 'en';
  }

  return 'other';
}

function rootFor(scope, projectRoot) {
  if (scope === 'global') {
    return HOME_DIR;
  }

  return projectRoot;
}

async function nextLockRules(enable, root, state, lock) {
  if (!enable) {
    await releaseLock(root, state.lockRules);
    return [];
  }

  if (!lock) {
    return state.lockRules;
  }

  const added = await applyLock(root);
  return [
    ...state.lockRules,
    ...added,
  ].filter((rule, index, rules) => rules.indexOf(rule) === index);
}

function printResult(t, enable, lockRules) {
  if (!enable) {
    printCard([
      `${fmt.green(sym.ok)} ${fmt.bold(fmt.green(t.antiAiOffTitle))}`,
      fmt.dim(t.antiAiOffSubtitle),
    ], fmt.green);
    console.log('');
    return;
  }

  const lockLine = lockRules.length > 0
    ? fmt.cyan(t.antiAiLocked)
    : fmt.dim(t.antiAiLockHint);
  printCard([
    `${fmt.magenta(sym.block)} ${fmt.bold(fmt.magenta(t.antiAiOnTitle))}`,
    fmt.dim(t.antiAiOnSubtitle),
    lockLine,
    '',
    fmt.slate(t.antiAiLimit),
  ], fmt.magenta);
  console.log('');
}

export function printAntiAiState(root, uiLang = 'id') {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  const state = readState(root);
  if (!state.installed) {
    printNote(fmt.cyan(sym.info), fmt.yellow(t.antiAiNotInstalled(root)));
    return;
  }

  const text = t.antiAiState(state.antiAi, state.lockRules.length > 0);
  const color = state.antiAi
    ? fmt.magenta
    : fmt.slate;
  console.log(`  ${color(text)}`);
}

export async function runAntiAi(action, { projectRoot, version, scope = 'project', lock = false, uiLang = 'id' }) {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  const root = rootFor(scope, projectRoot);
  if (action === 'status') {
    printAntiAiState(root, uiLang);
    return;
  }

  const state = readState(root);
  if (!state.installed) {
    printNote(fmt.cyan(sym.info), fmt.yellow(t.antiAiNotInstalled(root)));
    return;
  }

  const enable = action === 'on';
  const lockRules = await nextLockRules(enable, root, state, lock);
  const keys = detectInstalledTargets(root).map((item) => item.id);
  const langLabel = state.langLabel || 'English';

  await runInstallation(scope, keys, languageFor(langLabel), projectRoot, uiLang, langLabel, version, {
    antiAi: enable,
    lockRules,
    silentCard: true,
  });
  printResult(t, enable, lockRules);
}
