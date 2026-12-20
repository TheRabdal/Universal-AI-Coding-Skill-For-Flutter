import { execFileSync } from 'child_process';
import { promises as fs, existsSync, readFileSync } from 'fs';
import path from 'path';
import { UI_MESSAGES } from './i18n.mjs';
import {
  fmt,
  printCard,
  printDetail,
  printEnd,
  printSection,
  sym,
} from './ui.mjs';
import { isGitRepo, runScan } from './scan.mjs';
import { spinner } from './spinner.mjs';
import { HIGH, INFO, MEDIUM } from './scan-rules.mjs';

const HOOK_START = ': trrunner-secret-scan-start';
const HOOK_END = ': trrunner-secret-scan-end';
const HOOK_BLOCK = `${HOOK_START}\nnpx --yes trrunner scan --staged || exit 1\n${HOOK_END}\n`;
const HOOK_PATTERN = /: trrunner-secret-scan-start[\s\S]*?: trrunner-secret-scan-end\r?\n?/;

const SEVERITY_STYLE = {
  [HIGH]: fmt.red,
  [MEDIUM]: fmt.yellow,
  [INFO]: fmt.cyan,
};

function printFinding(finding, t) {
  const color = SEVERITY_STYLE[finding.severity];
  const where = finding.line > 0
    ? `${finding.file}:${finding.line}`
    : finding.file;
  const detail = finding.id === 'sensitive-file'
    ? t.scanSensitiveFile
    : `${finding.id} ${fmt.dim(finding.preview)}`;
  console.log(`  ${fmt.slate(sym.bar)}  ${color(finding.severity.toUpperCase().padEnd(6))} ${fmt.bold(where)}  ${detail}`);
}

function printIgnores(missing, t) {
  if (missing.length === 0) {
    return;
  }

  console.log(`  ${fmt.slate(sym.bar)}`);
  console.log(`  ${fmt.slate(sym.bar)}  ${fmt.yellow(t.scanIgnoreTitle)}`);
  for (const sample of missing) {
    console.log(`  ${fmt.slate(sym.bar)}    ${fmt.dim('-')} ${sample}`);
  }

  console.log(`  ${fmt.slate(sym.bar)}  ${fmt.dim(t.scanIgnoreHint)}`);
}

export async function runScanCommand(root, { staged, uiLang }) {
  const t = UI_MESSAGES[uiLang];
  const progress = spinner(t.scanTitle);
  const result = await runScan(root, {
    staged,
    onProgress: (done, total) => progress.update(`${t.scanTitle} ${done}/${total}`),
  });
  progress.clear();
  const blocking = result.findings.filter((item) => item.severity !== INFO);
  const infoCount = result.findings.length - blocking.length;

  printSection(t.scanTitle);
  printDetail(t.folderLabelKey, fmt.cyan(root));
  printDetail('Mode', fmt.cyan(t.scanMode(staged)));
  printDetail('Total', fmt.cyan(t.scanFiles(result.fileCount)));
  console.log(`  ${fmt.slate(sym.bar)}`);
  result.findings.forEach((finding) => printFinding(finding, t));
  printIgnores(result.missingIgnores, t);
  if (!result.inGit) {
    console.log(`  ${fmt.slate(sym.bar)}  ${fmt.dim(t.scanNoGit)}`);
  }

  printEnd();
  if (infoCount > 0) {
    console.log(`  ${fmt.cyan(sym.info)} ${t.scanInfoNote(infoCount)}`);
  }

  if (blocking.length > 0) {
    printCard([
      `${fmt.red(sym.fail)} ${fmt.bold(fmt.red(t.scanFailTitle(blocking.length)))}`,
      fmt.dim(t.scanFailSubtitle),
      fmt.dim(t.scanIgnoreTip),
    ], fmt.red);
    process.exitCode = 1;
    return;
  }

  printCard([
    `${fmt.green(sym.ok)} ${fmt.bold(fmt.green(t.scanCleanTitle))}`,
    fmt.dim(t.scanCleanSubtitle),
  ], fmt.green);
}

function hookFile(root) {
  const output = execFileSync('git', [
    'rev-parse',
    '--git-path',
    'hooks',
  ], {
    cwd: root,
    encoding: 'utf-8',
  });
  return path.resolve(root, output.trim(), 'pre-commit');
}

function withBlock(current) {
  if (current === null) {
    return `#!/bin/sh\n${HOOK_BLOCK}`;
  }

  if (HOOK_PATTERN.test(current)) {
    return current.replace(HOOK_PATTERN, HOOK_BLOCK);
  }

  if (!current.startsWith('#!')) {
    return `${HOOK_BLOCK}${current}`;
  }

  const lineEnd = current.indexOf('\n') + 1;
  return `${current.slice(0, lineEnd)}${HOOK_BLOCK}${current.slice(lineEnd)}`;
}

export function hasScanHook(root) {
  if (!isGitRepo(root)) {
    return false;
  }

  const filePath = hookFile(root);
  return existsSync(filePath) && HOOK_PATTERN.test(readFileSync(filePath, 'utf-8'));
}

export async function setScanHook(root, enable, uiLang) {
  const t = UI_MESSAGES[uiLang];
  if (!isGitRepo(root)) {
    throw new Error(t.hookNoGit);
  }

  const filePath = hookFile(root);
  const current = existsSync(filePath)
    ? readFileSync(filePath, 'utf-8')
    : null;

  if (enable) {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, withBlock(current), 'utf-8');
    await fs.chmod(filePath, 0o755);
    console.log(`  ${fmt.green(sym.ok)} ${t.hookInstalled(path.relative(root, filePath))}`);
    return;
  }

  if (current === null || !HOOK_PATTERN.test(current)) {
    console.log(`  ${fmt.cyan(sym.info)} ${t.hookMissing}`);
    return;
  }

  const rest = current.replace(HOOK_PATTERN, '');
  if (!rest.replace(/^#!.*\r?\n?/, '').trim()) {
    await fs.rm(filePath, { force: true });
  } else {
    await fs.writeFile(filePath, rest, 'utf-8');
  }

  console.log(`  ${fmt.green(sym.ok)} ${t.hookRemoved}`);
}
