import { UI_MESSAGES } from './i18n.mjs';
import {
  fmt,
  printCard,
  printNote,
  sym,
} from './ui.mjs';
import { DEFAULT_ADAPTERS } from './adapters.mjs';
import { HOME_DIR, isRepoRoot } from './builder.mjs';
import { detectInstalledTargets, removeEmptyAncestors, removeEntry } from './targets.mjs';
import { protectOutside, releaseOutside, syncLocks } from './guard.mjs';
import { installProjectLocks, removeProjectLocks } from './project-locks.mjs';
import { runInstallation } from './installer.mjs';
import { applyLock, readState, releaseLock } from './anti-ai-rules.mjs';

const LANGUAGE_LABELS = {
  id: 'Bahasa Indonesia',
  en: 'English',
};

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

async function nextLockRules(enable, root, state) {
  if (!enable) {
    await releaseLock(root, state.lockRules);
    return [];
  }

  const added = await applyLock(root);
  return [
    ...state.lockRules,
    ...added,
  ].filter((rule, index, rules) => rules.indexOf(rule) === index);
}

async function removeAntiAiOnly(root, state) {
  await releaseLock(root, state.lockRules);
  const entries = detectInstalledTargets(root).flatMap((item) => item.files);
  for (const entry of entries) {
    await removeEntry(entry);
    await removeEmptyAncestors(entry.path, root);
  }
}

async function clearProjectLocks(scope, root) {
  if (scope === 'project') {
    await removeProjectLocks(root);
  }
}

async function lockProject(enable, root, uiLang, t) {
  if (!enable) {
    await removeProjectLocks(root);
    await syncLocks(uiLang);
    return;
  }

  const failed = await installProjectLocks(root, uiLang);
  if (failed.length > 0) {
    printNote(fmt.yellow('!'), fmt.yellow(t.lockSkipped(failed)));
  }

  await protectOutside(root, uiLang);
}

function printResult(t, enable, antiAiOnly) {
  if (!enable) {
    printCard([
      `${fmt.green(sym.ok)} ${fmt.bold(fmt.green(t.antiAiOffTitle))}`,
      fmt.dim(antiAiOnly ? t.antiAiOnlyOffSubtitle : t.antiAiOffSubtitle),
    ], fmt.green);
    console.log('');
    return;
  }

  printCard([
    `${fmt.magenta(sym.block)} ${fmt.bold(fmt.magenta(t.antiAiOnTitle))}`,
    fmt.dim(t.antiAiOnSubtitle),
    fmt.cyan(t.antiAiLocked),
    fmt.cyan(t.antiAiLockedOthers),
    fmt.yellow(t.antiAiCodex),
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

  const text = t.antiAiState(state.antiAi, state.lockRules.length > 0, state.antiAiOnly);
  const color = state.antiAi
    ? fmt.magenta
    : fmt.slate;
  console.log(`  ${color(text)}`);
}

export async function runAntiAi(action, { projectRoot, version, scope = 'project', uiLang = 'id' }) {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  const root = rootFor(scope, projectRoot);
  if (action === 'status') {
    printAntiAiState(root, uiLang);
    return;
  }

  if (isRepoRoot(scope, projectRoot)) {
    printNote(fmt.red(sym.fail), fmt.red(t.repoRootErr));
    return;
  }

  const state = readState(root);
  const enable = action === 'on';
  if (!enable && !state.installed) {
    printNote(fmt.cyan(sym.info), fmt.yellow(t.antiAiNotInstalled(root)));
    return;
  }

  if (!enable && state.antiAiOnly) {
    await removeAntiAiOnly(root, state);
    await clearProjectLocks(scope, root);
    await releaseOutside(uiLang);
    printResult(t, enable, true);
    return;
  }

  const antiAiOnly = !state.installed || state.antiAiOnly;
  const lockRules = await nextLockRules(enable, root, state);
  const keys = antiAiOnly
    ? DEFAULT_ADAPTERS
    : detectInstalledTargets(root).map((item) => item.id);
  const langLabel = antiAiOnly
    ? LANGUAGE_LABELS[uiLang]
    : state.langLabel || 'English';

  await runInstallation(scope, keys, languageFor(langLabel), projectRoot, uiLang, langLabel, version, {
    antiAi: enable,
    antiAiOnly,
    lockRules,
    silentCard: true,
  });
  printResult(t, enable, antiAiOnly);
  if (scope === 'global') {
    await syncLocks(uiLang);
    return;
  }

  await lockProject(enable, root, uiLang, t);
}
