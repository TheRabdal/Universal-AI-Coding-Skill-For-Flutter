import { promises as fs, existsSync, readFileSync } from 'fs';
import path from 'path';
import { antiAiDirective } from './anti-ai-rules.mjs';

export const BLOCK_START = '<!-- TRrunner:start -->';
export const BLOCK_END = '<!-- TRrunner:end -->';

const TRRUNNER_MARKER = /trrunner/i;
const BLOCK_PATTERN = /<!-- TRrunner:start -->[\s\S]*?<!-- TRrunner:end -->(?:\r?\n)*/;
const LEGACY_HEADERS = [
  '# CLAUDE.md - TRrunner Flutter Standards',
  '# GitHub Copilot Custom Instructions - TRrunner',
  '# .cursorrules - TRrunner Flutter Standards',
  '# .windsurfrules - TRrunner Flutter Standards',
];

const SUMMARY_ID = `Aturan inti (tidak boleh dilanggar):
- Standar StatelessWidget (StatefulWidget hanya untuk state/lifecycle murni UI; setState hanya untuk state visual lokal).
- Project tugas: Provider default; enterprise: BLoC/Riverpod sesuai kebutuhan; project existing wajib mengikuti state management yang sudah dipakai (termasuk GetX tanpa navigasi/dialog di controller); jangan campur di satu domain.
- Anti-slop: kode sederhana, maksimal 300 baris/file, tanpa komentar selain doc comment (///) pada API publik yang perlu dijelaskan, tanpa if bersarang (guard clause/switch/pisahkan method; rantai else if diperbolehkan).
- Gaya multi-line: satu statement per baris, blok memakai {}, object/list/parameter multi-item satu per baris, tanpa ternary bersarang.
- Struktur modular untuk project baru: lib/core, lib/modules/<fitur> (state management, models, screens, services, widgets), lib/packages/packages.dart, file barrel per folder (export relatif ke isi folder sendiri, path package ke folder lain), semua file cukup import 'package:<app>/packages/packages.dart', core tidak memakai isi modules; project existing ikuti strukturnya.
- Alur bila project memakai arsitektur berlapis: UI -> State Management -> Repository -> Data Source; tambahkan Use Case bila logic kompleks/berulang atau diwajibkan project.
- Keamanan: secret (service_role, key payment/AI, private key, password DB) hanya di backend, tidak di kode, aset, .env, --dart-define, log, maupun chat; pakai placeholder dan .env.example; file kredensial wajib di .gitignore; database wajib dikunci (Firebase default-deny, Supabase RLS, enkripsi DB lokal); token di secure storage.
- Batasan eksekusi: AI tidak boleh menjalankan project, build, atau run tanpa persetujuan eksplisit; flutter analyze selalu manual; Test Automation dan Security Audit wajib izin eksplisit pengguna.`;

function directiveId(ref) {
  return `# TRrunner: Aturan Coding Flutter (WAJIB DIPATUHI)

**Bahasa percakapan: Bahasa Indonesia.** Semua jawaban, penjelasan, pertanyaan, ringkasan, dan laporan WAJIB memakai Bahasa Indonesia, apa pun bahasa kode, komentar, atau dokumen di project. Istilah teknis dan identifier tetap seperti aslinya. Ganti bahasa hanya jika pengguna memintanya secara eksplisit.

Project ini memakai TRrunner. Aturan di \`${ref}\` WAJIB dipatuhi oleh setiap AI, di setiap sesi, tanpa pengecualian.
1. Sebelum menjawab, menganalisis, membuat, atau mengubah kode, baca \`${ref}\` sampai selesai.
2. Sebelum SETIAP perubahan kode, baca ulang bagian \`${ref}\` yang relevan. Jangan mengandalkan ingatan.
3. Jika ada konflik antar aturan, aturan yang lebih ketat berlaku.
4. Jika permintaan pengguna bertentangan dengan \`${ref}\`, jangan melanggar diam-diam: sebutkan aturan yang dilanggar dan minta konfirmasi eksplisit dulu.
5. Setelah mengubah kode, periksa hasilnya terhadap aturan inti di bawah, lalu tulis "Cek TRrunner: lulus" atau sebutkan pelanggaran yang tersisa.
6. Di respons pertama sesi, tulis satu baris: "TRrunner aktif: aturan .trrunner sudah dibaca."
7. Jika \`${ref}\` tidak dapat dibaca, beri tahu pengguna sebelum mulai bekerja.`;
}

