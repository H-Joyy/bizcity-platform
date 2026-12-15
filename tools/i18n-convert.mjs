#!/usr/bin/env node
// Copyright (c) 2026 Johnny Chu (Chu Hoàng Anh) / BizCity. GPL-2.0-or-later. See LICENSE.
// @bizcity-layer platform
// [2026-12-15 01:45 PM Johnny Chu - Chu Hoàng Anh] I18N-08 — công cụ chuyển chữ viết thẳng trong JSX ra danh mục (BIZCITY-I18N-v1.md §9; open-ketoan PHASE-047/120 §6, S047-24).
// Máy chỉ đổi chỗ AN TOÀN; chỗ còn lại liệt kê theo lớp để người làm. Một chỗ là AN TOÀN khi đủ ba điều:
//   1. chuỗi nguyên vẹn — phần tử chỉ có một mẩu chữ (nút, <th>, nhãn), hoặc thuộc tính title / label / placeholder… là một chuỗi;
//   2. khoá có đúng một nghĩa — cụm từ ứng với MỘT khoá trong --phrases, hoặc người đã chốt khoá trong --map;
//   3. chữ `vi` của khoá GIỐNG HỆT chữ gốc ⇒ màn tiếng Việt không đổi một chữ.
//
//   node tools/i18n-convert.mjs --self-test [--ts <dir>]
//   node tools/i18n-convert.mjs plan  --repo <dir> --path <thư mục> [--path …] --phrases <cum-tu.json> [--map <tệp>] [--shell <module>] [--out r.json] [--list <lớp>]
//   node tools/i18n-convert.mjs apply --repo <dir> --path <thư mục> [--path …] --phrases <cum-tu.json> [--map <tệp>] [--shell <module>] [--use-t-from <module>]
// --phrases: { "cum": { "<cụm chữ thường>": ["ns:khoá", …] } } — mảng một khoá = một nghĩa. --map: { "<chữ gốc đúng từng ký tự>": "ns:khoá" } — người chốt.
// --shell: module JS xuất SHELL_CATALOGS của lõi (mặc định <repo>/node_modules/@bizcity/web-shell/dist/i18n-core.js); khoá vùng `shell` gọi không tiền tố.
// --use-t-from: nơi nhập useT khi tệp chưa có (mặc định @bizcity/web-shell/i18n; module dùng mặt tiền của app thì truyền mặt tiền đó).
// Thoát: 0 xong · 1 KHÔNG ĐẠT · 2 dùng sai.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './lib/json-schema.mjs';
import { expandPaths, globToRe } from './code-quality-check.mjs';
import { loadTs, walk } from './i18n-check.mjs';
import { ATTRS, scanSource } from './lib/i18n-scan.mjs';

const FIX = join(ROOT, 'tools/fixtures/i18n-convert');
const argv = process.argv.slice(2);
const arg = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; };
const args = (k) => argv.flatMap((a, i) => (a === k && argv[i + 1] ? [argv[i + 1]] : []));
const posix = (p) => p.replace(/\\/g, '/');
const json = (p) => JSON.parse(readFileSync(p, 'utf8'));
const WORD = /\p{L}{2,}/u;

export const LOP = {
  may: 'máy đổi được',
  'nhieu-nghia': 'cụm có nhiều nghĩa — đọc ngữ cảnh rồi chốt khoá trong --map',
  'chua-co-khoa': 'chưa có khoá — khai ở danh mục (phân hệ hoặc chung) rồi chốt trong --map',
  'lech-chu': 'có khoá nhưng chữ vi khác chữ gốc (hoa / thường, dấu câu, khoá không có trong danh mục đã nạp) — đổi thì màn đổi chữ',
  'manh-cau': 'mảnh câu đứng cạnh biểu thức — viết lại thành một câu có tham số',
  'ngoai-component': 'không nằm trong component / hook gọi được useT',
  'trung-ten-t': 'chỗ này nằm trong vùng mà tên `t` đã dùng cho việc khác',
  'khong-chen-duoc': 'component viết dạng biểu thức (=> <…/>) — thêm useT bằng tay',
};

