// Copyright (c) 2026 Johnny Chu (Chu Hoàng Anh) / BizCity. GPL-2.0-or-later. See LICENSE.
// @bizcity-layer platform
// [2026-12-13 02:31 AM Johnny Chu - Chu Hoàng Anh] BAS-10 — khuôn tài liệu của repo nghiệp vụ (cổng INIT, SC-STD-6) và ranh giới kiến trúc quét tĩnh (cổng ARCH, SC-STD-7).
//   Hàm thuần + đọc đĩa tối thiểu; standard-check và capability-check cùng dùng. Không phụ thuộc gói ngoài (R-PLAT-5), không gọi mạng, không chạy mã của repo được kiểm.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/** Bảy ô của khuôn (bizcity_app_skeleton@1 §2b) và đường dẫn mặc định (đường đầu tiên có thật thắng). */
export const SLOTS = Object.freeze({
  CANON: ['docs/00-CANON.md'],
  ARCHITECTURE: ['docs/architecture/README.md', 'docs/ARCHITECTURE.md'],
  'DOMAIN-MODEL': ['docs/architecture/DOMAIN-MODEL.md'],
  'BUSINESS-SPEC': ['docs/BUSINESS-SPEC.md'],
  'CAPABILITY-MAP': ['docs/CAPABILITY-MAP.md'],
  ACCEPTANCE: ['docs/ACCEPTANCE.md'],
  CONTRIBUTING: ['CONTRIBUTING.md', '.github/CONTRIBUTING.md'],
});
// [2026-12-13 06:32 PM Johnny Chu - Chu Hoàng Anh] MAT-11 — chủ chốt 2026-12-13: dấu đặt tên quốc tế bizcity:skeleton@1; dấu cũ bizcity:khung@1 vẫn đọc.
export const MAP_OPEN = '<!-- bizcity:skeleton@1';
export const MAP_CLOSE = '<!-- /bizcity:skeleton -->';
export const LEGACY_OPEN = '<!-- bizcity:khung@1';
export const LEGACY_CLOSE = '<!-- /bizcity:khung -->';
const hasMap = (md) => md.includes(MAP_OPEN) || md.includes(LEGACY_OPEN);
/** Nơi được đặt bảng ánh xạ: một trong hai tệp này, không nơi nào khác. */
export const MAP_FILES = ['docs/architecture/README.md', 'docs/ARCHITECTURE.md'];

