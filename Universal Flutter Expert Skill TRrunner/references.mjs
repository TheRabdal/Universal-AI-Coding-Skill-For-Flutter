import { existsSync, readdirSync, readFileSync } from 'fs';
import path from 'path';
import { CLI_DIR, REPO_ROOT } from './builder.mjs';
import { writeOwnedFile } from './instructions.mjs';
import { owned, skillPath } from './paths.mjs';

const MARKER = '<!-- TRrunner reference: dibuat oleh npx trrunner, perubahan akan ditimpa saat install ulang. -->';

const DESCRIPTIONS = {
  id: {
    'anti-slop.md': 'kode sederhana, tanpa komentar, tanpa if bersarang',
    'architecture.md': 'arsitektur berlapis dan modul',
    'coding-standards.md': 'standar coding umum dan gaya multi-line',
    'enterprise.md': 'alur kerja dan daftar periksa project enterprise (bagian 20 sampai 38)',
    'flutter-standards.md': 'widget, state management, dan lifecycle Flutter',
    'refactoring.md': 'aturan refactoring dan perubahan visual',
    'scalability.md': 'skalabilitas, UI responsif, dan cross-platform',
    'security-audit.md': 'keamanan, secret, privasi, dan observability',
    'strict-execution.md': 'batasan eksekusi dan persetujuan',
  },
  en: {
    'anti-slop.md': 'simple code, no comments, no nested if',
    'architecture.md': 'layered architecture and modules',
    'coding-standards.md': 'general coding standards and multi-line style',
    'enterprise.md': 'enterprise project workflow and checklist (sections 20 to 38)',
    'flutter-standards.md': 'Flutter widgets, state management, and lifecycle',
    'refactoring.md': 'refactoring and visual change rules',
    'scalability.md': 'scalability, responsive UI, and cross-platform',
    'security-audit.md': 'security, secrets, privacy, and observability',
    'strict-execution.md': 'execution limits and approvals',
  },
};

function sourceDir() {
  return [
    path.join(CLI_DIR, 'references'),
    path.join(REPO_ROOT, 'universal-ai-coding', 'references'),
  ].find((dir) => existsSync(dir)) || null;
}

export function referenceNames() {
  const dir = sourceDir();
  if (!dir) {
    return [];
  }

  return readdirSync(dir)
    .filter((name) => name.endsWith('.md'))
    .sort();
}

function referenceDir(root, toolDir) {
  return path.join(path.dirname(skillPath(root, toolDir)), 'references');
}

export function referencePaths(root, toolDir) {
  return referenceNames().map((name) => owned(path.join(referenceDir(root, toolDir), name)));
}

export async function installReferences(root, toolDir) {
  const dir = sourceDir();
  const results = [];
  for (const name of referenceNames()) {
    const content = readFileSync(path.join(dir, name), 'utf-8');
    results.push(...await writeOwnedFile(path.join(referenceDir(root, toolDir), name), `${MARKER}\n\n${content}`));
  }

  return results;
}

export function referenceIndex(lang) {
  const names = referenceNames();
  if (names.length === 0) {
    return '';
  }

  const descriptions = DESCRIPTIONS[lang] || DESCRIPTIONS.en;
  const intro = lang === 'id'
    ? '# Referensi TRrunner\n\nPanduan rinci ada di folder `references/` di samping file ini. Baca file yang relevan sebelum mengerjakan topiknya. Jika berbeda dengan aturan master di bawah, aturan master yang berlaku.'
    : '# TRrunner References\n\nDetailed guides live in the `references/` folder next to this file. Read the relevant file before working on its topic. If they differ from the master rules below, the master rules apply.';
  const lines = names.map((name) => {
    const desc = descriptions[name]
      ? `: ${descriptions[name]}`
      : '';
    return `- [references/${name}](references/${name})${desc}`;
  });
  return `${intro}\n\n${lines.join('\n')}\n\n`;
}
