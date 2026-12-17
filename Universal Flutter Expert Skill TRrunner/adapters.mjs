import { promises as fs, existsSync } from 'fs';
import path from 'path';
import { HOME_DIR } from './builder.mjs';

function buildSummaryRule(header, lang, scope, aiLangName) {
  const targetLang = aiLangName || (lang === 'en' ? 'English' : 'Bahasa Indonesia');
  const langNote = lang === 'id'
    ? '- Bahasa percakapan: Seluruh percakapan, penjelasan, dan laporan WAJIB dalam Bahasa Indonesia.'
    : `- Language: Conduct all conversations, explanations, and reports in ${targetLang}.`;

  return `${header}
# Scope: ${scope.toUpperCase()}

Anda WAJIB mematuhi seluruh aturan coding Flutter di file .trrunner.

Ringkasan Aturan:
${langNote}
- Standar StatelessWidget (StatefulWidget hanya untuk state/lifecycle murni UI; setState hanya untuk state visual lokal).
- Project tugas: Provider default; enterprise: BLoC/Riverpod sesuai kebutuhan; project existing wajib mengikuti state management yang sudah dipakai (termasuk GetX tanpa navigasi/dialog di controller); jangan campur di satu domain.
- Terapkan alur UI -> State Management -> UseCase -> Repository -> DataSource bila project memakai arsitektur berlapis.
- Anti-slop aktif: Kode sederhana, maksimal 300 baris/file, tanpa komentar selain doc comment (///) pada API publik, tanpa if bersarang (guard clause/switch/pisahkan method; rantai else if diperbolehkan).
- Gaya multi-line: Satu statement per baris, blok memakai {}, object/list/parameter multi-item satu per baris, tanpa ternary bersarang.
- Alur bila project memakai arsitektur berlapis: UI -> State Management -> Repository -> Data Source, tambahkan Use Case bila logic kompleks/berulang atau diwajibkan.
- Keamanan: Zero hardcoded secrets, kunci database (Firebase default-deny, Supabase RLS, enkripsi DB lokal), gunakan secure storage (contoh: flutter_secure_storage).
- Batasan Eksekusi: AI tidak boleh menjalankan project, build, atau run tanpa persetujuan eksplisit; flutter analyze selalu manual; Test Automation & Security Audit wajib izin eksplisit pengguna.

Aturan lengkap tersedia di: .trrunner
`;
}

async function writeSingleFile(filePath, content) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, content, 'utf-8');
  return [filePath];
}