/** Đọc bảng ánh xạ "ô khuôn → tệp thật". Không có bảng ⇒ null. Trả { rows: { SLOT: { paths, na, why } }, errors }. */
export function parseMap(md) {
  const t = md.replace(/\r\n/g, '\n'); const current = t.indexOf(MAP_OPEN); const a = current < 0 ? t.indexOf(LEGACY_OPEN) : current; if (a < 0) return null;
  const b = t.indexOf(current < 0 ? LEGACY_CLOSE : MAP_CLOSE, a); if (b < 0) return { rows: {}, errors: ['bảng ánh xạ khuôn thiếu dấu đóng'] };
  const rows = {}; const errors = [];
  for (const line of t.slice(a, b).split('\n')) {
    if (!line.startsWith('|')) continue;
    const c = line.split('|').slice(1, -1).map((x) => x.trim());
    const slot = c[0]?.replace(/[`*]/g, ''); if (!slot || slot === 'Ô khuôn' || slot === 'Slot' || /^:?-+:?$/.test(slot)) continue;
    if (!SLOTS[slot]) { errors.push(`ô khuôn lạ "${slot}"`); continue; }
    if (rows[slot]) { errors.push(`ô ${slot} khai hai lần`); continue; }
    const na = /\bNOT_APPLICABLE\b/.test(c[1] ?? ''); const paths = [...(c[1] ?? '').matchAll(/`([^`]+)`/g)].map((m) => m[1]);
    const why = (c[2] ?? '').trim();
    if (na && !why) errors.push(`ô ${slot}: NOT_APPLICABLE phải có lý do`);
    if (!na && !paths.length) errors.push(`ô ${slot}: thiếu đường dẫn trong dấu \`…\``);
    const bad = paths.find((p) => p.startsWith('/') || /^[A-Za-z]:/.test(p) || p.split('/').includes('..')); if (bad) { errors.push(`ô ${slot}: đường dẫn phải nằm trong repo (${bad})`); continue; }
    rows[slot] = { paths, na, why };
  }
  return { rows, errors };
}

/** Tình trạng từng ô của một repo: { slot, status: 'ok' | 'mapped' | 'na' | 'missing', paths }. `has(rel)` và `read(rel)` do bên gọi cấp. */
export function slotStatus({ has, read }) {
  const mapFile = MAP_FILES.find((f) => has(f) && hasMap(read(f))); const map = mapFile ? parseMap(read(mapFile)) : null;
  const errors = (map?.errors ?? []).map((msg) => ({ where: mapFile, msg }));
  const slots = Object.entries(SLOTS).map(([slot, defaults]) => {
    const m = map?.rows[slot];
    if (m?.na) return { slot, status: m.why ? 'na' : 'missing', paths: [], why: m.why };
    if (m?.paths.length) {
      const gone = m.paths.filter((p) => !has(p)); for (const p of gone) errors.push({ where: mapFile, msg: `ô ${slot} trỏ tệp không có: ${p}` });
      return { slot, status: gone.length ? 'missing' : defaults.includes(m.paths[0]) ? 'ok' : 'mapped', paths: m.paths };
    }
    const p = defaults.find(has); return p ? { slot, status: 'ok', paths: [p] } : { slot, status: 'missing', paths: [] };
  });
  return { slots, errors, mapFile: mapFile ?? null };
}
export const diskIo = (dir) => ({ has: (f) => existsSync(join(dir, f)), read: (f) => readFileSync(join(dir, f), 'utf8') });

/** SC-STD-6 — phát hiện (warn) về khuôn tài liệu. */
export function khungFindings(io) {
  const { slots, errors } = slotStatus(io);
  return [...errors.map((e) => ({ id: 'SC-STD-6', level: 'warn', where: e.where, msg: e.msg })),
    ...slots.filter((s) => s.status === 'missing' && !errors.some((e) => e.msg.startsWith(`ô ${s.slot}`))).map((s) => ({ id: 'SC-STD-6', level: 'warn', where: SLOTS[s.slot][0], msg: `thiếu ô ${s.slot} của khuôn — tạo từ templates/business-app-starter, hoặc ánh xạ tài liệu đang có trong bảng bizcity:khung@1 (docs/architecture/README.md)` }))];
}

/* ── SC-STD-7: ranh giới kiến trúc quét tĩnh ─────────────────────────────── */
const CODE = /\.(mjs|cjs|js|jsx|ts|tsx|sql)$/;
const SKIP = /(^|\/)(node_modules|dist|build|coverage|vendor|\.opensilk|\.turbo|docs|fixtures|__fixtures__|examples|templates|test|tests|e2e)(\/|$)|\.(test|spec)\.[a-z]+$|\.d\.ts$/;
export const inScope = (p) => CODE.test(p) && !SKIP.test(p);
/** Bỏ chú thích đứng đầu dòng (//, --, khối /* … *\/ mở ở đầu dòng), giữ số dòng. */
export function stripComments(text) {
  let open = false;
  return text.replace(/\r\n/g, '\n').split('\n').map((l) => {
    if (open) { const e = l.indexOf('*/'); if (e < 0) return ''; open = false; return l.slice(e + 2); }
    if (/^\s*(\/\/|--)/.test(l)) return '';
    if (/^\s*\/\*/.test(l)) { const e = l.indexOf('*/'); if (e < 0) { open = true; return ''; } return l.slice(e + 2); }
    return l;
  }).join('\n');
}
export const ARCH_RULES = Object.freeze([
  { key: 'private-import', re: /(?:from|import|require)\s*\(?\s*['"]@bizcity\/[\w-]+\/(?:src|dist|internal)\//, msg: 'import vào ruột gói lõi (src / dist / internal) — chỉ dùng lối `exports` công khai (R-STD-1)' },
  { key: 'core-path-import', re: /(?:from|import|require)\s*\(?\s*['"][^'"]*(?:open-silk|open-core|\.opensilk)\/[^'"]+['"]/, msg: 'import thẳng từ thư mục nguồn lõi — dùng gói đã phát hành (R-STD-1)' },
  { key: 'second-runtime', re: /(?:=|return|await)\s*(?:await\s+)?(?:fastify|Fastify|express|new\s+Hono)\s*\(/, when: (x) => x.usesServer, msg: 'dựng máy chủ HTTP riêng trong app đã dùng @bizcity/server — một runtime UAR duy nhất (R-STD-11)' },
  { key: 'module-bypass', re: /(?:from|import|require)\s*\(?\s*['"](?:@bizcity\/(?:platform|server)(?:\/[^'"]*)?|pg|kysely|fastify)['"]/, only: /^modules\/[^/]+\/(?!web\/)/, msg: 'module đi vòng SDK — module chỉ import @bizcity/module-sdk và hợp đồng (R-STD-4)' },
  { key: 'ledger-write', re: /\b(?:INSERT\s+INTO|UPDATE|DELETE\s+FROM|TRUNCATE(?:\s+TABLE)?)\s+(?:"?\w+"?\.)?"?(?:ledger_\w+|accounting_events)\b/i, when: (x) => x.appId !== 'open-ketoan', msg: 'ghi thẳng bảng sổ kế toán — chỉ Open-Kế toán ghi sổ; app gửi chứng từ (LDT, R-CANON-1)' },
]);
/** Quét các tệp [{ path, text }] ⇒ phát hiện có số dòng. Chỉ bắt cú pháp; trùng nghĩa (viết lại thứ lõi có) vẫn cần người duyệt. */
export function archFindings(files, ctx = {}) {
  const out = [];
  for (const f of files) {
    if (!inScope(f.path)) continue;
    const lines = stripComments(f.text).split('\n');
    for (const r of ARCH_RULES) {
      if ((r.when && !r.when(ctx)) || (r.only && !r.only.test(f.path))) continue;
      lines.forEach((l, i) => { if (r.re.test(l)) out.push({ rule: r.key, path: f.path, line: i + 1, msg: r.msg }); });
    }
  }
  return out;
}
/** Danh sách tệp của repo: git ls-files; không phải repo git ⇒ duyệt thư mục. */
export function listFiles(dir) {
  try { return execFileSync('git', ['-C', dir, 'ls-files', '-z', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'ignore'] }).split('\0').filter(Boolean); } catch { /* không phải repo git */ }
  const out = []; const go = (rel) => { for (const e of readdirSync(join(dir, rel), { withFileTypes: true })) { const p = rel ? `${rel}/${e.name}` : e.name; if (e.isDirectory()) { if (!/^(node_modules|\.git|dist)$/.test(e.name)) go(p); } else out.push(p); } };
  go(''); return out;
}
export function readScope(dir) { return listFiles(dir).filter((p) => inScope(p) && existsSync(join(dir, p))).map((path) => ({ path, text: readFileSync(join(dir, path), 'utf8') })); }
/** SC-STD-7 gom theo luật: một dòng cảnh báo mỗi luật, kèm số chỗ và tối đa ba ví dụ — nợ cũ đọc được, không ngập màn hình. */
export function archSummary(found) {
  const by = new Map(); for (const f of found) by.set(f.rule, [...(by.get(f.rule) ?? []), f]);
  return [...by].map(([rule, fs]) => ({ id: 'SC-STD-7', level: 'warn', where: `${fs[0].path}:${fs[0].line}`, rule, count: fs.length, msg: `[${rule}] ${fs.length} chỗ — ${fs[0].msg}${fs.length > 1 ? `; cùng lỗi: ${fs.slice(1, 3).map((f) => `${f.path}:${f.line}`).join(', ')}${fs.length > 3 ? '…' : ''}` : ''}` }));
}

/** Tự kiểm: ca đúng ⇒ 0 phát hiện; mỗi ca âm ⇒ đúng luật của nó. Trả danh sách lỗi. */
export function selfTest() {
  const bad = []; const io = (m) => ({ has: (f) => f in m, read: (f) => m[f] });
  const full = Object.fromEntries(Object.values(SLOTS).map((d) => [d[0], 'x']));
  const map = (rows) => `# kt\n${MAP_OPEN} — ánh xạ -->\n| Ô khuôn | Tệp thật | Ghi chú |\n|---|---|---|\n${rows}\n${MAP_CLOSE}\n`;
  const K = [
    ['đủ bảy ô mặc định', full, null],
    ['ánh xạ sang tệp đang có', { ...full, 'docs/architecture/DOMAIN-MODEL.md': undefined, 'docs/architecture/README.md': map('| DOMAIN-MODEL | `docs/a/20-SPINE.md` | |'), 'docs/a/20-SPINE.md': 'x' }, null],
    ['NOT_APPLICABLE có lý do', { ...full, 'docs/BUSINESS-SPEC.md': undefined, 'docs/architecture/README.md': map('| BUSINESS-SPEC | NOT_APPLICABLE | repo hạ tầng |') }, null],
    ['thiếu CANON', { ...full, 'docs/00-CANON.md': undefined }, /thiếu ô CANON/],
    ['ánh xạ trỏ tệp không có', { ...full, 'docs/architecture/README.md': map('| CANON | `docs/khong-co.md` | |') }, /trỏ tệp không có/],
    ['NOT_APPLICABLE không lý do', { ...full, 'docs/architecture/README.md': map('| ACCEPTANCE | NOT_APPLICABLE | |') }, /phải có lý do/],
    ['đường dẫn ra ngoài repo', { ...full, 'docs/architecture/README.md': map('| CANON | `../khac/CANON.md` | |') }, /nằm trong repo/],
    ['ô lạ', { ...full, 'docs/architecture/README.md': map('| CANNON | `docs/00-CANON.md` | |') }, /ô khuôn lạ/],
    ['thiếu dấu đóng', { ...full, 'docs/architecture/README.md': `${MAP_OPEN} -->\n| CANON | \`docs/00-CANON.md\` | |\n` }, /thiếu dấu đóng/],
  ];
  for (const [name, m, re] of K) {
    const clean = Object.fromEntries(Object.entries(m).filter(([, v]) => v !== undefined)); const f = khungFindings(io(clean));
    if (re === null ? f.length : !f.some((x) => re.test(x.msg))) bad.push(`khung "${name}": ${f.map((x) => x.msg).join(' | ') || 'không báo gì'}`);
    if (f.some((x) => x.level !== 'warn')) bad.push(`khung "${name}": phải là warn (advisory, Q-BAS-5)`);
  }
  const A = [
    ['mã sạch', 'modules/kho/module.mjs', "import { defineModule } from '@bizcity/module-sdk';\n// import x from '@bizcity/platform/src/a'\nconst s = 'UPDATE phieu SET a = 1';", []],
    ['lối exports công khai của platform ở app', 'apps/api/src/a.ts', "import { db } from '@bizcity/platform/db/client';", []],
    ['import ruột lõi', 'apps/api/src/a.ts', "import { x } from '@bizcity/platform/dist/core/a.js';", ['private-import']],
    ['import thư mục nguồn lõi', 'apps/api/src/a.ts', "import { x } from '../../../open-silk/packages/platform/src/a.js';", ['core-path-import']],
    ['runtime thứ hai', 'apps/api/src/a.ts', 'const app = Fastify({ logger: true });', ['second-runtime']],
    ['module gọi CSDL thẳng', 'modules/kho/api/a.ts', "import pg from 'pg';", ['module-bypass']],
    ['màn web của module được miễn', 'modules/kho/web/a.tsx', "import { x } from '@bizcity/platform/a';", []],
    ['ghi sổ thẳng', 'modules/kho/a.ts', 'await sql`INSERT INTO ledger_entries (a) VALUES (1)`;', ['ledger-write']],
    ['ghi sổ thẳng trong SQL có schema', 'db/migrations/0200_x.sql', 'DELETE FROM public.accounting_events WHERE id = 1;', ['ledger-write']],
    ['đọc sổ không phải ghi', 'modules/kho/a.ts', 'await sql`SELECT * FROM ledger_entries`;', []],
    ['tệp test không quét', 'test/a.test.mjs', 'const app = Fastify();', []],
  ];
  for (const [name, path, text, want] of A) { const got = archFindings([{ path, text }], { usesServer: true, appId: 'open-demo' }).map((f) => f.rule); if (got.join() !== want.join()) bad.push(`ARCH "${name}": cần [${want}], được [${got}]`); }
  if (archFindings([{ path: 'apps/a.ts', text: 'x = Fastify()' }], { usesServer: false }).length) bad.push('ARCH: app chưa dùng @bizcity/server không bị luật second-runtime');
  if (archFindings([{ path: 'packages/kernel/a.ts', text: 'INSERT INTO ledger_entries' }], { appId: 'open-ketoan' }).length) bad.push('ARCH: chủ sổ (open-ketoan) không bị luật ledger-write');
  if (archFindings([{ path: 'apps/a.ts', text: 'a\n\nx = Fastify()' }], { usesServer: true })[0]?.line !== 3) bad.push('ARCH: số dòng sai');
  return { bad, counts: `${K.length} ca khuôn · ${A.length + 3} ca ranh giới` };
}
