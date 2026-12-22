import path from 'path';
import { UI_MESSAGES } from './i18n.mjs';
import { spinner } from './spinner.mjs';
import { displayPaths } from './paths.mjs';
import {
  fmt,
  printCard,
  printDetail,
  printEnd,
  printRow,
  printSection,
  shortLabel,
  sym,
} from './ui.mjs';
import { HOME_DIR, buildAntiAiOnly, buildTRrunner } from './builder.mjs';
import {
  ADAPTERS,
  ALWAYS_INSTALLED,
  supportsScope,
} from './adapters.mjs';
import { removeEmptyAncestors, removeEntry } from './targets.mjs';
import { readState, releaseLock } from './anti-ai-rules.mjs';
import { removeProjectLocks } from './project-locks.mjs';

function messagesFor(uiLang) {
  return UI_MESSAGES[uiLang] || UI_MESSAGES.en;
}

function relativeTo(root, filePath) {
  return path.relative(root, filePath) || filePath;
}

function printPathList(title, files, root) {
  if (files.length === 0) {
    return;
  }

  console.log(`  ${fmt.slate(sym.bar)}`);
  console.log(`  ${fmt.slate(sym.bar)}  ${fmt.yellow('!')} ${fmt.yellow(title)}`);
  for (const filePath of files) {
    console.log(`  ${fmt.slate(sym.bar)}      ${fmt.dim(relativeTo(root, filePath))}`);
  }
}

function installKeys(targetKeys, scope) {
  return [
    ...ALWAYS_INSTALLED,
    ...targetKeys,
  ].filter((key, index, keys) => keys.indexOf(key) === index && supportsScope(key, scope));
}

export async function runInstallation(scope, targetKeys, lang = 'id', projectDir = process.cwd(), uiLang = 'id', aiLangName = null, version, mode = {}) {
  const t = messagesFor(uiLang);
  const isGlobal = scope === 'global';
  const targetRoot = isGlobal
    ? HOME_DIR
    : projectDir;
  const langLabel = aiLangName || (lang === 'id' ? 'Bahasa Indonesia' : 'English');
  const scopeLabel = isGlobal
    ? t.scopeGlobalShort
    : t.scopeProjectShort;
  const state = readState(targetRoot);
  const antiAi = mode.antiAi ?? state.antiAi;
  const lockRules = mode.lockRules ?? state.lockRules;
  const antiAiOnly = Boolean(mode.antiAiOnly);
  const title = antiAiOnly
    ? t.antiAiInstallTitle
    : t.installTitle;
  const content = antiAiOnly
    ? buildAntiAiOnly(lang, langLabel, version, lockRules)
    : await buildTRrunner(lang, scope, langLabel, version, {
      antiAi,
      lockRules,
    });
  const ctx = {
    antiAi,
    antiAiOnly,
    targetRoot,
    content,
    lang,
    scope,
    isGlobal,
    aiLangName: langLabel,
  };
  const skippedFiles = [];
  let platformCount = 0;

  printSection(title);
  printDetail(t.scopeLabelKey, fmt.cyan(scopeLabel));
  printDetail(t.folderLabelKey, fmt.cyan(targetRoot));
  printDetail(t.aiLangLabelKey, fmt.cyan(langLabel));
  console.log(`  ${fmt.slate(sym.bar)}`);

  const rows = [];
  const progress = spinner(title);
  for (const key of installKeys(targetKeys, scope)) {
    const adapter = ADAPTERS[key];
    if (!adapter) {
      continue;
    }

    progress.update(`${title} ${fmt.dim(shortLabel(adapter.name))}`);
    const results = await adapter.install(ctx);
    const written = results.filter((result) => !result.skipped);
    skippedFiles.push(
      ...results
        .filter((result) => result.skipped)
        .map((result) => result.path),
    );
    if (written.length === 0) {
      continue;
    }

    if (key !== 'universal') {
      platformCount += 1;
    }

    rows.push([
      shortLabel(adapter.name),
      displayPaths(targetRoot, written.map((result) => result.path)),
    ]);
  }

  progress.clear();
  rows.forEach(([label, detail]) => printRow(fmt.green(sym.ok), label, detail));
  printPathList(t.skippedFiles, skippedFiles, targetRoot);
  printEnd();
  if (mode.silentCard) {
    return;
  }

  printCard([
    `${fmt.green(sym.ok)} ${fmt.bold(fmt.green(t.doneTitle(version)))}`,
    fmt.dim(t.doneSubtitle(platformCount)),
    '',
    fmt.bold(t.nextSteps),
    `${fmt.cyan('1.')} ${t.next1}`,
    `${fmt.cyan('2.')} ${t.next2}`,
    `${fmt.cyan('3.')} ${t.next3}`,
  ], fmt.green);
  console.log('');
}

async function removeLocksIn(scope, root) {
  if (scope === 'project') {
    await removeProjectLocks(root);
  }
}

export async function runUninstallation(scope, selectedItems, projectDir = process.cwd(), uiLang = 'id') {
  const t = messagesFor(uiLang);
  const isGlobal = scope === 'global';
  const targetRoot = isGlobal
    ? HOME_DIR
    : projectDir;
  const scopeLabel = isGlobal
    ? t.scopeGlobalShort
    : t.scopeProjectShort;

  printSection(t.uninstallTitle);
  printDetail(t.scopeLabelKey, fmt.cyan(scopeLabel));
  printDetail(t.folderLabelKey, fmt.cyan(targetRoot));
  console.log(`  ${fmt.slate(sym.bar)}`);

  if (selectedItems.some((item) => item.id === 'universal')) {
    await releaseLock(targetRoot, readState(targetRoot).lockRules);
    await removeLocksIn(scope, targetRoot);
  }

  for (const item of selectedItems) {
    for (const entry of item.files) {
      await removeEntry(entry);
      await removeEmptyAncestors(entry.path, targetRoot);
    }

    printRow(
      fmt.yellow(sym.minus),
      shortLabel(ADAPTERS[item.id].name),
      displayPaths(targetRoot, item.files.map((entry) => entry.path)),
    );
  }

  printEnd();
  printCard([
    `${fmt.green(sym.ok)} ${fmt.bold(fmt.green(t.uninstallDoneTitle))}`,
    fmt.dim(t.uninstallDoneSubtitle),
  ], fmt.green);
  console.log('');
}