function directiveEn(ref, langName) {
  return `# TRrunner: Flutter Coding Rules (MANDATORY)

**Conversation language: ${langName}.** Every answer, explanation, question, summary, and report MUST be in ${langName}, whatever language the project's code, comments, or documents use. Keep technical terms and identifiers as they are. Switch language only if the user explicitly asks.

This project uses TRrunner. Every AI MUST follow the rules in \`${ref}\`, in every session, without exception.
1. Before answering, analyzing, creating, or changing any code, read \`${ref}\` in full.
2. Before EVERY code change, re-read the relevant sections of \`${ref}\`. Do not rely on memory.
3. When rules conflict, the stricter one applies.
4. If a user request conflicts with \`${ref}\`, do not break the rule silently: name the rule and ask for explicit confirmation first.
5. After changing code, check the result against the core rules below, then write "TRrunner check: passed" or list the remaining violations.
6. In your first response of the session, write one line: "TRrunner active: .trrunner rules have been read."
7. If \`${ref}\` cannot be read, tell the user before starting any work.`;
}

export function buildPointer({ ref, lang, aiLangName, importLine = '', antiAi = false }) {
  const langName = aiLangName || 'English';
  const directive = lang === 'id'
    ? directiveId(ref)
    : directiveEn(ref, langName);
  const parts = [
    directive,
    SUMMARY_ID,
  ];

  if (antiAi) {
    parts.unshift(antiAiDirective(lang));
  }

  if (importLine) {
    parts.push(importLine);
  }

  return `${parts.join('\n\n')}\n`;
}

export function withFrontmatter(fields, body) {
  const lines = Object.entries(fields).map(([key, value]) => `${key}: ${value}`);
  return `---\n${lines.join('\n')}\n---\n\n${body}`;
}

export function hasBlock(content) {
  return content.includes(BLOCK_START) && content.includes(BLOCK_END);
}

function isLegacyFile(content) {
  return LEGACY_HEADERS.some((header) => content.startsWith(header));
}

function readText(filePath) {
  if (!existsSync(filePath)) {
    return null;
  }

  return readFileSync(filePath, 'utf-8');
}

export function isTRrunnerFile(filePath) {
  const content = readText(filePath);
  if (content === null) {
    return false;
  }

  return TRRUNNER_MARKER.test(content);
}

export function isTRrunnerShared(filePath) {
  const content = readText(filePath);
  if (content === null) {
    return false;
  }

  return hasBlock(content) || isLegacyFile(content);
}

export async function writeOwnedFile(filePath, content) {
  if (existsSync(filePath) && !isTRrunnerFile(filePath)) {
    return [
      {
        path: filePath,
        skipped: true,
      },
    ];
  }

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, content, 'utf-8');
  return [
    {
      path: filePath,
      skipped: false,
    },
  ];
}

export async function upsertSharedFile(filePath, body) {
  const block = `${BLOCK_START}\n${body.trim()}\n${BLOCK_END}\n`;
  const current = readText(filePath);
  let next = block;

  if (current !== null && hasBlock(current)) {
    next = current.replace(BLOCK_PATTERN, `${block}\n`);
  } else if (current !== null && !isLegacyFile(current) && current.trim()) {
    next = `${block}\n${current}`;
  }

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, next, 'utf-8');
  return [
    {
      path: filePath,
      skipped: false,
    },
  ];
}

export async function removeSharedBlock(filePath) {
  const current = readText(filePath);
  if (current === null) {
    return;
  }

  const rest = isLegacyFile(current)
    ? ''
    : current.replace(BLOCK_PATTERN, '');

  if (!rest.trim()) {
    await fs.rm(filePath, { force: true });
    return;
  }

  await fs.writeFile(filePath, rest, 'utf-8');
}

export const SKILL_FIELDS = {
  name: 'universal-ai-coding',
  description: 'Aturan coding Flutter/Dart TRrunner. Gunakan saat membuat, membaca, memperbaiki, mereview, mengamankan, atau refactoring kode Flutter dan Dart.',
};

export function pointer(ctx, importLine = '') {
  const ref = ctx.isGlobal
    ? '~/.trrunner'
    : '.trrunner';
  return buildPointer({
    ref,
    lang: ctx.lang,
    aiLangName: ctx.aiLangName,
    importLine,
    antiAi: ctx.antiAi,
  });
}