/** Giống công cụ phân tích cụm từ của open-ketoan (PHASE-047/cong-cu/phan-tich-chu.mjs). */
export const norm = (s) => s.toLowerCase().replace(/[\s:…*.]+$/, '').trim();
/** Chữ JSX hiển thị ra sao: một dòng giữ nguyên; nhiều dòng thì bỏ trắng đầu / cuối mỗi dòng, nối bằng một dấu cách. */
const shown = (s) => (s.includes('\n') ? s.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).join(' ') : s.trim());

/** Danh mục `vi` đã nạp: khoá gọi được (`ns:khoá`, vùng shell không tiền tố) ⇒ chữ. */
export async function loadVi(ts, repo, policy, shellPath) {
  const vi = new Map();
  for (const c of policy?.catalog_consts ?? []) {
    const r = scanSource(ts, c.path, readFileSync(join(repo, c.path), 'utf8'), { catalog: true, catalogConst: c });
    for (const [k, v] of Object.entries(r.catalogs[c.ns]?.vi ?? {})) vi.set(`${c.ns}:${k}`, v.text);
  }
  for (const p of policy?.catalogs ?? []) {
    if (p.includes('*') || !existsSync(join(repo, p))) continue;
    const r = scanSource(ts, p, readFileSync(join(repo, p), 'utf8'), { catalog: true });
    for (const [ns, byLoc] of Object.entries(r.catalogs)) for (const [k, v] of Object.entries(byLoc.vi ?? {})) vi.set(`${ns}:${k}`, v.text);
  }
  let shell = false;
  if (shellPath && existsSync(shellPath)) {
    const m = await import(pathToFileURL(shellPath).href);
    for (const [ns, msgs] of Object.entries(m.SHELL_CATALOGS?.vi ?? {})) for (const [k, v] of Object.entries(msgs ?? {})) { vi.set(ns === 'shell' ? k : `${ns}:${k}`, v); shell = true; }
  }
  return { vi, shell };
}

/**
 * Chuyển một tệp. Trả { text: nội dung sau khi đổi (= cũ nếu không có chỗ máy đổi), items: [{ line, chu, lop, khoa?, goiY? }] }.
 * ctx = { vi: Map, phrases: { cụm: [khoá] }, map: { chữ: khoá }, from: nơi nhập useT }.
 */
