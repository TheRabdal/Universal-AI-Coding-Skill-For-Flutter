#!/usr/bin/env node

import { promises as fs, existsSync, readFileSync } from 'fs';
import os from 'os';
import path from 'path';
import { createInterface, emitKeypressEvents } from 'readline';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);
const REPO_ROOT  = path.resolve(__dirname, '..');
const HOME_DIR   = os.homedir();
const PACKAGE_DATA_ROOT = path.join(__dirname, 'resources');
const CONTENT_ROOT = existsSync(path.join(REPO_ROOT, '.draft', 'CODING_RULES_byTheRabdal.md'))
  ? REPO_ROOT
  : PACKAGE_DATA_ROOT;
const DRAFT_ROOT = CONTENT_ROOT === REPO_ROOT ? '.draft' : 'draft';

function loadVersion() {
  try {
    const version = readFileSync(path.join(CONTENT_ROOT, 'VERSION'), 'utf-8')
      .trim()
      .replace(/^v/i, '');
    if (version) return version;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }

  const packageJson = JSON.parse(readFileSync(path.join(__dirname, 'package.json'), 'utf-8'));
  const packageVersion = packageJson.version;
  if (packageVersion && !packageVersion.startsWith('$')) return packageVersion;
  throw new Error('Versi KtrRunner tidak ditemukan di VERSION atau package.json.');
}

const VERSION = loadVersion();

const fmt = {
  bold:       (t) => `\x1b[1m${t}\x1b[0m`,
  green:      (t) => `\x1b[92m${t}\x1b[0m`,
  cyan:       (t) => `\x1b[96m${t}\x1b[0m`,
  blue:       (t) => `\x1b[94m${t}\x1b[0m`,
  dim:        (t) => `\x1b[2m${t}\x1b[0m`,
  slate:      (t) => `\x1b[90m${t}\x1b[0m`,
  red:        (t) => `\x1b[91m${t}\x1b[0m`,
  yellow:     (t) => `\x1b[93m${t}\x1b[0m`,
};

const stripAnsi = (str) => str.replace(/\x1b\[[0-9;]*m/g, '');

function printCard(lines, borderColor = fmt.cyan) {
  const maxLen = Math.max(54, ...lines.map((l) => stripAnsi(l).length));
  const innerWidth = maxLen + 4;
  console.log(borderColor(`  ╭${'─'.repeat(innerWidth)}╮`));
  for (const line of lines) {
    const visibleLen = stripAnsi(line).length;
    const rightPad = ' '.repeat(Math.max(0, innerWidth - visibleLen - 2));
    console.log(`${borderColor('  │')}  ${line}${rightPad}${borderColor('│')}`);
  }
  console.log(borderColor(`  ╰${'─'.repeat(innerWidth)}╯`));
}

function showWelcome() {
  console.log('');
  printCard([
    `${fmt.bold(fmt.cyan('KtrRunner'))} ${fmt.slate(`v${VERSION}`)}`,
    fmt.dim('Universal AI Coding Skill for Flutter'),
    fmt.slate('Clean code • Anti-slop • Security • Strict execution'),
  ]);
  console.log('');
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function renderProgressBar(current, total, width = 20) {
  const ratio = Math.min(1, Math.max(0, current / total));
  const filled = Math.round(ratio * width);
  const bar = `${fmt.cyan('█'.repeat(filled))}${fmt.slate('░'.repeat(width - filled))}`;
  const pct = String(Math.round(ratio * 100)).padStart(3, ' ');
  return `${bar} ${fmt.dim(`${pct}%`)}`;
}

async function showLoadingStep(text, durationMs = 380, step = 1, total = 1) {
  const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  let i = 0;
  const start = Date.now();
  const bar = renderProgressBar(step, total);
  return new Promise((resolve) => {
    const timer = setInterval(() => {
      const frame = frames[i++ % frames.length];
      process.stdout.write(`\r\x1b[2K  ${fmt.slate('│')}  ${fmt.cyan(frame)} ${bar}  ${text}...`);
      if (Date.now() - start >= durationMs) {
        clearInterval(timer);
        process.stdout.write(`\r\x1b[2K  ${fmt.slate('│')}  ${fmt.green('✔')} ${bar}  ${text}\n`);
        resolve();
      }
    }, 60);
  });
}

const IGNORE_MD = /^(CODE_OF_CONDUCT|CONTRIBUTING|SECURITY|ROADMAP|PULL_REQUEST_TEMPLATE|LICENSE)\.md$/i;

async function readAllMd(dirPath) {
  const results = [];
  const entries = await fs.readdir(dirPath, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...await readAllMd(full));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      if (IGNORE_MD.test(entry.name)) continue;
      const content = await fs.readFile(full, 'utf-8');
      results.push({ name: path.relative(CONTENT_ROOT, full), content });
    }
  }
  return results;
}

