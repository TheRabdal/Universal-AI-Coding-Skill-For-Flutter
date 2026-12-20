import path from 'path';
import { HOME_DIR } from './builder.mjs';

export function isGlobalRoot(root) {
  return root === HOME_DIR;
}

export function owned(filePath) {
  return {
    path: filePath,
    shared: false,
  };
}

export function hook(filePath) {
  return {
    path: filePath,
    shared: false,
    hook: true,
  };
}

export function shared(filePath) {
  return {
    path: filePath,
    shared: true,
  };
}

export function agentsPaths(root) {
  if (isGlobalRoot(root)) {
    return [
      shared(path.join(root, '.codex', 'AGENTS.md')),
      shared(path.join(root, '.config', 'opencode', 'AGENTS.md')),
      shared(path.join(root, '.gemini', 'AGENTS.md')),
      shared(path.join(root, '.copilot', 'copilot-instructions.md')),
    ];
  }

  return [
    shared(path.join(root, 'AGENTS.md')),
  ];
}

export function claudeMdPath(root) {
  if (isGlobalRoot(root)) {
    return path.join(root, '.claude', 'CLAUDE.md');
  }

  return path.join(root, 'CLAUDE.md');
}

export function claudeImport(root) {
  if (isGlobalRoot(root)) {
    return '@~/.trrunner';
  }

  return '@./.trrunner';
}

export function geminiMdPath(root) {
  if (isGlobalRoot(root)) {
    return path.join(root, '.gemini', 'GEMINI.md');
  }

  return path.join(root, 'GEMINI.md');
}

export function geminiImport(root) {
  if (isGlobalRoot(root)) {
    return '@../.trrunner';
  }

  return '@./.trrunner';
}

export function opencodeDir(root) {
  if (isGlobalRoot(root)) {
    return path.join('.config', 'opencode');
  }

  return '.opencode';
}

export function skillPath(root, toolDir) {
  return path.join(root, toolDir, 'skills', 'universal-ai-coding', 'SKILL.md');
}

export function displayPaths(root, filePaths) {
  const shown = filePaths
    .map((filePath) => path.relative(root, filePath) || filePath)
    .map((item) => item.replace(/([\\/])references[\\/][^\\/]+\.md$/, '$1references$1'));
  return [...new Set(shown)].join(', ');
}