export function convertSource(ts, path, text, ctx) {
  const src = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const items = []; const edits = []; const hooks = new Map();
  const line = (n) => src.getLineAndCharacterOfPosition(n.getStart(src)).line + 1;
  const byText = new Map(); for (const [k, v] of ctx.vi) byText.set(v, [...(byText.get(v) ?? []), k]);

  // Tên `t` đã có chủ khác (không phải `const { t } = useT()`): chỗ nằm trong vùng hiệu lực của nó mà đổi thành t('…') sẽ gọi nhầm hàm ⇒ để người làm.
  // Vùng hiệu lực: tham số ⇒ hàm đó; khai biến ⇒ khối / hàm / tệp gần nhất; nhập ⇒ cả tệp.
  const fromUseT = (d) => d.initializer && ts.isCallExpression(d.initializer) && ts.isIdentifier(d.initializer.expression) && d.initializer.expression.text === 'useT';
  const tScopes = [];
  const scopeOf = (p) => { for (let q = p.parent; q; q = q.parent) if (ts.isBlock(q) || ts.isSourceFile(q) || ts.isFunctionLike(q) || ts.isForStatement(q) || ts.isForOfStatement(q) || ts.isForInStatement(q) || ts.isCatchClause(q)) return q; return src; };
  const scanT = (n) => {
    if (ts.isIdentifier(n) && n.text === 't') {
      const p = n.parent;
      if (ts.isParameter(p) && p.name === n) tScopes.push(p.parent);
      else if ((ts.isImportSpecifier(p) || ts.isImportClause(p) || ts.isNamespaceImport(p)) && p.name === n) tScopes.push(src);
      else if ((ts.isVariableDeclaration(p) || ts.isFunctionDeclaration(p) || ts.isClassDeclaration(p)) && p.name === n) tScopes.push(scopeOf(p));
      else if (ts.isBindingElement(p) && p.name === n) {
        let d = p; while (d && !ts.isVariableDeclaration(d) && !ts.isParameter(d)) d = d.parent;
        if (d && ts.isParameter(d)) tScopes.push(d.parent);
        else if (d && !(fromUseT(d) && !p.propertyName)) tScopes.push(scopeOf(d));
      }
    }
    ts.forEachChild(n, scanT);
  };
  scanT(src);
  const tTakenAt = (n) => tScopes.some((sc) => sc.pos <= n.pos && n.end <= sc.end);

  // Chỉ chèn hook vào component thật: dùng làm thẻ <Tên> trong tệp hoặc được xuất, và không bị gọi như hàm thường (render prop gọi theo số dòng ⇒ thứ tự hook đổi).
  const called = new Set(); const tags = new Set();
  const findUse = (n) => {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression)) called.add(n.expression.text);
    if ((ts.isJsxOpeningElement(n) || ts.isJsxSelfClosingElement(n)) && ts.isIdentifier(n.tagName)) tags.add(n.tagName.text);
    if (ts.isExportAssignment(n) && ts.isIdentifier(n.expression)) tags.add(n.expression.text);
    if (ts.isExportSpecifier(n)) tags.add((n.propertyName ?? n.name).text);
    ts.forEachChild(n, findUse);
  };
  findUse(src);
  const exported = (f) => {
    for (let p = f; p && (p === f || ts.isVariableDeclaration(p) || ts.isVariableDeclarationList(p) || ts.isVariableStatement(p) || ts.isCallExpression(p)); p = p.parent) {
      if (ts.canHaveModifiers(p) && ts.getModifiers(p)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) return true;
    }
    return false;
  };
  const WRAP = /^(memo|forwardRef|React\.memo|React\.forwardRef)$/;
  const fnName = (f) => {
    if ((ts.isFunctionDeclaration(f) || ts.isFunctionExpression(f)) && f.name) return f.name.text;
    let p = f.parent;
    while (p && ts.isCallExpression(p) && WRAP.test(p.expression.getText(src))) p = p.parent;
    return p && ts.isVariableDeclaration(p) && ts.isIdentifier(p.name) ? p.name.text : undefined;
  };
  const ownerOf = (n) => {
    for (let p = n.parent; p; p = p.parent) {
      if (ts.isClassLike(p)) return { lop: 'ngoai-component' };
      if (!ts.isFunctionLike(p)) continue;
      const name = fnName(p);
      if (!name) continue;
      if (/^use[A-Z]/.test(name) || (/^[A-Z]/.test(name) && !called.has(name) && (tags.has(name) || exported(p)))) return ts.isBlock(p.body) ? { fn: p } : { lop: 'khong-chen-duoc' };
      if (/^[A-Z]/.test(name)) return { lop: 'ngoai-component' }; // gọi như hàm thường / không rõ ai vẽ: chèn hook vào có thể sai luật hook
    }
    return { lop: 'ngoai-component' };
  };
  const hasUseT = (fn) => fn.body.statements.some((s) => ts.isVariableStatement(s) && s.declarationList.declarations.some((d) => fromUseT(d) && ts.isObjectBindingPattern(d.name) && d.name.elements.some((e) => !e.propertyName && e.name.getText(src) === 't')));

  const resolveKey = (chu) => {
    if (ctx.map?.[chu]) return { khoa: ctx.map[chu] };
    const ks = ctx.phrases?.[norm(chu)];
    if (ks?.length > 1) return { lop: 'nhieu-nghia', goiY: ks };
    if (ks?.length === 1) return { khoa: ks[0] };
    return { lop: 'chua-co-khoa', goiY: byText.get(chu) };
  };
  const take = (n, chu, mk) => {
    const it = { line: line(n), chu };
    const r = resolveKey(chu);
    if (!r.khoa) { items.push({ ...it, lop: r.lop, ...(r.goiY ? { goiY: r.goiY } : {}) }); return; }
    if (ctx.vi.get(r.khoa) !== chu) { items.push({ ...it, lop: 'lech-chu', khoa: r.khoa, ...(ctx.vi.has(r.khoa) ? { goiY: [ctx.vi.get(r.khoa)] } : {}) }); return; }
    if (tTakenAt(n)) { items.push({ ...it, lop: 'trung-ten-t', khoa: r.khoa }); return; }
    const o = ownerOf(n);
    if (!o.fn) { items.push({ ...it, lop: o.lop, khoa: r.khoa }); return; }
    if (!hasUseT(o.fn)) hooks.set(o.fn, true);
    edits.push(mk(`t('${r.khoa}')`));
    items.push({ ...it, lop: 'may', khoa: r.khoa });
  };
  const alone = (n) => { // n là con DUY NHẤT có nội dung của phần tử
    const kids = n.parent && (ts.isJsxElement(n.parent) || ts.isJsxFragment(n.parent)) ? n.parent.children : [];
    return kids.filter((k) => !(k.kind === ts.SyntaxKind.JsxText && !k.text.trim())).length === 1;
  };
  const visit = (n) => {
    if (n.kind === ts.SyntaxKind.JsxText) {
      const raw = n.text; const chu = shown(raw);
      if (!WORD.test(chu)) return;
      if (!alone(n) || /[&{}]/.test(raw)) { items.push({ line: line(n), chu, lop: 'manh-cau' }); return; }
      const a = n.pos + raw.length - raw.trimStart().length; const b = n.end - (raw.length - raw.trimEnd().length);
      take(n, chu, (call) => ({ start: a, end: b, text: `{${call}}` }));
      return;
    }
    if (ts.isJsxAttribute(n) && n.initializer && ATTRS.has(n.name.getText(src))) {
      const init = n.initializer;
      const lit = ts.isStringLiteral(init) ? init : ts.isJsxExpression(init) && init.expression && ts.isStringLiteralLike(init.expression) ? init.expression : undefined;
      if (lit && WORD.test(lit.text)) {
        if (/&/.test(lit.text)) items.push({ line: line(n), chu: lit.text, lop: 'lech-chu' });
        else take(n, lit.text, (call) => (lit === init ? { start: init.getStart(src), end: init.end, text: `{${call}}` } : { start: lit.getStart(src), end: lit.end, text: call }));
      }
      return;
    }
    if (ts.isJsxExpression(n) && n.expression && ts.isStringLiteralLike(n.expression) && n.parent && (ts.isJsxElement(n.parent) || ts.isJsxFragment(n.parent))) {
      const lit = n.expression; if (!WORD.test(lit.text)) return;
      if (!alone(n)) { items.push({ line: line(n), chu: lit.text, lop: 'manh-cau' }); return; }
      take(n, lit.text, (call) => ({ start: lit.getStart(src), end: lit.end, text: call }));
      return;
    }
    ts.forEachChild(n, visit);
  };
  visit(src);
  if (!edits.length) return { text, items };
  const eol = text.includes('\r\n') ? '\r\n' : '\n'; // giữ kiểu xuống dòng của tệp

  for (const fn of hooks.keys()) {
    const open = fn.body.getStart(src) + 1; const first = fn.body.statements[0];
    const lineStart = (pos) => text.lastIndexOf('\n', pos - 1) + 1;
    const indent = first ? text.slice(lineStart(first.getStart(src)), first.getStart(src)) : `${/^\s*/.exec(text.slice(lineStart(fn.getStart(src))))[0]}  `;
    edits.push({ start: open, end: open, text: `${eol}${/^\s*$/.test(indent) ? indent : '  '}const { t } = useT();` });
  }
  const imps = src.statements.filter(ts.isImportDeclaration);
  const hasImport = imps.some((d) => d.importClause?.namedBindings && ts.isNamedImports(d.importClause.namedBindings) && d.importClause.namedBindings.elements.some((e) => e.name.text === 'useT'));
  if (!hasImport) {
    const same = imps.find((d) => d.moduleSpecifier.text === ctx.from && !d.importClause?.isTypeOnly && d.importClause?.namedBindings && ts.isNamedImports(d.importClause.namedBindings) && d.importClause.namedBindings.elements.length);
    if (same) edits.push({ start: same.importClause.namedBindings.elements[0].getStart(src), end: same.importClause.namedBindings.elements[0].getStart(src), text: 'useT, ' });
    else { const at = imps.length ? imps[imps.length - 1].end : 0; edits.push({ start: at, end: at, text: imps.length ? `${eol}import { useT } from '${ctx.from}';` : `import { useT } from '${ctx.from}';${eol}` }); }
  }
  let out = text;
  for (const e of edits.sort((x, y) => y.start - x.start || y.end - x.end)) out = out.slice(0, e.start) + e.text + out.slice(e.end);
  return { text: out, items };
}