async function buildKtrrunner(lang = 'id', scope = 'project', aiLangName = null) {
  const sections = [];
  const isId = lang === 'id';
  const targetLangName = aiLangName || (isId ? 'Bahasa Indonesia' : 'English');

  const scopeNote = scope === 'global'
    ? (isId ? 'Global (Seluruh project di komputer ini)' : 'Global (Everywhere on this machine)')
    : (isId ? 'Project Lokal' : 'Local Project');

  const langDirective = isId
    ? `# ==============================================================================
# DIREKTIF BAHASA PERCAKAPAN (WAJIB)
# ==============================================================================
# Pengguna telah secara eksplisit memilih: BAHASA INDONESIA
# Cakupan Penginstalan: ${scopeNote}
# - Anda WAJIB menggunakan BAHASA INDONESIA untuk seluruh percakapan, penjelasan, dan laporan akhir.
# - Pertahankan istilah teknis, API, keyword, nama package, dan identifier sesuai konvensi bahasa/framework.
# - Hindari penjelasan bertele-tele; berikan solusi kode yang ringkas, bersih, dan langsung ke sasaran.
# ==============================================================================`
    : `# ==============================================================================
# CONVERSATION LANGUAGE DIRECTIVE (MANDATORY)
# ==============================================================================
# The user has explicitly selected: ${targetLangName.toUpperCase()}
# Installation Scope: ${scopeNote}
# - You MUST conduct all conversations, explanations, reviews, and reports in ${targetLangName}.
# - Keep technical terms, identifiers, package names, and API code in their standard form.
# - Avoid verbose explanations; keep code solutions concise, clean, and direct.
# ==============================================================================`;

  sections.push(`# .ktrrunner — Universal AI Coding Skill For Flutter
# Generated by ktrrunner v${VERSION}
# Language: ${targetLangName}
# Scope: ${scopeNote}
# Date: ${new Date().toISOString()}
#
# FILE INI ADALAH INSTRUKSI UNTUK AI.
# AI yang bekerja pada project ini WAJIB membaca dan mengikuti
# seluruh aturan di bawah. Tidak ada pengecualian.

${langDirective}
`);

  const masterRules = await fs.readFile(
    path.join(CONTENT_ROOT, DRAFT_ROOT, 'CODING_RULES_byTheRabdal.md'),
    'utf-8',
  );
  sections.push(`${'='.repeat(80)}
## BAGIAN 1: ATURAN MASTER (.draft)
${'='.repeat(80)}

${masterRules.trim()}
`);

  let skillMd = await fs.readFile(path.join(CONTENT_ROOT, 'SKILL.md'), 'utf-8');
  if (!isId) {
    skillMd = skillMd.replace(
      /## Bahasa[\s\S]*?(?=## Aturan universal)/i,
      `## Language\n\n- Use ${targetLangName} for conversations, explanations, and final reports.\n- Keep technical terms, APIs, keywords, package names, and identifiers standard.\n- Avoid verbose explanations.\n\n`
    );
  }
  sections.push(`${'='.repeat(80)}
## BAGIAN 2: ATURAN PENDUKUNG (SKILL.md)
${'='.repeat(80)}

${skillMd.trim()}
`);

  const refsDir = path.join(CONTENT_ROOT, 'references');
  const refs = await readAllMd(refsDir);
  if (refs.length) {
    sections.push(`${'='.repeat(80)}
## BAGIAN 3: REFERENCES
${'='.repeat(80)}
`);
    for (const ref of refs) {
      sections.push(`${'─'.repeat(60)}
### ${ref.name}
${'─'.repeat(60)}

${ref.content.trim()}
`);
    }
  }

  sections.push(`${'='.repeat(80)}
## AKHIR INSTRUKSI
##
## AI yang bekerja pada project ini WAJIB mematuhi seluruh aturan di atas.
## Jika ada konflik antar bagian, gunakan urutan prioritas:
##   1. Instruksi eksplisit terbaru dari pengguna & kebijakan platform
##   2. Aturan master .draft (Bagian 1)
##   3. SKILL.md (Bagian 2)
##   4. References (Bagian 3)
${'='.repeat(80)}
`);

  return sections.join('\n');
}

