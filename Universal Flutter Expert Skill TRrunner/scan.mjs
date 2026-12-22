import { execFileSync } from 'child_process';
import { readdirSync, readFileSync, statSync } from 'fs';
import path from 'path';
import {
  HIGH,
  IGNORE_MARK,
  IGNORE_RULES,
  JWT_PATTERN,
  MAX_FILE_BYTES,
  MEDIUM,
  PATTERNS,
  PLACEHOLDER,
  SENSITIVE_FILES,
  SKIP_DIRS,
  SKIP_FILES,
} from './scan-rules.mjs';

export function git(root, args) {
  try {
    return execFileSync('git', args, {
      cwd: root,
      stdio: [
        'ignore',
        'pipe',
        'ignore',
      ],
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch {
    return null;
  }
}

export function isGitRepo(root) {
  const output = git(root, [
    'rev-parse',
    '--is-inside-work-tree',
  ]);
  return output !== null && output.toString().trim() === 'true';
}

function splitZero(output) {
  if (output === null) {
    return [];
  }

  return output.toString('utf-8').split('\0').filter(Boolean);
}

function walk(root, dir = '') {
  const files = [];
  for (const entry of readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const relative = path.posix.join(dir, entry.name);
    if (entry.isDirectory() && !SKIP_DIRS.includes(entry.name)) {
      files.push(...walk(root, relative));
    } else if (entry.isFile()) {
      files.push(relative);
    }
  }

  return files;
}

function listFiles(root, staged, inGit) {
  if (staged) {
    return splitZero(git(root, [
      'diff',
      '--cached',
      '--name-only',
      '-z',
      '--diff-filter=ACMR',
    ]));
  }

  if (inGit) {
    return splitZero(git(root, [
      'ls-files',
      '-z',
      '--cached',
      '--others',
      '--exclude-standard',
    ]));
  }

  return walk(root);
}

function readContent(root, file, staged) {
  if (staged) {
    return git(root, [
      'show',
      `:${file}`,
    ]);
  }

  try {
    const fullPath = path.join(root, file);
    if (statSync(fullPath).size > MAX_FILE_BYTES) {
      return null;
    }

    return readFileSync(fullPath);
  } catch {
    return null;
  }
}

function isReadable(buffer) {
  if (buffer === null || buffer.length > MAX_FILE_BYTES) {
    return false;
  }

  return !buffer.subarray(0, 8000).includes(0);
}

export function mask(value) {
  if (value.length <= 8) {
    return '****';
  }

  if (value.length <= 16) {
    return `${value.slice(0, 2)}****`;
  }

  return `${value.slice(0, 4)}****${value.slice(-4)}`;
}

function jwtRole(token) {
  try {
    const payload = token.split('.')[1];
    return JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')).role || null;
  } catch {
    return null;
  }
}

function jwtFinding(token) {
  const role = jwtRole(token);
  if (role === 'anon' || role === 'authenticated') {
    return null;
  }

  if (role === 'service_role') {
    return {
      id: 'supabase-service-role',
      label: 'Supabase service_role key',
      severity: HIGH,
    };
  }

  return {
    id: 'jwt-token',
    label: 'JWT token',
    severity: MEDIUM,
  };
}

function lineMatches(line) {
  const matches = [];
  for (const pattern of PATTERNS) {
    for (const match of line.matchAll(pattern.regex)) {
      matches.push({
        id: pattern.id,
        label: pattern.label,
        severity: pattern.severity,
        value: match[pattern.group || 0],
      });
    }
  }

  for (const match of line.matchAll(JWT_PATTERN)) {
    const found = jwtFinding(match[0]);
    if (found) {
      matches.push({
        ...found,
        value: match[0],
      });
    }
  }

  return matches;
}

function isCovered(seen, value) {
  return seen.some((item) => item.includes(value) || value.includes(item));
}

function scanText(file, text) {
  const findings = [];
  const lines = text.split(/\r?\n/);
  lines.forEach((line, index) => {
    if (line.includes(IGNORE_MARK)) {
      return;
    }

    const seen = [];
    for (const match of lineMatches(line)) {
      if (PLACEHOLDER.test(match.value) || isCovered(seen, match.value)) {
        continue;
      }

      seen.push(match.value);
      findings.push({
        file,
        line: index + 1,
        id: match.id,
        label: match.label,
        severity: match.severity,
        preview: mask(match.value),
      });
    }
  });

  return findings;
}

function sensitiveFileFinding(file) {
  if (!SENSITIVE_FILES.some((pattern) => pattern.test(file))) {
    return [];
  }

  return [
    {
      file,
      line: 0,
      id: 'sensitive-file',
      severity: HIGH,
      preview: '',
    },
  ];
}

export function missingIgnores(root) {
  return IGNORE_RULES
    .filter((rule) => git(root, [
      'check-ignore',
      '-q',
      '--no-index',
      rule.sample,
    ]) === null)
    .map((rule) => rule.pattern);
}

export async function runScan(root, { staged = false, onProgress = () => {} } = {}) {
  const inGit = isGitRepo(root);
  if (staged && !inGit) {
    throw new Error('--staged butuh repository git / --staged needs a git repository');
  }

  const files = listFiles(root, staged, inGit)
    .filter((file) => !SKIP_FILES.some((pattern) => pattern.test(file)))
    .filter((file) => !file.split('/').some((part) => SKIP_DIRS.includes(part)));
  const findings = [];
  for (const [index, file] of files.entries()) {
    if (index % 25 === 0) {
      onProgress(index, files.length);
      await new Promise((resolve) => setImmediate(resolve));
    }

    findings.push(...sensitiveFileFinding(file));
    const buffer = readContent(root, file, staged);
    if (!isReadable(buffer)) {
      continue;
    }

    findings.push(...scanText(file, buffer.toString('utf-8')));
  }

  return {
    inGit,
    fileCount: files.length,
    findings,
  };
}