const count = (items) => items.reduce((m, i) => ({ ...m, [i.lop]: (m[i.lop] ?? 0) + 1 }), {});
function printSummary(perFile) {
  const all = Object.values(perFile).flat(); const c = count(all);
  console.log(`Chữ viết thẳng trong JSX: ${all.length} chỗ ở ${Object.keys(perFile).length} tệp`);
  for (const k of Object.keys(LOP)) if (c[k]) console.log(`  ${String(c[k]).padStart(6)}  ${k.padEnd(16)} ${LOP[k]}`);
  return c;
}

// ── tự kiểm ──────────────────────────────────────────────────────────────────────────────────
async function selfTest() {
  const ts = loadTs(ROOT, arg('--ts'));
  if (!ts) { console.log('SC-I18N-4 công cụ chuyển chữ trên fixture — SKIP (không có TypeScript: thêm --ts <repo có node_modules/typescript>); SKIP không phải ĐẠT'); return 0; }
  const miss = [];
  const policy = json(join(FIX, 'bizcity.i18n.json'));
  const { vi } = await loadVi(ts, FIX, policy, join(FIX, 'shell.mjs'));
  const ctx = { vi, phrases: json(join(FIX, 'cum-tu.json')).cum, map: json(join(FIX, 'map.json')), from: '@bizcity/web-shell/i18n' };
  const want = json(join(FIX, 'expect.json'));
  for (const f of want.files) {
    const lf = (x) => x.replace(/\r\n/g, '\n'); // checkout trên Windows có thể đổi xuống dòng
    const before = lf(readFileSync(join(FIX, 'src', f), 'utf8'));
    const r = convertSource(ts, f, before, ctx);
    const after = lf(readFileSync(join(FIX, 'expect', f), 'utf8'));
    if (r.text !== after) miss.push(`${f}: kết quả khác expect/${f}`);
    const got = r.items.map((i) => `${i.lop} ${f}:${i.line} ${i.chu}${i.khoa ? ` → ${i.khoa}` : ''}`);
    for (const x of want.items[f].filter((y) => !got.includes(y))) miss.push(`thiếu: ${x}`);
    for (const x of got.filter((y) => !want.items[f].includes(y))) miss.push(`thừa: ${x}`);
    const parsed = ts.createSourceFile(f, r.text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    if (parsed.parseDiagnostics?.length) miss.push(`${f}: kết quả không còn là TSX hợp lệ`);
    const again = convertSource(ts, f, r.text, ctx);
    if (again.text !== r.text) miss.push(`${f}: chạy lần hai vẫn đổi (không bất biến)`);
    // Đột biến: chữ vi của khoá khác chữ gốc một ký tự ⇒ máy KHÔNG được đổi
    const bad = new Map(vi); for (const [k, v] of bad) bad.set(k, `${v}.`);
    if (convertSource(ts, f, before, { ...ctx, vi: bad }).items.some((i) => i.lop === 'may')) miss.push(`${f}: đột biến chữ vi vẫn được đổi`);
  }
  for (const m of miss) console.log(`  ✗ ${m}`);
  console.log(`SC-I18N-4 công cụ chuyển chữ trên fixture (TypeScript ${ts.version}) — ${miss.length ? 'KHÔNG ĐẠT' : 'ĐẠT'}`);
  return miss.length ? 1 : 0;
}

// ── dòng lệnh ────────────────────────────────────────────────────────────────────────────────
async function main() {
  if (argv.includes('--self-test')) return selfTest();
  const cmd = argv[0];
  if (!['plan', 'apply'].includes(cmd) || !arg('--repo') || !args('--path').length || !arg('--phrases')) {
    console.error('Dùng: node tools/i18n-convert.mjs --self-test | plan|apply --repo <dir> --path <thư mục> [--path …] --phrases <tệp> [--map <tệp>] [--shell <module>] [--use-t-from <module>] [--out <tệp>] [--list <lớp>]'); return 2;
  }
  const repo = resolve(arg('--repo'));
  const ts = loadTs(repo, arg('--ts'));
  if (!ts) { console.error('CHƯA CHẠY: không tìm thấy TypeScript — cài phụ thuộc của repo hoặc thêm --ts <thư mục>'); return 1; }
  const pf = join(repo, 'bizcity.i18n.json'); const policy = existsSync(pf) ? json(pf) : {};
  const shellPath = resolve(repo, arg('--shell') ?? 'node_modules/@bizcity/web-shell/dist/i18n-core.js');
  const { vi, shell } = await loadVi(ts, repo, policy, shellPath);
  if (!shell) console.log(`⚠ không nạp được chữ khung của lõi (${posix(relative(process.cwd(), shellPath))}) — khoá vùng shell sẽ xếp lớp lech-chu`);
  const ph = json(resolve(arg('--phrases'))); const mapFile = arg('--map');
  const ctx = { vi, phrases: ph.cum ?? ph, map: mapFile ? json(resolve(mapFile)) : {}, from: arg('--use-t-from') ?? '@bizcity/web-shell/i18n' };
  const ex = (policy.exclude ?? []).map((g) => new RegExp(globToRe(g)));
  const files = walk(repo, expandPaths(repo, args('--path'))).filter((f) => /\.(tsx|jsx)$/.test(f) && !ex.some((r) => r.test(f)));
  const perFile = {}; const changed = []; const broken = []; let scanned = 0;
  for (const f of files) {
    const before = readFileSync(join(repo, f), 'utf8');
    const r = convertSource(ts, f, before, ctx);
    if (r.items.length) perFile[f] = r.items;
    scanned += scanSource(ts, f, before).raw.filter((x) => x.rule === 'I18N-TEXT-JSX').length;
    if (r.text === before) continue;
    const parsed = ts.createSourceFile(f, r.text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    if (parsed.parseDiagnostics?.length) { broken.push(f); continue; }
    changed.push(f);
    if (cmd === 'apply') writeFileSync(join(repo, f), r.text);
  }
  const c = printSummary(perFile);
  const seen = Object.values(perFile).flat().length;
  if (scanned > seen) console.log(`  ${String(scanned - seen).padStart(6)}  ${'dang-khac'.padEnd(16)} bộ quét đếm ${scanned} chỗ JSX; công cụ chỉ xét chữ trơn, thuộc tính nhãn — còn lại (chữ trong biểu thức điều kiện, thuộc tính khác) người làm`);
  console.log(`${cmd === 'apply' ? 'Đã đổi' : 'Sẽ đổi'}: ${c.may ?? 0} chỗ ở ${changed.length} tệp; khoá dùng: ${new Set(Object.values(perFile).flat().filter((i) => i.lop === 'may').map((i) => i.khoa)).size}`);
  const list = arg('--list');
  if (list) for (const [f, its] of Object.entries(perFile)) for (const i of its.filter((x) => x.lop === list)) console.log(`  ${f}:${i.line}  ${i.chu}${i.khoa ? ` → ${i.khoa}` : ''}${i.goiY ? `  (gợi ý: ${i.goiY.join(', ')})` : ''}`);
  if (arg('--out')) writeFileSync(arg('--out'), `${JSON.stringify({ lop: LOP, dem: c, tep: perFile }, null, 1)}\n`);
  for (const f of broken) console.log(`  ✗ ${f}: đổi xong không còn là TSX hợp lệ — bỏ qua tệp này, báo lỗi công cụ`);
  return broken.length ? 1 : 0;
}

if (process.argv[1] && posix(process.argv[1]).endsWith('tools/i18n-convert.mjs')) process.exitCode = await main();
