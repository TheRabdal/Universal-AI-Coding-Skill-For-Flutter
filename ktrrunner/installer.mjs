import { promises as fs } from 'fs';
import path from 'path';
import { UI_MESSAGES } from './i18n.mjs';
import { fmt, printCard, sleep, showLoadingStep } from './ui.mjs';
import { HOME_DIR, buildKtrrunner } from './builder.mjs';
import { ADAPTERS, removeEmptyAncestors } from './adapters.mjs';

export async function runInstallation(scope, targetKeys, lang = 'id', projectDir = process.cwd(), uiLang = 'id', aiLangName = null, version) {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  const isGlobal = scope === 'global';
  const targetRoot = isGlobal ? HOME_DIR : projectDir;
  const langLabel = aiLangName || (lang === 'id' ? 'Bahasa Indonesia' : 'English');
  const adapterKeys = targetKeys.filter((key) => key !== 'universal');
  const scopeLabel = isGlobal ? t.scopeGlobalShort : t.scopeProjectShort;

  console.log('');
  console.log(`  ${fmt.cyan('◆')}  ${fmt.bold(t.installTitle)}`);
  console.log(`  ${fmt.slate('│')}  ${fmt.dim(t.scopeLabelKey)} ${fmt.cyan(fmt.bold(scopeLabel))}`);
  console.log(`  ${fmt.slate('│')}  ${fmt.dim(t.folderLabelKey)} ${fmt.cyan(targetRoot)}`);
  console.log(`  ${fmt.slate('│')}  ${fmt.dim(t.aiLangLabelKey)} ${fmt.cyan(fmt.bold(langLabel))}`);
  console.log(`  ${fmt.slate('│')}`);

  await showLoadingStep(t.stepScope(isGlobal), 260, 1, 7);
  await showLoadingStep(t.stepLang(langLabel), 280, 2, 7);
  await showLoadingStep(t.stepFlutter, 280, 3, 7);
  await showLoadingStep(t.stepRefs, 300, 4, 7);
  await showLoadingStep(t.stepAntiSlop, 300, 5, 7);
  await showLoadingStep(t.stepMaster, 360, 6, 7);

  const content = await buildKtrrunner(lang, scope, langLabel, version);
  const masterKtrrunner = path.join(targetRoot, '.ktrrunner');
  await fs.writeFile(masterKtrrunner, content, 'utf-8');
  const createdFiles = [masterKtrrunner];

  await showLoadingStep(t.stepAdapters(adapterKeys.length), 360, 7, 7);

  for (const key of adapterKeys) {
    const adapter = ADAPTERS[key];
    if (adapter) {
      createdFiles.push(...await adapter.install(targetRoot, content, lang, scope, langLabel));
    }
  }

  console.log(`  ${fmt.slate('└')}`);
  await sleep(150);

  console.log('');
  printCard([
    `${fmt.green('✔')} ${fmt.bold(fmt.green(t.doneBox))}`,
    fmt.dim(t.doneOk),
    '',
    `${fmt.dim(t.doneScopeKey)} ${fmt.cyan(fmt.bold(scopeLabel))}`,
    `${fmt.dim(t.doneLangKey)} ${fmt.cyan(fmt.bold(langLabel))}`,
    `${fmt.dim(t.doneFolderKey)} ${fmt.dim(targetRoot)}`,
  ], fmt.green);
  console.log('');
  console.log(`  ${fmt.bold(t.createdFiles)}`);
  for (const f of createdFiles) {
    console.log(`    ${fmt.green('→')} ${fmt.cyan(f)}`);
  }
  console.log('');
  console.log(`  ${fmt.bold(t.nextSteps)}`);
  console.log(`    ${fmt.dim(isGlobal ? t.nextGlobal1 : t.nextProject1)}`);
  console.log(`    ${fmt.dim(isGlobal ? t.nextGlobal2 : t.nextProject2)}`);
  console.log(`    ${fmt.dim(t.next3)}`);
  console.log('');
}

export async function runUninstallation(scope, selectedItems, projectDir = process.cwd(), uiLang = 'id') {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  const isGlobal = scope === 'global';
  const targetRoot = isGlobal ? HOME_DIR : projectDir;
  const scopeLabel = isGlobal ? t.scopeGlobalShort : t.scopeProjectShort;
  const removedFiles = [];

  console.log('');
  console.log(`  ${fmt.cyan('◆')}  ${fmt.bold(t.uninstallTitle)}`);
  console.log(`  ${fmt.slate('│')}  ${fmt.dim(t.scopeLabelKey)} ${fmt.cyan(fmt.bold(scopeLabel))}`);
  console.log(`  ${fmt.slate('│')}  ${fmt.dim(t.folderLabelKey)} ${fmt.cyan(targetRoot)}`);
  console.log(`  ${fmt.slate('│')}`);

  for (let i = 0; i < selectedItems.length; i++) {
    const item = selectedItems[i];
    await showLoadingStep(t.uninstallStep(item.label), 200, i + 1, selectedItems.length);
    for (const filePath of item.files) {
      await fs.rm(filePath, { force: true });
      await removeEmptyAncestors(filePath, targetRoot);
      removedFiles.push(filePath);
    }
  }

  console.log(`  ${fmt.slate('└')}`);
  await sleep(120);

  console.log('');
  printCard([
    `${fmt.green('✔')} ${fmt.bold(fmt.green(t.uninstallDoneBox))}`,
    fmt.dim(t.uninstallDoneOk),
    '',
    `${fmt.dim(t.doneScopeKey)} ${fmt.cyan(fmt.bold(scopeLabel))}`,
    `${fmt.dim(t.doneFolderKey)} ${fmt.dim(targetRoot)}`,
  ], fmt.green);
  console.log('');
  console.log(`  ${fmt.bold(t.removedFiles)}`);
  for (const f of removedFiles) {
    console.log(`    ${fmt.yellow('−')} ${fmt.dim(f)}`);
  }
  console.log('');
}
