import { HOME_DIR } from './builder.mjs';
import { mkdir, readFile, writeFile } from 'fs/promises';
import path from 'path';

const PACKAGE_NAME = 'trrunner';
const REGISTRY_URL = `https://registry.npmjs.org/${PACKAGE_NAME}/latest`;
const CACHE_DIR = path.join(HOME_DIR, '.config', 'trrunner');
const CACHE_FILE = path.join(CACHE_DIR, 'update-check.json');
const COOLDOWN_MS = 24 * 60 * 60 * 1000; // cek npm maksimal sekali per hari

function parseSemver(v) {
  const parts = String(v || '0.0.0').split('.');
  return [Number(parts[0]) || 0, Number(parts[1]) || 0, Number(parts[2]) || 0];
}

function compareSemver(a, b) {
  const pa = parseSemver(a);
  const pb = parseSemver(b);
  for (let i = 0; i < 3; i++) {
    if (pa[i] !== pb[i]) return pa[i] < pb[i] ? -1 : 1;
  }
  return 0;
}

async function readCache() {
  try {
    const raw = await readFile(CACHE_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function writeCache(latest) {
  try {
    await mkdir(CACHE_DIR, { recursive: true });
    await writeFile(CACHE_FILE, JSON.stringify({ latest, checkedAt: Date.now() }), 'utf-8');
  } catch {
    // cache gagal ditulis tidak masalah
  }
}

export async function checkForUpdate(currentVersion) {
  const cache = await readCache();
  if (cache && cache.latest && Date.now() - (cache.checkedAt || 0) < COOLDOWN_MS) {
    return {
      latest: cache.latest,
      updateAvailable: compareSemver(currentVersion, cache.latest) < 0,
    };
  }

  let latest = null;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(REGISTRY_URL, { signal: controller.signal });
    clearTimeout(timeout);
    if (res.ok) {
      const data = await res.json();
      latest = data['dist-tags']?.latest || data.version;
    }
  } catch {
    // offline / jaringan error: diam saja, jangan acak-kan CLI
  }

  if (latest) {
    await writeCache(latest);
  }

  return {
    latest,
    updateAvailable: latest ? compareSemver(currentVersion, latest) < 0 : false,
  };
}
