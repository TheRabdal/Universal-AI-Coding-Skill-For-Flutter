import { execFileSync } from 'child_process';
import { promises as fs, existsSync, readFileSync } from 'fs';
import path from 'path';
import { UI_MESSAGES } from './i18n.mjs';
import {
  fmt,
  printCard,
  printEnd,
  printNote,
  printSection,
  sym,
} from './ui.mjs';
import {
  git,
  isGitRepo,
  missingIgnores,
  runScan,
} from './scan.mjs';
import { spinner } from './spinner.mjs';
import { INFO } from './scan-rules.mjs';

const HOOK_START = ': trrunner-secret-scan-start';
const HOOK_END = ': trrunner-secret-scan-end';
const HOOK_BLOCK = `${HOOK_START}\nnpx --yes --prefer-offline trrunner scan --staged || exit 1\n${HOOK_END}\n`;
const HOOK_OPT_OUT = 'trrunner.scanHook';
const HOOK_PATTERN = /: trrunner-secret-scan-start[\s\S]*?: trrunner-secret-scan-end\r?\n?/;

function printFinding(finding, inGit, t) {
  const where = finding.line > 0
    ? `${finding.file}:${finding.line}`
    : finding.file;
  const detail = finding.id === 'sensitive-file'
    ? t.scanSensitiveFile(inGit, finding.file)
    : `${finding.label} ${fmt.dim(finding.preview)}`;
  console.log(`  ${fmt.slate(sym.bar)}  ${fmt.red(sym.fail)} ${fmt.bold(where)}  ${detail}`);
}

function printPublicKeys(publicKeys, t) {
  if (publicKeys.length === 0) {
    return;
  }

  const files = [...new Set(publicKeys.map((item) => item.file))].join(', ');
  printNote(fmt.cyan(sym.info), t.scanInfoNote(files));
}

async function completeIgnores(root) {
  const missing = missingIgnores(root);
  if (missing.length === 0) {
    return 0;
  }

  const filePath = path.join(root, '.gitignore');
  const current = existsSync(filePath)
    ? readFileSync(filePath, 'utf-8')
    : '';
  const eol = current.includes('\r\n')
    ? '\r\n'
    : '\n';
  const exceptions = missing.includes('.env.*')
    ? ['!.env.example']
    : [];
  const separator = current && !current.endsWith('\n')
    ? eol
    : '';
  const lines = [
    '# TRrunner: file kredensial',
    ...missing,
    ...exceptions,
  ];
  const gap = current
    ? eol
    : '';
  await fs.writeFile(filePath, `${current}${separator}${gap}${lines.join(eol)}${eol}`, 'utf-8');
  return missing.length;
}

function canAutoHook(root) {
  const isOptOut = git(root, [
    'config',
    '--get',
    HOOK_OPT_OUT,
  ]) !== null;
  const hasCustomPath = git(root, [
    'config',
    '--get',
    'core.hooksPath',
  ]) !== null;
  return !isOptOut && !hasCustomPath && !hasScanHook(root);
}

async function protectRepo(root, t) {
  if (process.env.CI || !isGitRepo(root)) {
    return [];
  }

  const notes = [];
  try {
    const added = await completeIgnores(root);
    if (added > 0) {
      notes.push([fmt.green(sym.ok), t.scanIgnoreAdded(added)]);
    }

    if (canAutoHook(root)) {
      await installHook(root);
      notes.push([fmt.green(sym.ok), t.scanHookAdded]);
    }
  } catch (error) {
    notes.push([fmt.red(sym.fail), t.scanProtectFailed(error.message)]);
  }

  return notes;
}

export async function runScanCommand(root, { staged, uiLang }) {
  const t = UI_MESSAGES[uiLang];
  const notes = staged
    ? []
    : await protectRepo(root, t);
  const progress = spinner(t.scanTitle);
  const result = await runScan(root, {
    staged,
    onProgress: (done, total) => progress.update(`${t.scanTitle} ${done}/${total}`),
  });
  progress.clear();
  const blocking = result.findings.filter((item) => item.severity !== INFO);
  const publicKeys = result.findings.filter((item) => item.severity === INFO);

  if (blocking.length > 0) {
    printSection(t.scanTitle);
    blocking.forEach((finding) => printFinding(finding, result.inGit, t));
    printEnd();
    printCard([
      `${fmt.red(sym.fail)} ${fmt.bold(fmt.red(t.scanFailTitle(blocking.length)))}`,
      ...t.scanFailSteps,
      '',
      fmt.dim(t.scanIgnoreTip),
    ], fmt.red);
    process.exitCode = 1;
  } else {
    printCard([
      `${fmt.green(sym.ok)} ${fmt.bold(fmt.green(t.scanCleanTitle))}`,
      fmt.dim(t.scanFiles(result.fileCount)),
    ], fmt.green);
  }

  printPublicKeys(publicKeys, t);
  notes.forEach(([icon, text]) => printNote(icon, text));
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

function hasScanHook(root) {
  if (!isGitRepo(root)) {
    return false;
  }

  const filePath = hookFile(root);
  return existsSync(filePath) && HOOK_PATTERN.test(readFileSync(filePath, 'utf-8'));
}

async function installHook(root) {
  const filePath = hookFile(root);
  const current = existsSync(filePath)
    ? readFileSync(filePath, 'utf-8')
    : null;
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, withBlock(current), 'utf-8');
  await fs.chmod(filePath, 0o755);
  return filePath;
}

export async function setScanHook(root, enable, uiLang) {
  const t = UI_MESSAGES[uiLang];
  if (!isGitRepo(root)) {
    throw new Error(t.hookNoGit);
  }

  if (enable) {
    git(root, [
      'config',
      '--unset-all',
      HOOK_OPT_OUT,
    ]);
    const filePath = await installHook(root);
    console.log(`  ${fmt.green(sym.ok)} ${t.hookInstalled(path.relative(root, filePath))}`);
    return;
  }

  git(root, [
    'config',
    HOOK_OPT_OUT,
    'off',
  ]);
  const filePath = hookFile(root);
  const current = existsSync(filePath)
    ? readFileSync(filePath, 'utf-8')
    : null;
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