export const ADAPTERS = {
  cursor: {
    id: 'cursor',
    icon: '[CUR]',
    name: 'Cursor (.cursorrules)',
    desc: 'Aturan otomatis untuk Cursor AI IDE',
    install: (targetRoot, _content, lang, scope, aiLangName) =>
      writeSingleFile(
        path.join(targetRoot, '.cursorrules'),
        buildSummaryRule('# .cursorrules - TRrunner Flutter Standards', lang, scope, aiLangName),
      ),
  },
  claude: {
    id: 'claude',
    icon: '[CLA]',
    name: 'Claude (CLAUDE.md & .claude/skills/)',
    desc: 'Aturan kerja untuk Claude Code terminal & desktop',
    async install(targetRoot, content, lang, scope, aiLangName) {
      const md = await writeSingleFile(
        path.join(targetRoot, 'CLAUDE.md'),
        buildSummaryRule('# CLAUDE.md - TRrunner Flutter Standards', lang, scope, aiLangName),
      );
      const skill = await writeSingleFile(
        path.join(targetRoot, '.claude', 'skills', 'universal-ai-coding', 'SKILL.md'),
        content,
      );
      return [...md, ...skill];
    },
  },
  vscode: {
    id: 'vscode',
    icon: '[VSC]',
    name: 'GitHub Copilot & VS Code (.github/copilot-instructions.md)',
    desc: 'Workspace instructions resmi untuk GitHub Copilot',
    install: (targetRoot, _content, lang, scope, aiLangName) =>
      writeSingleFile(
        path.join(targetRoot, '.github', 'copilot-instructions.md'),
        buildSummaryRule('# GitHub Copilot Custom Instructions - TRrunner', lang, scope, aiLangName),
      ),
  },
  gemini: {
    id: 'gemini',
    icon: '[GEM]',
    name: 'Google Antigravity & Gemini CLI (.gemini/skills/)',
    desc: 'Skill resmi untuk Antigravity IDE & Gemini CLI',
    install: (targetRoot, content) =>
      writeSingleFile(path.join(targetRoot, '.gemini', 'skills', 'universal-ai-coding', 'SKILL.md'), content),
  },
  opencode: {
    id: 'opencode',
    icon: '[OPC]',
    name: 'OpenCode (.opencode/skills/ & instructions.md)',
    desc: 'Skill & instruksi native untuk OpenCode Agent',
    async install(targetRoot, content) {
      const s = await writeSingleFile(path.join(targetRoot, '.opencode', 'skills', 'universal-ai-coding', 'SKILL.md'), content);
      const i = await writeSingleFile(path.join(targetRoot, '.opencode', 'instructions.md'), content);
      const res = [...s, ...i];
      if (targetRoot === HOME_DIR) {
        res.push(...await writeSingleFile(path.join(HOME_DIR, '.config', 'opencode', 'skills', 'universal-ai-coding', 'SKILL.md'), content));
      }
      return res;
    },
  },
  kiro: {
    id: 'kiro',
    icon: '[KIR]',
    name: 'Kiro AI (.kiro/rules.md)',
    desc: 'Aturan kerja untuk Kiro coding agent',
    install: (targetRoot, content) => writeSingleFile(path.join(targetRoot, '.kiro', 'rules.md'), content),
  },
  ollama: {
    id: 'ollama',
    icon: '[OLL]',
    name: 'Ollama (Modelfile.trrunner)',
    desc: 'Modelfile siap pakai untuk local LLM (ollama create)',
    install(targetRoot, content) {
      const escaped = content.replace(/"""/g, "'''");
      const modelFile = `# Modelfile - TRrunner Flutter Model\n#   ollama create trrunner-flutter -f Modelfile.trrunner\n#   ollama run trrunner-flutter\n\nFROM qwen2.5-coder:latest\n\nPARAMETER temperature 0.2\nPARAMETER top_p 0.95\n\nSYSTEM """\n${escaped}\n"""\n`;
      return writeSingleFile(path.join(targetRoot, 'Modelfile.trrunner'), modelFile);
    },
  },
  router: {
    id: 'router',
    icon: '[RTE]',
    name: '9router & OmniRoute (System Prompt Gateway)',
    desc: 'Prompt sistem untuk multi-model routing gateway',
    async install(targetRoot, content) {
      const f1 = await writeSingleFile(path.join(targetRoot, '.omniroute', 'system-prompt.txt'), content);
      const f2 = await writeSingleFile(path.join(targetRoot, 'trrunner-system-prompt.txt'), content);
      return [...f1, ...f2];
    },
  },
  nvidia: {
    id: 'nvidia',
    icon: '[NVD]',
    name: 'Nvidia NIM & AI Workbench (.nvidia/prompt.md)',
    desc: 'System prompt untuk Nvidia NIM & NeMo Guardrails',
    install: (targetRoot, content) => writeSingleFile(path.join(targetRoot, '.nvidia', 'prompt.md'), content),
  },
  commandcode: {
    id: 'commandcode',
    icon: '[CNT]',
    name: 'CommandCode & Continue.dev (.continue/rules/)',
    desc: 'Aturan kerja untuk CommandCode & Continue extension',
    install: (targetRoot, content) => writeSingleFile(path.join(targetRoot, '.continue', 'rules', 'trrunner.md'), content),
  },
  windsurf: {
    id: 'windsurf',
    icon: '[WIN]',
    name: 'Windsurf Cascade (.windsurfrules)',
    desc: 'Aturan kerja untuk Windsurf IDE',
    install: (targetRoot, _content, lang, scope, aiLangName) =>
      writeSingleFile(
        path.join(targetRoot, '.windsurfrules'),
        buildSummaryRule('# .windsurfrules - TRrunner Flutter Standards', lang, scope, aiLangName),
      ),
  },
  universal: {
    id: 'universal',
    icon: '[ALL]',
    name: 'Universal Master (.trrunner saja)',
    desc: 'Master single-file bundle untuk semua AI',
  },
};

export function getAdapterPaths(key, targetRoot) {
  switch (key) {
    case 'universal':
      return [path.join(targetRoot, '.trrunner')];
    case 'cursor':
      return [path.join(targetRoot, '.cursorrules')];
    case 'claude':
      return [
        path.join(targetRoot, 'CLAUDE.md'),
        path.join(targetRoot, '.claude', 'skills', 'universal-ai-coding', 'SKILL.md'),
      ];
    case 'vscode':
      return [path.join(targetRoot, '.github', 'copilot-instructions.md')];
    case 'gemini':
      return [path.join(targetRoot, '.gemini', 'skills', 'universal-ai-coding', 'SKILL.md')];
    case 'opencode':
      return [
        path.join(targetRoot, '.opencode', 'skills', 'universal-ai-coding', 'SKILL.md'),
        path.join(targetRoot, '.opencode', 'instructions.md'),
        ...(targetRoot === HOME_DIR
          ? [path.join(HOME_DIR, '.config', 'opencode', 'skills', 'universal-ai-coding', 'SKILL.md')]
          : []),
      ];
    case 'kiro':
      return [path.join(targetRoot, '.kiro', 'rules.md')];
    case 'ollama':
      return [path.join(targetRoot, 'Modelfile.trrunner')];
    case 'router':
      return [
        path.join(targetRoot, '.omniroute', 'system-prompt.txt'),
        path.join(targetRoot, 'trrunner-system-prompt.txt'),
      ];
    case 'nvidia':
      return [path.join(targetRoot, '.nvidia', 'prompt.md')];
    case 'commandcode':
      return [path.join(targetRoot, '.continue', 'rules', 'trrunner.md')];
    case 'windsurf':
      return [path.join(targetRoot, '.windsurfrules')];
    default:
      return [];
  }
}

export function detectInstalledTargets(targetRoot) {
  const keys = ['universal', ...Object.keys(ADAPTERS).filter((k) => k !== 'universal')];
  const detected = [];
  for (const key of keys) {
    const adapter = ADAPTERS[key];
    const files = getAdapterPaths(key, targetRoot).filter((p) => existsSync(p));
    if (files.length > 0) {
      detected.push({
        id: key,
        label: `${adapter.icon} ${adapter.name}`,
        desc: files.map((f) => path.relative(targetRoot, f) || f).join(', '),
        files,
      });
    }
  }
  return detected;
}

export async function removeEmptyAncestors(filePath, stopRoot) {
  let current = path.dirname(filePath);
  const resolvedStop = path.resolve(stopRoot);
  while (path.resolve(current) !== resolvedStop && path.resolve(current).startsWith(resolvedStop)) {
    try {
      await fs.rmdir(current);
      current = path.dirname(current);
    } catch {
      break;
    }
  }
}
