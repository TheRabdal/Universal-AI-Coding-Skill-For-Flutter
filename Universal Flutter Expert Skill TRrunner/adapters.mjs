import path from 'path';
import {
  pointer,
  SKILL_FIELDS,
  upsertSharedFile,
  withFrontmatter,
  writeOwnedFile,
} from './instructions.mjs';
import { installReminderHook, settingsPath } from './claude-settings.mjs';
import { installReferences, referenceIndex, referencePaths } from './references.mjs';
import {
  agentsPaths,
  hook,
  claudeImport,
  claudeMdPath,
  geminiImport,
  geminiMdPath,
  opencodeDir,
  owned,
  shared,
  skillPath,
} from './paths.mjs';

function skillContent(ctx) {
  return withFrontmatter(SKILL_FIELDS, `${referenceIndex(ctx.lang)}${ctx.content}`);
}

async function writeShared(entries, body) {
  const results = [];
  for (const entry of entries) {
    results.push(...await upsertSharedFile(entry.path, body));
  }

  return results;
}

export const ADAPTERS = {
  universal: {
    icon: '[ALL]',
    name: 'Universal Master (.trrunner)',
    paths: (root) => [owned(path.join(root, '.trrunner'))],
    install: (ctx) => writeOwnedFile(path.join(ctx.targetRoot, '.trrunner'), ctx.content),
  },
  agents: {
    icon: '[AGT]',
    name: 'AGENTS.md (Codex, Cursor, Copilot, Windsurf, Kiro, OpenCode, Antigravity)',
    paths: agentsPaths,
    install: (ctx) => writeShared(agentsPaths(ctx.targetRoot), pointer(ctx)),
  },
  claude: {
    icon: '[CLA]',
    name: 'Claude Code (CLAUDE.md + @import .trrunner)',
    desc: 'CLAUDE.md memuat .trrunner; hook mengingatkan aturan di setiap prompt',
    paths: (root) => [
      shared(claudeMdPath(root)),
      owned(skillPath(root, '.claude')),
      ...referencePaths(root, '.claude'),
      hook(settingsPath(root)),
    ],
    install: async (ctx) => [
      ...await upsertSharedFile(
        claudeMdPath(ctx.targetRoot),
        pointer(ctx, claudeImport(ctx.targetRoot)),
      ),
      ...await writeOwnedFile(
        skillPath(ctx.targetRoot, '.claude'),
        skillContent(ctx),
      ),
      ...await installReferences(ctx.targetRoot, '.claude'),
      ...await installReminderHook(settingsPath(ctx.targetRoot), ctx.lang),
    ],
  },
  cursor: {
    icon: '[CUR]',
    name: 'Cursor (.cursor/rules/trrunner.mdc)',
    desc: 'Rule alwaysApply berisi direktif + bundel penuh',
    projectOnly: true,
    paths: (root) => [
      owned(path.join(root, '.cursor', 'rules', 'trrunner.mdc')),
      owned(path.join(root, '.cursorrules')),
    ],
    install: async (ctx) => {
      const filePath = path.join(ctx.targetRoot, '.cursor', 'rules', 'trrunner.mdc');

      const fields = {
        description: 'TRrunner Flutter coding rules',
        alwaysApply: 'true',
      };
      return writeOwnedFile(
        filePath,
        withFrontmatter(fields, `${pointer(ctx)}\n${ctx.content}`),
      );
    },
  },
  vscode: {
    icon: '[VSC]',
    name: 'GitHub Copilot (.github/copilot-instructions.md)',
    desc: 'Instruksi repository + instruksi untuk semua file (applyTo **)',
    projectOnly: true,
    paths: (root) => [
      shared(path.join(root, '.github', 'copilot-instructions.md')),
      owned(path.join(root, '.github', 'instructions', 'trrunner.instructions.md')),
    ],
    install: async (ctx) => [
      ...await upsertSharedFile(
        path.join(ctx.targetRoot, '.github', 'copilot-instructions.md'),
        pointer(ctx),
      ),
      ...await writeOwnedFile(
        path.join(ctx.targetRoot, '.github', 'instructions', 'trrunner.instructions.md'),
        withFrontmatter({ applyTo: '"**"' }, pointer(ctx)),
      ),
    ],
  },
  gemini: {
    icon: '[GEM]',
    name: 'Gemini CLI & Antigravity (GEMINI.md + @import .trrunner)',
    desc: 'GEMINI.md memuat .trrunner otomatis di setiap sesi',
    paths: (root) => [
      shared(geminiMdPath(root)),
      owned(skillPath(root, '.gemini')),
      ...referencePaths(root, '.gemini'),
    ],
    install: async (ctx) => [
      ...await upsertSharedFile(
        geminiMdPath(ctx.targetRoot),
        pointer(ctx, geminiImport(ctx.targetRoot)),
      ),
      ...await writeOwnedFile(
        skillPath(ctx.targetRoot, '.gemini'),
        skillContent(ctx),
      ),
      ...await installReferences(ctx.targetRoot, '.gemini'),
    ],
  },
  opencode: {
    icon: '[OPC]',
    name: 'OpenCode (AGENTS.md + skill)',
    desc: 'OpenCode membaca AGENTS.md; skill ditambahkan',
    paths: (root) => [
      owned(skillPath(root, opencodeDir(root))),
      ...referencePaths(root, opencodeDir(root)),
      owned(path.join(root, '.opencode', 'instructions.md')),
    ],
    install: async (ctx) => [
      ...await writeOwnedFile(
        skillPath(ctx.targetRoot, opencodeDir(ctx.targetRoot)),
        skillContent(ctx),
      ),
      ...await installReferences(ctx.targetRoot, opencodeDir(ctx.targetRoot)),
    ],
  },
  kiro: {
    icon: '[KIR]',
    name: 'Kiro (.kiro/steering/trrunner.md)',
    desc: 'Steering dengan inclusion always',
    paths: (root) => [
      owned(path.join(root, '.kiro', 'steering', 'trrunner.md')),
      owned(path.join(root, '.kiro', 'rules.md')),
    ],
    install: (ctx) => {
      const importLine = ctx.isGlobal
        ? ''
        : '#[[file:.trrunner]]';
      return writeOwnedFile(
        path.join(ctx.targetRoot, '.kiro', 'steering', 'trrunner.md'),
        withFrontmatter({ inclusion: 'always' }, pointer(ctx, importLine)),
      );
    },
  },
  windsurf: {
    icon: '[WIN]',
    name: 'Windsurf (.windsurf/rules/trrunner.md)',
    desc: 'Rule dengan trigger always_on',
    projectOnly: true,
    paths: (root) => [
      owned(path.join(root, '.windsurf', 'rules', 'trrunner.md')),
      owned(path.join(root, '.windsurfrules')),
    ],
    install: async (ctx) => {
      const filePath = path.join(ctx.targetRoot, '.windsurf', 'rules', 'trrunner.md');

      return writeOwnedFile(
        filePath,
        withFrontmatter({ trigger: 'always_on' }, pointer(ctx)),
      );
    },
  },
  commandcode: {
    icon: '[CNT]',
    name: 'CommandCode & Continue.dev (.continue/rules/trrunner.md)',
    desc: 'Rule alwaysApply berisi bundel penuh',
    paths: (root) => [owned(path.join(root, '.continue', 'rules', 'trrunner.md'))],
    install: (ctx) => {
      const fields = {
        name: 'TRrunner',
        alwaysApply: 'true',
      };
      return writeOwnedFile(
        path.join(ctx.targetRoot, '.continue', 'rules', 'trrunner.md'),
        withFrontmatter(fields, ctx.content),
      );
    },
  },
  export: {
    icon: '[EXP]',
    name: 'Ekspor system prompt (manual: Ollama, gateway, NIM)',
    desc: 'Tidak dibaca otomatis; untuk ditempel manual sebagai system prompt',
    paths: (root) => [
      owned(path.join(root, 'trrunner-system-prompt.txt')),
      owned(path.join(root, 'Modelfile.trrunner')),
      owned(path.join(root, '.omniroute', 'system-prompt.txt')),
      owned(path.join(root, '.nvidia', 'prompt.md')),
    ],
    install: async (ctx) => {
      const escaped = ctx.content.replace(/"""/g, "'''");
      const modelFile = `# Modelfile - TRrunner Flutter Model\n#   ollama create trrunner-flutter -f Modelfile.trrunner\n#   ollama run trrunner-flutter\n\nFROM qwen2.5-coder:latest\n\nPARAMETER temperature 0.2\nPARAMETER top_p 0.95\n\nSYSTEM """\n${escaped}\n"""\n`;
      return [
        ...await writeOwnedFile(path.join(ctx.targetRoot, 'trrunner-system-prompt.txt'), ctx.content),
        ...await writeOwnedFile(path.join(ctx.targetRoot, 'Modelfile.trrunner'), modelFile),
      ];
    },
  },
};

export const ALWAYS_INSTALLED = [
  'universal',
  'agents',
];

export const DEFAULT_ADAPTERS = [
  'claude',
  'cursor',
  'vscode',
  'gemini',
  'opencode',
  'kiro',
  'windsurf',
  'commandcode',
];

export const SELECTABLE_ADAPTERS = Object.keys(ADAPTERS).filter((key) => !ALWAYS_INSTALLED.includes(key));

export function supportsScope(key, scope) {
  return scope !== 'global' || !ADAPTERS[key].projectOnly;
}