const ADAPTERS = {
  cursor: {
    id: 'cursor',
    icon: '[CUR]',
    name: 'Cursor (.cursorrules)',
    desc: 'Aturan otomatis untuk Cursor AI IDE',
    async install(targetRoot, content, lang, scope, aiLangName) {
      const targetLang = aiLangName || (lang === 'en' ? 'English' : 'Bahasa Indonesia');
      const langNote = lang === 'id'
        ? 'Bahasa: Seluruh percakapan dan penjelasan wajib menggunakan Bahasa Indonesia.'
        : `Language: Conduct all conversations and explanations in ${targetLang}.`;

      const rule = `# .cursorrules - KtrRunner Flutter Standards
# Target Scope: ${scope.toUpperCase()}

Anda adalah AI Flutter Engineer yang WAJIB mematuhi seluruh aturan di file .ktrrunner.
${langNote}

Aturan Pokok:
1. Standar StatelessWidget (StatefulWidget hanya untuk state/lifecycle murni UI; setState hanya untuk state visual lokal).
2. State Management: Provider (tugas default), BLoC/Riverpod (enterprise), atau ikuti state management yang sudah ada (termasuk GetX dengan aturan ketat). Jangan campur di satu domain.
3. Arsitektur: UI -> State Management -> UseCase -> Repository -> DataSource bila project memakai arsitektur berlapis.
4. Anti-Slop: Kode sederhana, maksimal ~300 baris/file, tanpa komentar di dalam kode.
5. Keamanan: Zero hardcoded secrets, kunci database (Firebase default-deny, Supabase RLS, enkripsi DB lokal), gunakan flutter_secure_storage.
6. Batasan Eksekusi: AI tidak boleh menjalankan project, flutter analyze, atau build/run; Test Automation & Security Audit wajib izin eksplisit pengguna.

Aturan lengkap dan referensi teknis tersedia di: .ktrrunner
`;
      const out = path.join(targetRoot, '.cursorrules');
      await fs.writeFile(out, rule, 'utf-8');
      return [out];
    }
  },
  claude: {
    id: 'claude',
    icon: '[CLA]',
    name: 'Claude (CLAUDE.md & .claude/skills/)',
    desc: 'Aturan kerja untuk Claude Code terminal & desktop',
    async install(targetRoot, content, lang, scope, aiLangName) {
      const targetLang = aiLangName || (lang === 'en' ? 'English' : 'Bahasa Indonesia');
      const langNote = lang === 'id'
        ? '- Bahasa percakapan: Seluruh percakapan, penjelasan, dan laporan WAJIB dalam Bahasa Indonesia.'
        : `- Language: Conduct all conversations, answers, and reports in ${targetLang}.`;

      const rule = `# CLAUDE.md - KtrRunner Flutter Standards
# Scope: ${scope.toUpperCase()}
# Claude Code otomatis membaca file ini pada setiap prompt/turn.

Anda WAJIB mematuhi seluruh aturan coding Flutter di file .ktrrunner.

Ringkasan Aturan:
${langNote}
- Gunakan StatelessWidget sebagai standar; StatefulWidget hanya untuk controller/lifecycle murni UI dan setState hanya untuk state visual lokal.
- Provider untuk project tugas, BLoC atau Riverpod untuk enterprise sesuai kebutuhan (atau ikuti state management yang sudah ada, termasuk GetX dengan aturan ketat tanpa navigasi/dialog di controller); jangan campur state management berbeda di satu domain.
- Terapkan alur UI -> State Management -> UseCase -> Repository -> DataSource bila project memakai arsitektur berlapis.
- Anti-slop aktif: Kode sederhana, maksimal ~300 baris/file, tanpa komentar di dalam kode.
- Keamanan: Zero hardcoded secrets, kunci database (Firebase default-deny, Supabase RLS, enkripsi DB lokal).
- Batasan Eksekusi: AI tidak boleh menjalankan project, flutter analyze, atau build/run; Test Automation & Security Audit wajib izin eksplisit pengguna.

Baca file .ktrrunner untuk detail aturan lengkap dan pedoman security audit.
`;
      const claudeMd = path.join(targetRoot, 'CLAUDE.md');
      await fs.writeFile(claudeMd, rule, 'utf-8');

      const skillDir = path.join(targetRoot, '.claude', 'skills', 'universal-ai-coding');
      await fs.mkdir(skillDir, { recursive: true });
      const skillFile = path.join(skillDir, 'SKILL.md');
      await fs.writeFile(skillFile, content, 'utf-8');
      return [claudeMd, skillFile];
    }
  },
  vscode: {
    id: 'vscode',
    icon: '[VSC]',
    name: 'GitHub Copilot & VS Code (.github/copilot-instructions.md)',
    desc: 'Workspace instructions resmi untuk GitHub Copilot',
    async install(targetRoot, content, lang, scope, aiLangName) {
      const targetLang = aiLangName || (lang === 'en' ? 'English' : 'Bahasa Indonesia');
      const copilotDir = path.join(targetRoot, '.github');
      await fs.mkdir(copilotDir, { recursive: true });
      const langNote = lang === 'id'
        ? '- Bahasa komunikasi: Bahasa Indonesia.'
        : `- Communication language: ${targetLang}.`;

      const rule = `# GitHub Copilot Custom Instructions - KtrRunner
# Target Scope: ${scope.toUpperCase()}
# File ini otomatis dibaca oleh GitHub Copilot di VS Code & JetBrains.

Project ini menerapkan standar coding ketat KtrRunner untuk Flutter & Dart.
Anda WAJIB membaca dan mematuhi seluruh aturan di file .ktrrunner.

Aturan Wajib:
${langNote}
- Standar StatelessWidget (StatefulWidget hanya untuk controller/lifecycle murni UI).
- State: Provider (tugas default), BLoC/Riverpod (enterprise), atau ikuti state management yang sudah ada (termasuk GetX tanpa logic UI di controller).
- Arsitektur berlapis bila relevan: Presentation -> Domain -> Data.
- Dilarang hardcode secret/API key; database wajib dikunci.
- AI tidak boleh menjalankan project, flutter analyze, atau Test Automation tanpa izin eksplisit pengguna.
- Rujukan lengkap dapat dibaca di: .ktrrunner
`;
      const file = path.join(copilotDir, 'copilot-instructions.md');
      await fs.writeFile(file, rule, 'utf-8');
      return [file];
    }
  },
  gemini: {
    id: 'gemini',
    icon: '[GEM]',
    name: 'Google Antigravity & Gemini CLI (.gemini/skills/)',
    desc: 'Skill resmi untuk Antigravity IDE & Gemini CLI',
    async install(targetRoot, content) {
      const skillDir = path.join(targetRoot, '.gemini', 'skills', 'universal-ai-coding');
      await fs.mkdir(skillDir, { recursive: true });
      const file = path.join(skillDir, 'SKILL.md');
      await fs.writeFile(file, content, 'utf-8');
      return [file];
    }
  },
  opencode: {
    id: 'opencode',
    icon: '[OPC]',
    name: 'OpenCode (.opencode/skills/ & instructions.md)',
    desc: 'Skill & instruksi native untuk OpenCode Agent',
    async install(targetRoot, content) {
      const dir = path.join(targetRoot, '.opencode', 'skills', 'universal-ai-coding');
      await fs.mkdir(dir, { recursive: true });
      const skillFile = path.join(dir, 'SKILL.md');
      await fs.writeFile(skillFile, content, 'utf-8');

      const instFile = path.join(targetRoot, '.opencode', 'instructions.md');
      await fs.writeFile(instFile, content, 'utf-8');

      const res = [skillFile, instFile];
      if (targetRoot === HOME_DIR) {
        const configDir = path.join(HOME_DIR, '.config', 'opencode', 'skills', 'universal-ai-coding');
        await fs.mkdir(configDir, { recursive: true });
        const cfgFile = path.join(configDir, 'SKILL.md');
        await fs.writeFile(cfgFile, content, 'utf-8');
        res.push(cfgFile);
      }
      return res;
    }
  },
  kiro: {
    id: 'kiro',
    icon: '[KIR]',
    name: 'Kiro AI (.kiro/rules.md)',
    desc: 'Aturan kerja untuk Kiro coding agent',
    async install(targetRoot, content) {
      const dir = path.join(targetRoot, '.kiro');
      await fs.mkdir(dir, { recursive: true });
      const file = path.join(dir, 'rules.md');
      await fs.writeFile(file, content, 'utf-8');
      return [file];
    }
  },
  ollama: {
    id: 'ollama',
    icon: '[OLL]',
    name: 'Ollama (Modelfile.ktrrunner)',
    desc: 'Modelfile siap pakai untuk local LLM (ollama create)',
    async install(targetRoot, content) {
      const escaped = content.replace(/"""/g, "'''");
      const modelFile = `# Modelfile - KtrRunner Flutter Model
# Jalankan di terminal:
#   ollama create ktrrunner-flutter -f Modelfile.ktrrunner
#   ollama run ktrrunner-flutter

FROM qwen2.5-coder:latest

PARAMETER temperature 0.2
PARAMETER top_p 0.95

SYSTEM """
${escaped}
"""
`;
      const file = path.join(targetRoot, 'Modelfile.ktrrunner');
      await fs.writeFile(file, modelFile, 'utf-8');
      return [file];
    }
  },
  router: {
    id: 'router',
    icon: '[RTE]',
    name: '9router & OmniRoute (System Prompt Gateway)',
    desc: 'Prompt sistem untuk multi-model routing gateway',
    async install(targetRoot, content) {
      const dir = path.join(targetRoot, '.omniroute');
      await fs.mkdir(dir, { recursive: true });
      const f1 = path.join(dir, 'system-prompt.txt');
      await fs.writeFile(f1, content, 'utf-8');

      const f2 = path.join(targetRoot, 'ktrrunner-system-prompt.txt');
      await fs.writeFile(f2, content, 'utf-8');
      return [f1, f2];
    }
  },
  nvidia: {
    id: 'nvidia',
    icon: '[NVD]',
    name: 'Nvidia NIM & AI Workbench (.nvidia/prompt.md)',
    desc: 'System prompt untuk Nvidia NIM & NeMo Guardrails',
    async install(targetRoot, content) {
      const dir = path.join(targetRoot, '.nvidia');
      await fs.mkdir(dir, { recursive: true });
      const file = path.join(dir, 'prompt.md');
      await fs.writeFile(file, content, 'utf-8');
      return [file];
    }
  },
  commandcode: {
    id: 'commandcode',
    icon: '[CNT]',
    name: 'CommandCode & Continue.dev (.continue/rules/)',
    desc: 'Aturan kerja untuk CommandCode & Continue extension',
    async install(targetRoot, content) {
      const dir = path.join(targetRoot, '.continue', 'rules');
      await fs.mkdir(dir, { recursive: true });
      const file = path.join(dir, 'ktrrunner.md');
      await fs.writeFile(file, content, 'utf-8');
      return [file];
    }
  },
  windsurf: {
    id: 'windsurf',
    icon: '[WIN]',
    name: 'Windsurf Cascade (.windsurfrules)',
    desc: 'Aturan kerja untuk Windsurf IDE',
    async install(targetRoot, content, lang, scope, aiLangName) {
      const targetLang = aiLangName || (lang === 'en' ? 'English' : 'Bahasa Indonesia');
      const langNote = lang === 'id'
        ? '- Bahasa percakapan: Wajib menggunakan Bahasa Indonesia.'
        : `- Language: Conduct all conversations in ${targetLang}.`;

      const rule = `# .windsurfrules - KtrRunner Flutter Standards
# Scope: ${scope.toUpperCase()}
Cascade Agent WAJIB mematuhi seluruh aturan di file .ktrrunner.

${langNote}
- Standar StatelessWidget (StatefulWidget hanya untuk state/lifecycle murni UI; setState hanya untuk state visual lokal).
- Provider untuk project tugas, BLoC/Riverpod untuk enterprise sesuai kebutuhan (atau ikuti yang sudah ada, termasuk GetX tanpa logic UI di controller).
- Alur berlapis bila relevan: UI -> State Management -> UseCase -> Repository -> DataSource.
- Anti-slop aktif: Kode sederhana, maksimal ~300 baris/file, tanpa komentar di dalam kode.
- Zero hardcoded secrets; database wajib dikunci.
- AI tidak boleh menjalankan project, flutter analyze, atau Test Automation tanpa izin eksplisit pengguna.

Aturan lengkap: .ktrrunner
`;
      const file = path.join(targetRoot, '.windsurfrules');
      await fs.writeFile(file, rule, 'utf-8');
      return [file];
    }
  },
  universal: {
    id: 'universal',
    icon: '[ALL]',
    name: 'Universal Master (.ktrrunner saja)',
    desc: 'Master single-file bundle untuk semua AI',
  }
};

const UI_MESSAGES = {
  id: {
    installTitle: 'Instalasi KtrRunner',
    scopeLabelKey: 'Cakupan    :',
    folderLabelKey: 'Folder     :',
    aiLangLabelKey: 'Bahasa AI  :',
    scopeGlobalShort: 'Global (semua project)',
    scopeProjectShort: 'Project ini',
    stepScope: (isGlobal) => `Mengatur cakupan instalasi (${isGlobal ? 'Global' : 'Project'})`,
    stepLang: (langLabel) => `Mengatur bahasa AI (${langLabel})`,
    stepFlutter: 'Memuat aturan inti Flutter dan Dart',
    stepRefs: 'Memuat referensi arsitektur, testing, dan keamanan',
    stepAntiSlop: 'Menerapkan panduan anti-slop dan kualitas UI',
    stepMaster: 'Membuat file utama .ktrrunner',
    stepAdapters: (count) => `Memasang adapter untuk ${count} platform`,
    doneBox: 'INSTALASI SELESAI',
    doneOk: 'Aturan KtrRunner siap digunakan.',
    doneScopeKey: 'Cakupan   :',
    doneLangKey: 'Bahasa AI :',
    doneFolderKey: 'Folder    :',
    createdFiles: 'File dan adapter yang dibuat:',
    nextSteps: 'Langkah selanjutnya:',
    nextGlobal1: '1. KtrRunner aktif secara global di komputer ini.',
    nextGlobal2: '2. Buka project Flutter di editor atau tool AI Anda.',
    nextProject1: '1. Buka project ini di editor atau tool AI Anda.',
    nextProject2: '2. Tool AI kini dapat membaca aturan KtrRunner.',
    next3: '3. Mulai coding.',
    choicePrompt: 'Pilihan: ',
    invalidChoice: (name, token) => `Pilihan ${name} tidak valid: ${token}`,
    checkboxControls: '↑/↓: pindah • Space: pilih • A: semua • Enter: konfirmasi • Esc: batal',
    radioControls: '↑/↓: pindah • 1-9: cepat • Enter: pilih • Esc: batal',
    selectedCount: (count, name) => `${count} ${name} dipilih`,
    adapterPrompt: 'Pilih platform AI (file .ktrrunner selalu dibuat)',
    adapterSelectionName: 'platform',
    step3Title: 'LANGKAH 3/6 · Pilih cakupan instalasi KtrRunner',
    step3Opt1: 'Project ini',
    step3Opt1Desc: (dir) => `Aktif hanya di folder ini (${dir})`,
    step3Opt2: 'Global',
    step3Opt2Desc: 'Aktif untuk semua project di komputer ini (~/)',
    step3Prompt: 'Pilihan [1/2] (default: 1): ',
    step3ScopeGlobal: 'Global (~/)',
    step3ScopeProject: 'Project ini (./)',
    step3Ok: (label) => `Cakupan: ${fmt.bold(label)}`,
    repoRootErr: '  ✖ Pilih cakupan Global atau jalankan KtrRunner dari folder project target.',
    step4Title: 'LANGKAH 4/6 · Pilih platform AI yang ingin dipasang',
    cancelled: '  ✖ Pemilihan dibatalkan.',
  },
  en: {
    installTitle: 'Installing KtrRunner',
    scopeLabelKey: 'Scope      :',
    folderLabelKey: 'Folder     :',
    aiLangLabelKey: 'AI Lang    :',
    scopeGlobalShort: 'Global (all projects)',
    scopeProjectShort: 'This project',
    stepScope: (isGlobal) => `Setting installation scope (${isGlobal ? 'Global' : 'Project'})`,
    stepLang: (langLabel) => `Setting AI language (${langLabel})`,
    stepFlutter: 'Loading core Flutter and Dart rules',
    stepRefs: 'Loading architecture, testing, and security references',
    stepAntiSlop: 'Applying anti-slop and UI quality guidelines',
    stepMaster: 'Creating master .ktrrunner file',
    stepAdapters: (count) => `Installing adapters for ${count} platform(s)`,
    doneBox: 'INSTALLATION COMPLETE',
    doneOk: 'KtrRunner rules are ready to use.',
    doneScopeKey: 'Scope     :',
    doneLangKey: 'AI Lang   :',
    doneFolderKey: 'Folder    :',
    createdFiles: 'Created files and adapters:',
    nextSteps: 'Next steps:',
    nextGlobal1: '1. KtrRunner is active globally on this machine.',
    nextGlobal2: '2. Open a Flutter project in your editor or AI tool.',
    nextProject1: '1. Open this project in your editor or AI tool.',
    nextProject2: '2. Your AI tool can now read KtrRunner rules.',
    next3: '3. Start coding.',
    choicePrompt: 'Choice: ',
    invalidChoice: (name, token) => `Invalid ${name} choice: ${token}`,
    checkboxControls: '↑/↓: move • Space: select • A: all • Enter: confirm • Esc: cancel',
    radioControls: '↑/↓: move • 1-9: quick • Enter: select • Esc: cancel',
    selectedCount: (count, name) => `${count} ${name}(s) selected`,
    adapterPrompt: 'Select AI platforms (.ktrrunner is always created)',
    adapterSelectionName: 'platform',
    step3Title: 'STEP 3/6 · Select KtrRunner installation scope',
    step3Opt1: 'This project',
    step3Opt1Desc: (dir) => `Active only in this folder (${dir})`,
    step3Opt2: 'Global',
    step3Opt2Desc: 'Active for all projects on this machine (~/)',
    step3Prompt: 'Choice [1/2] (default: 1): ',
    step3ScopeGlobal: 'Global (~/)',
    step3ScopeProject: 'This project (./)',
    step3Ok: (label) => `Scope: ${fmt.bold(label)}`,
    repoRootErr: '  ✖ Select Global scope or run KtrRunner from your target project folder.',
    step4Title: 'STEP 4/6 · Select AI platforms to install',
    cancelled: '  ✖ Selection cancelled.',
  },
};

async function runInstallation(
  scope,
  targetKeys,
  lang = 'id',
  projectDir = process.cwd(),
  uiLang = 'id',
  aiLangName = null,
) {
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

  const content = await buildKtrrunner(lang, scope, langLabel);

  const masterKtrrunner = path.join(targetRoot, '.ktrrunner');
  await fs.writeFile(masterKtrrunner, content, 'utf-8');
  const createdFiles = [masterKtrrunner];

  await showLoadingStep(t.stepAdapters(adapterKeys.length), 360, 7, 7);

  for (const key of adapterKeys) {
    const adapter = ADAPTERS[key];
    if (adapter) {
      const files = await adapter.install(targetRoot, content, lang, scope, langLabel);
      createdFiles.push(...files);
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
  if (isGlobal) {
    console.log(`    ${fmt.dim(t.nextGlobal1)}`);
    console.log(`    ${fmt.dim(t.nextGlobal2)}`);
  } else {
    console.log(`    ${fmt.dim(t.nextProject1)}`);
    console.log(`    ${fmt.dim(t.nextProject2)}`);
  }
  console.log(`    ${fmt.dim(t.next3)}`);
  console.log('');
}

async function selectRadioItem(items, {
  title,
  prompt,
  defaultIndex = 0,
  controlsHint,
  uiLang = 'id',
} = {}) {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  const input = process.stdin;
  const output = process.stdout;

  if (!input.isTTY || !output.isTTY || typeof input.setRawMode !== 'function') {
    console.log(`  ${fmt.cyan('◆')}  ${fmt.bold(title)}`);
    items.forEach((item, index) => {
      const desc = item.desc ? ` ${fmt.dim(item.desc)}` : '';
      console.log(`  ${fmt.slate('│')}  ${fmt.cyan(`${index + 1})`)} ${fmt.bold(item.label)}${desc}`);
    });
    console.log(`  ${fmt.slate('│')}`);

    const rl = createInterface({ input, output });
    const answer = (await new Promise((resolve) => {
      rl.question(`  ${fmt.slate('└')}  ${prompt}`, resolve);
    })).trim();
    rl.close();

    if (!answer) return items[defaultIndex];
    const index = Number(answer) - 1;
    if (Number.isInteger(index) && index >= 0 && index < items.length) {
      return items[index];
    }
    return items[defaultIndex];
  }

  return new Promise((resolve) => {
    let activeIndex = defaultIndex;
    let rendered = false;
    const wasRaw = input.isRaw;
    const hint = controlsHint || t.radioControls;

    const draw = () => {
      const lines = [
        `  ${fmt.cyan('◆')}  ${fmt.bold(title)}`,
        ...items.map((item, index) => {
          const isActive = index === activeIndex;
          const cursor = isActive ? fmt.cyan('›') : ' ';
          const bullet = isActive ? fmt.green('●') : fmt.slate('○');
          const label = isActive ? fmt.bold(item.label) : item.label;
          const desc = item.desc ? ` ${fmt.dim(item.desc)}` : '';
          return `  ${fmt.slate('│')}  ${cursor} ${bullet} ${label}${desc}`;
        }),
        `  ${fmt.slate('└')}  ${fmt.slate(hint)}`,
      ];

      if (rendered) output.write(`\x1b[${lines.length}A`);
      for (const line of lines) output.write(`\r\x1b[2K${line}\n`);
      rendered = true;
    };

    const finish = (result) => {
      input.removeListener('keypress', onKeypress);
      input.setRawMode(Boolean(wasRaw));
      input.pause();
      if (rendered) {
        const totalLines = items.length + 2;
        output.write(`\x1b[${totalLines}A`);
        for (let i = 0; i < totalLines; i++) output.write('\r\x1b[2K\n');
        output.write(`\x1b[${totalLines}A`);
      }
      if (result) {
        output.write(`  ${fmt.green('✔')}  ${fmt.bold(title)} ${fmt.slate('·')} ${fmt.cyan(result.label)}\n  ${fmt.slate('│')}\n`);
      }
      output.write('\x1b[?25h');
      resolve(result);
    };

    const onKeypress = (character, key) => {
      if ((key && key.ctrl && key.name === 'c') || (key && key.name === 'escape')) {
        finish(null);
        return;
      }
      if (key && (key.name === 'return' || key.name === 'enter')) {
        finish(items[activeIndex]);
        return;
      }
      if (key && key.name === 'up') {
        activeIndex = (activeIndex - 1 + items.length) % items.length;
      } else if (key && key.name === 'down') {
        activeIndex = (activeIndex + 1) % items.length;
      } else if (/^[1-9]$/.test(character || '')) {
        const idx = Number(character) - 1;
        if (idx < items.length) {
          activeIndex = idx;
          finish(items[activeIndex]);
          return;
        }
      } else {
        return;
      }

      draw();
    };

    emitKeypressEvents(input);
    input.setRawMode(true);
    input.resume();
    input.on('keypress', onKeypress);
    output.write('\x1b[?25l');
    draw();
  });
}

async function selectCheckboxItems(items, {
  initiallySelected = [],
  prompt,
  emptyInputSelection = [],
  selectionName = 'item',
  uiLang = 'id',
} = {}) {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  const input = process.stdin;
  const output = process.stdout;
  const ids = items.map((item) => item.id);
  const selected = new Set(initiallySelected);

  if (!input.isTTY || !output.isTTY || typeof input.setRawMode !== 'function') {
    console.log(fmt.dim(prompt));
    items.forEach((item, index) => {
      console.log(`  ${index + 1}. ${item.label}`);
    });

    const rl = createInterface({ input, output });
    const answer = (await new Promise((resolve) => {
      rl.question(t.choicePrompt, resolve);
    })).trim();
    rl.close();

    if (!answer) return emptyInputSelection === 'all' ? ids : [...selected];
    if (answer.toLowerCase() === 'all') return ids;
    if (answer.toLowerCase() === 'none') return [];

    const chosen = new Set();
    for (const token of answer.split(',')) {
      const index = Number(token.trim()) - 1;
      if (index < 0 || index >= items.length || !Number.isInteger(index)) {
        throw new Error(t.invalidChoice(selectionName, token.trim()));
      }
      chosen.add(ids[index]);
    }
    return ids.filter((id) => chosen.has(id));
  }

  return new Promise((resolve) => {
    let activeIndex = 0;
    let rendered = false;
    const wasRaw = input.isRaw;

    const draw = () => {
      const activeDesc = items[activeIndex]?.desc || '';
      const lines = [
        `  ${fmt.cyan('◆')}  ${fmt.bold(prompt)}`,
        ...items.map((item, index) => {
          const isActive = index === activeIndex;
          const isChecked = selected.has(item.id);
          const marker = isActive ? fmt.cyan('›') : ' ';
          const checkbox = isChecked ? fmt.green('[✓]') : fmt.slate('[ ]');
          const label = isActive ? fmt.bold(item.label) : item.label;
          return `  ${fmt.slate('│')}  ${marker} ${checkbox} ${label}`;
        }),
        `  ${fmt.slate('│')}  ${fmt.cyan('ℹ')} ${fmt.dim(activeDesc)}`,
        `  ${fmt.slate('└')}  ${fmt.slate(`${t.selectedCount(selected.size, selectionName)} • ${t.checkboxControls}`)}`,
      ];

      if (rendered) output.write(`\x1b[${lines.length}A`);
      for (const line of lines) output.write(`\r\x1b[2K${line}\n`);
      rendered = true;
    };

    const finish = (result) => {
      input.removeListener('keypress', onKeypress);
      input.setRawMode(Boolean(wasRaw));
      input.pause();
      if (rendered) {
        const totalLines = items.length + 3;
        output.write(`\x1b[${totalLines}A`);
        for (let i = 0; i < totalLines; i++) output.write('\r\x1b[2K\n');
        output.write(`\x1b[${totalLines}A`);
      }
      if (result !== null) {
        output.write(`  ${fmt.green('✔')}  ${fmt.bold(prompt)} ${fmt.slate('·')} ${fmt.cyan(t.selectedCount(result.length, selectionName))}\n`);
      }
      output.write('\x1b[?25h');
      resolve(result);
    };

    const onKeypress = (character, key) => {
      if (key && key.ctrl && key.name === 'c') {
        finish(null);
        return;
      }
      if (key && key.name === 'escape') {
        finish(null);
        return;
      }
      if (key && (key.name === 'return' || key.name === 'enter')) {
        finish([...selected]);
        return;
      }

      if (key && key.name === 'up') {
        activeIndex = (activeIndex - 1 + items.length) % items.length;
      } else if (key && key.name === 'down') {
        activeIndex = (activeIndex + 1) % items.length;
      } else if ((key && key.name === 'space') || character === ' ') {
        const idToToggle = ids[activeIndex];
        if (selected.has(idToToggle)) selected.delete(idToToggle);
        else selected.add(idToToggle);
      } else if ((character || '').toLowerCase() === 'a') {
        if (selected.size === items.length) selected.clear();
        else ids.forEach((id) => selected.add(id));
      } else {
        return;
      }

      draw();
    };

    emitKeypressEvents(input);
    input.setRawMode(true);
    input.resume();
    input.on('keypress', onKeypress);
    output.write('\x1b[?25l');
    draw();
  });
}

async function selectAdapters(keys, uiLang = 'id') {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  const items = keys.map((key) => ({
    id: key,
    label: `${ADAPTERS[key].icon} ${ADAPTERS[key].name}`,
    desc: ADAPTERS[key].desc,
  }));
  return selectCheckboxItems(items, {
    initiallySelected: [],
    prompt: t.adapterPrompt,
    emptyInputSelection: [],
    selectionName: t.adapterSelectionName,
    uiLang,
  });
}

async function showInteractiveMenu(projectRoot) {
  showWelcome();

  const chosenLangItem = await selectRadioItem([
    { id: 'id', label: 'Bahasa Indonesia', desc: '(default)' },
    { id: 'en', label: 'English' },
    { id: 'other', label: 'Lainnya / Other', desc: '(CLI default: English)' },
  ], {
    title: 'LANGKAH 2/6 · Pilih bahasa / Select language',
    prompt: 'Pilihan / Choice [1/2/3] (default: 1): ',
    defaultIndex: 0,
    controlsHint: '↑/↓: pindah • 1-3: cepat • Enter: pilih • Esc: batal',
    uiLang: 'id',
  });

  if (!chosenLangItem) {
    console.log(fmt.yellow('  ✖ Pemilihan dibatalkan.'));
    return;
  }

  let uiLang = 'id';
  let selectedLang = 'id';
  let langLabel = 'Bahasa Indonesia';

  if (chosenLangItem.id === 'en') {
    uiLang = 'en';
    selectedLang = 'en';
    langLabel = 'English';
  } else if (chosenLangItem.id === 'other') {
    uiLang = 'en';
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    const customLang = (await new Promise((r) => {
      rl.question(`  ${fmt.slate('│')}  Specify AI language (leave blank for English): `, r);
    })).trim();
    rl.close();
    if (customLang) {
      selectedLang = 'other';
      langLabel = customLang;
    } else {
      selectedLang = 'en';
      langLabel = 'English';
    }
    console.log(`  ${fmt.slate('│')}`);
  }

  const t = UI_MESSAGES[uiLang];

  const chosenScopeItem = await selectRadioItem([
    { id: 'project', label: t.step3Opt1, desc: t.step3Opt1Desc(path.basename(projectRoot)) },
    { id: 'global', label: t.step3Opt2, desc: t.step3Opt2Desc },
  ], {
    title: t.step3Title,
    prompt: t.step3Prompt,
    defaultIndex: 0,
    uiLang,
  });

  if (!chosenScopeItem) {
    console.log(fmt.yellow(t.cancelled));
    return;
  }

  const selectedScope = chosenScopeItem.id;

  if (selectedScope === 'project' && path.resolve(projectRoot) === path.resolve(REPO_ROOT)) {
    console.error(fmt.red(t.repoRootErr));
    return;
  }

  const keys = Object.keys(ADAPTERS).filter((key) => key !== 'universal');
  const chosen = await selectAdapters(keys, uiLang);
  if (chosen === null) {
    console.log(fmt.yellow(t.cancelled));
    return;
  }

  await runInstallation(selectedScope, chosen, selectedLang, projectRoot, uiLang, langLabel);
}

async function main() {
  const args = process.argv.slice(2);

  if (args.includes('--help') || args.includes('-h')) {
    showWelcome();
    console.log(`${fmt.bold('PENGGUNAAN')}
  ktrrunner               Jalankan wizard instalasi interaktif di terminal

  Urutan:
    Welcome -> Bahasa -> Cakupan -> Platform AI -> Loading -> Selesai

  Opsi bantuan:
    --help, -h             Tampilkan bantuan
    --version, -v          Tampilkan versi
`);
    return;
  }

  if (args.includes('--version') || args.includes('-v')) {
    console.log(VERSION);
    return;
  }

  const projectRoot = process.cwd();
  if (args.length > 0) {
    throw new Error('Gunakan perintah ktrrunner tanpa subcommand atau opsi instalasi.');
  }

  await showInteractiveMenu(projectRoot);
}

main().catch((err) => {
  console.error(fmt.red('\n  Error:'), err.message || err);
  process.exit(1);
});
