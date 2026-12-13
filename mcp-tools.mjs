import path from 'path';
import { promises as fs } from 'fs';
import {
  ADAPTERS,
  detectInstalledTargets,
  getAdapterPaths,
} from './adapters.mjs';
import {
  CONTENT_ROOT,
  DRAFT_ROOT,
  HOME_DIR,
  REPO_ROOT,
  buildTRrunner,
  loadVersion,
} from './builder.mjs';

const MASTER_RULES_FILE = 'CODING_RULES_byTheRabdal.md';

function resolveScope(value) {
  if (value === 'global') {
    return 'global';
  }

  return 'project';
}

function resolveLang(value) {
  if (value === 'en') {
    return 'en';
  }

  return 'id';
}

function resolveProjectRoot(value) {
  if (typeof value === 'string' && value.trim()) {
    return path.resolve(value);
  }

  return process.cwd();
}

function resolveTargetRoot(scope, projectRoot) {
  if (scope === 'global') {
    return HOME_DIR;
  }

  return projectRoot;
}

function resolveAiLangName(value) {
  if (typeof value !== 'string') {
    return null;
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }

  return trimmed;
}

async function toolInfo() {
  return {
    name: 'trrunner',
    version: loadVersion(),
    repoRoot: REPO_ROOT,
    contentRoot: CONTENT_ROOT,
    adapterCount: Object.keys(ADAPTERS).length,
  };
}

async function toolGetRules() {
  const rulesPath = path.join(CONTENT_ROOT, DRAFT_ROOT, MASTER_RULES_FILE);
  const content = await fs.readFile(rulesPath, 'utf-8');

  return {
    path: rulesPath,
    content,
  };
}

async function toolBuildBundle(args) {
  const lang = resolveLang(args.lang);
  const scope = resolveScope(args.scope);
  const aiLangName = resolveAiLangName(args.aiLangName);
  const content = await buildTRrunner(lang, scope, aiLangName);

  return {
    lang,
    scope,
    aiLangName,
    content,
  };
}

async function toolListAdapters(args) {
  const scope = resolveScope(args.scope);
  const projectRoot = resolveProjectRoot(args.projectRoot);
  const targetRoot = resolveTargetRoot(scope, projectRoot);
  const adapters = Object.entries(ADAPTERS).map(([id, adapter]) => ({
    id,
    name: adapter.name,
    description: adapter.desc,
    files: getAdapterPaths(id, targetRoot).map((file) => path.relative(targetRoot, file) || file),
  }));

  return {
    scope,
    targetRoot,
    adapters,
  };
}

async function toolDetectInstalled(args) {
  const scope = resolveScope(args.scope);
  const projectRoot = resolveProjectRoot(args.projectRoot);
  const targetRoot = resolveTargetRoot(scope, projectRoot);
  const detected = detectInstalledTargets(targetRoot).map((item) => ({
    id: item.id,
    label: item.label,
    description: item.desc,
    files: item.files,
  }));

  return {
    scope,
    targetRoot,
    detected,
  };
}

export const TOOLS = [
  {
    name: 'trrunner_info',
    description: 'Menampilkan versi, lokasi sumber aturan, dan jumlah adapter TRrunner.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: 'trrunner_get_rules',
    description: 'Mengembalikan isi aturan master .draft/CODING_RULES_byTheRabdal.md sebagai teks markdown.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: 'trrunner_build_bundle',
    description: 'Menghasilkan isi bundel .trrunner lengkap tanpa menulis file ke disk.',
    inputSchema: {
      type: 'object',
      properties: {
        lang: {
          type: 'string',
          enum: ['id', 'en'],
          description: 'Bahasa aturan. Default: id.',
        },
        scope: {
          type: 'string',
          enum: ['project', 'global'],
          description: 'Cakupan aturan. Default: project.',
        },
        aiLangName: {
          type: 'string',
          description: 'Nama bahasa AI kustom, misalnya Japanese.',
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'trrunner_list_adapters',
    description: 'Menampilkan daftar adapter agent beserta file tujuan pada cakupan tertentu.',
    inputSchema: {
      type: 'object',
      properties: {
        scope: {
          type: 'string',
          enum: ['project', 'global'],
          description: 'Cakupan adapter. Default: project.',
        },
        projectRoot: {
          type: 'string',
          description: 'Path project target untuk cakupan project. Default: direktori kerja server.',
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'trrunner_detect_installed',
    description: 'Mendeteksi file TRrunner yang sudah terpasang tanpa mengubah apa pun.',
    inputSchema: {
      type: 'object',
      properties: {
        scope: {
          type: 'string',
          enum: ['project', 'global'],
          description: 'Cakupan pemeriksaan. Default: project.',
        },
        projectRoot: {
          type: 'string',
          description: 'Path project target untuk cakupan project. Default: direktori kerja server.',
        },
      },
      additionalProperties: false,
    },
  },
];

const HANDLERS = {
  trrunner_info: toolInfo,
  trrunner_get_rules: toolGetRules,
  trrunner_build_bundle: toolBuildBundle,
  trrunner_list_adapters: toolListAdapters,
  trrunner_detect_installed: toolDetectInstalled,
};

export async function runTool(name, args) {
  const handler = HANDLERS[name];
  if (!handler) {
    throw new Error(`Tool tidak dikenal: ${name}`);
  }

  return handler(args);
}
