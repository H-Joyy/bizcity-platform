// Copyright (c) 2026 Johnny Chu (Chu Hoàng Anh) / BizCity. GPL-2.0-or-later. See LICENSE.
// @bizcity-layer platform
// [2026-12-14 08:21 PM Johnny Chu - Chu Hoàng Anh] I18N-02 — bộ quét i18n theo cây cú pháp (BIZCITY-I18N-v1.md §9). Chỉ ĐO; luật so nợ ở tools/i18n-check.mjs.
// TypeScript do repo được quét cung cấp (R-PLAT-5: platform không thêm phụ thuộc); bộ quét nhận `ts` qua tham số.

/** Chữ có dấu tiếng Việt — dấu hiệu chắc chắn là chữ cho người đọc. */
export const VI = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴĐ]/;
const WORD = /\p{L}{2,}/u;
// [2026-12-15 01:45 PM Johnny Chu - Chu Hoàng Anh] I18N-08 — xuất ATTRS cho i18n-convert dùng chung một danh sách
export const ATTRS = new Set(['title', 'placeholder', 'label', 'alt', 'aria-label', 'aria-description', 'ariaLabel', 'hint', 'description', 'subtitle', 'emptyText', 'confirmText', 'cancelText', 'okText', 'message']);
const META = new Set(['label', 'labels', 'title', 'subtitle', 'description', 'hint', 'placeholder', 'header', 'valueLabels', 'name', 'ten', 'nhan', 'tieuDe', 'moTa', 'goiY']);
const FOREIGN = /^(i18next|react-i18next|react-intl|@formatjs\/|vue-i18n|@lingui\/|next-intl|typesafe-i18n|node-polyglot|rosetta)/;
const ENGINE = new Set(['defineMessages', 'makeT', 'shellT', 'useT', 'useTranslation', 'resolveLocale', 'I18nProvider', 'createI18n', 'createTranslator', 'translate', 'loadShellCatalog']);
const FORMAT = new Set(['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString']);
export const RULES = {
  'I18N-TEXT-JSX': 'chữ viết thẳng trong JSX',
  'I18N-TEXT-META': 'nhãn viết thẳng trong khai báo (label, title, valueLabels…)',
  'I18N-TEXT-CODE': 'chuỗi tiếng Việt viết thẳng trong mã (thông báo, lỗi)',
  'I18N-LOGIC': 'điều kiện so với câu đang hiển thị — dịch chữ là đổi hành vi; so bằng mã',
  'I18N-FORMAT': 'định dạng số / ngày gọi thẳng, không qua formatter chung',
  'I18N-ENGINE': 'bộ dịch riêng (thư viện ngoài, hoặc tự khai t / useT / I18nProvider…)',
  'I18N-MISSING': 'khoá chưa có bản dịch',
  'I18N-PARAM': 'tham số {x} của bản dịch lệch bản gốc',
  'I18N-UNKNOWN': 'gọi t() với khoá không có trong danh mục của repo',
};
export const paramsOf = (s) => [...new Set([...s.matchAll(/\{([A-Za-z_][A-Za-z0-9_]*)\}/g)].map((m) => m[1]))].sort();

/**
 * Quét một tệp. Trả { raw: phát hiện, uses: số lần gọi t(), providers, catalogs: { ns: { locale: { key: text } } }, keys: khoá đã gọi }.
 * `opts.engine` = true ở repo sở hữu engine (open-silk) ⇒ không báo I18N-ENGINE. `opts.catalog` = tệp là danh mục chữ ⇒ không báo chữ.
 */
export function scanSource(ts, path, text, opts = {}) {
  const src = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true, /x$/.test(path) ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const K = ts.SyntaxKind; const lines = text.split(/\r?\n/);
  const out = { raw: [], uses: 0, providers: 0, catalogs: {}, keys: [], exempt: [], fatal: src.parseDiagnostics?.length ?? 0 };
  // Chỉ tính t() khi tệp thật sự cầm hàm dịch của khung — repo nào cũng có hàm cục bộ tên `t` làm việc khác.
  const translator = /\b(useT|ShellT|makeT|shellT)\b/.test(text) || /import\s*(type\s*)?\{[^}]*\bt\b[^}]*\}\s*from/.test(text);
  const at = (n) => src.getLineAndCharacterOfPosition(n.getStart(src)).line;
  const exempt = (l) => [lines[l], lines[l - 1]].map((s) => /i18n:\s*miễn\s*—\s*(\S.*?)\s*(\*\/.*)?$/.exec(s ?? '')?.[1]).find(Boolean);
  const add = (rule, n, anchor) => {
    const line = at(n); const why = exempt(line);
    if (why) { out.exempt.push({ rule, path, line: line + 1, why }); return; }
    out.raw.push({ rule, path, line: line + 1, anchor: anchor.replace(/\s+/g, ' ').trim() });
  };
  const nameOf = (n) => (n && (ts.isIdentifier(n) || ts.isStringLiteralLike(n)) ? n.text : n && ts.isPropertyAccessExpression(n) ? n.name.text : undefined);
  const lit = (n) => (ts.isStringLiteralLike(n) ? n.text : ts.isTemplateExpression(n) ? n.head.text + n.templateSpans.map((s) => `{}${s.literal.text}`).join('') : undefined);
  const catalogOf = (call) => {
    const ns = call.arguments[0] && ts.isStringLiteralLike(call.arguments[0]) ? call.arguments[0].text : undefined; const obj = call.arguments[1];
    if (!ns || !obj || !ts.isObjectLiteralExpression(obj)) return;
    readCatalog(ns, obj);
  };
  const unwrap = (n) => { let x = n; while (x && (ts.isAsExpression(x) || ts.isSatisfiesExpression?.(x) || ts.isParenthesizedExpression(x))) x = x.expression; return x; };
  const readCatalog = (ns, obj) => {
    for (const p of obj.properties) {
      const loc = ts.isPropertyAssignment(p) ? nameOf(p.name) : undefined; const body = loc && unwrap(p.initializer);
      if (!body || !ts.isObjectLiteralExpression(body)) continue;
      const t = ((out.catalogs[ns] ??= {})[loc] ??= {});
      for (const q of body.properties) if (ts.isPropertyAssignment(q)) { const v = lit(unwrap(q.initializer)); const k = nameOf(q.name); if (k && v !== undefined) t[k] = { text: v, line: at(q) + 1, path }; }
    }
  };
  // 'en-CA' / 'sv-SE' là mẹo lấy ngày YYYY-MM-DD cho máy, không phải hiển thị
  const machine = (n) => n.arguments?.some((x) => ts.isStringLiteralLike(x) && /^(en-CA|sv-SE)$/.test(x.text)) ?? false;
  const metaProp = (n) => { // n nằm trong { label: '…' } hay { labels: { a: '…' } }
    let p = n.parent; for (let i = 0; p && i < 4; i++, p = p.parent) { if (ts.isPropertyAssignment(p)) { if (META.has(nameOf(p.name))) return true; } else if (!ts.isObjectLiteralExpression(p) && !ts.isConditionalExpression(p) && !ts.isParenthesizedExpression(p) && !ts.isBinaryExpression(p)) return false; }
    return false;
  };
  const visit = (n) => {
    if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) {
      const m = n.moduleSpecifier?.text ?? ''; if (FOREIGN.test(m)) add('I18N-ENGINE', n, `import ${m}`);
      return;
    }
    if (ts.isTypeNode(n) && !ts.isExpressionWithTypeArguments(n)) return;
    if (n.kind === K.JsxOpeningElement || n.kind === K.JsxSelfClosingElement) if (nameOf(n.tagName) === 'I18nProvider') out.providers++;
    if (!opts.engine && n.name && ts.isIdentifier(n.name) && (ts.isFunctionDeclaration(n) || ts.isVariableDeclaration(n) && n.parent.parent.parent === src)) {
      const dict = n.name.text === 't' && ts.isVariableDeclaration(n) && n.initializer && ts.isObjectLiteralExpression(unwrap(n.initializer));
      if (ENGINE.has(n.name.text) || dict) add('I18N-ENGINE', n, `khai ${n.name.text}`);
    }
    if (ts.isCallExpression(n)) {
      const f = nameOf(n.expression); const a0 = n.arguments[0];
      if (f === 'defineMessages') { catalogOf(n); return; }
      if (translator && (f === 't' || f === 'shellT')) {
        const arg = [a0, n.arguments[1]].find((x) => x && (ts.isStringLiteralLike(x) ? /^[\w.-]+(:[\w.-]+)?$/.test(x.text) : ts.isTemplateExpression(x)));
        if (arg || a0) out.uses++;
        if (arg && ts.isStringLiteralLike(arg)) out.keys.push({ key: arg.text, path, line: at(n) + 1 });
      }
      if (FORMAT.has(f) && !opts.formatter && !machine(n)) add('I18N-FORMAT', n, n.getText(src).slice(0, 120));
    }
    if (ts.isNewExpression(n) || ts.isCallExpression(n)) { const e = n.expression; if (!opts.formatter && !machine(n) && ts.isPropertyAccessExpression(e) && nameOf(e.expression) === 'Intl' && /Format$/.test(e.name.text)) add('I18N-FORMAT', n, n.getText(src).slice(0, 120)); }
    if (opts.catalog) { ts.forEachChild(n, visit); return; }
    if (n.kind === K.JsxText) { const s = n.text.trim(); if (WORD.test(s)) add('I18N-TEXT-JSX', n, s); return; }
    if (ts.isStringLiteralLike(n) || ts.isTemplateExpression(n)) {
      const s = lit(n); const attr = n.parent && (ts.isJsxAttribute(n.parent) ? n.parent : ts.isJsxExpression(n.parent) && n.parent.parent && ts.isJsxAttribute(n.parent.parent) ? n.parent.parent : undefined);
      const human = attr ? ATTRS.has(attr.name.getText(src)) : false;
      if (VI.test(s) || (human && WORD.test(s))) {
        let inJsx = Boolean(attr); for (let p = n.parent; p && !inJsx; p = p.parent) { if (ts.isJsxExpression(p)) inJsx = true; if (ts.isFunctionLike(p) || ts.isStatement(p)) break; }
        const cmpOp = ts.isBinaryExpression(n.parent) && [K.EqualsEqualsEqualsToken, K.ExclamationEqualsEqualsToken, K.EqualsEqualsToken, K.ExclamationEqualsToken].includes(n.parent.operatorToken.kind);
        add(VI.test(s) && (cmpOp || ts.isCaseClause(n.parent)) ? 'I18N-LOGIC' : inJsx ? 'I18N-TEXT-JSX' : metaProp(n) ? 'I18N-TEXT-META' : 'I18N-TEXT-CODE', n, s);
      }
      if (ts.isStringLiteralLike(n)) return;
    }
    ts.forEachChild(n, visit);
  };
  // Danh mục khai bằng hằng `{ vi: {…}, en: {…} }` (vd SHELL_CATALOGS) — đường khai do chính sách chỉ ra
  if (opts.catalogConst) {
    const consts = {}; const find = (n) => { if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer) consts[n.name.text] = unwrap(n.initializer); ts.forEachChild(n, find); }; find(src);
    const root = consts[opts.catalogConst.name];
    if (root && ts.isObjectLiteralExpression(root)) for (const p of root.properties) {
      const loc = nameOf(p.name); let v = ts.isShorthandPropertyAssignment(p) ? consts[p.name.text] : unwrap(p.initializer);
      if (v && ts.isIdentifier(v)) v = consts[v.text];
      if (v && ts.isObjectLiteralExpression(v)) { const t = ((out.catalogs[opts.catalogConst.ns] ??= {})[loc] ??= {}); for (const q of v.properties) if (ts.isPropertyAssignment(q)) { const x = lit(unwrap(q.initializer)); if (x !== undefined) t[nameOf(q.name)] = { text: x, line: at(q) + 1, path }; } }
    }
  }
  visit(src);
  return out;
}

/** Kiểm danh mục đã gom: thiếu bản dịch, lệch tham số, khoá lạ. Khoá có ns không khai ở repo (vd `core:…`) không kết luận được ⇒ bỏ qua. */
export function checkCatalogs(catalogs, keys, locales, source) {
  const raw = []; const stats = {};
  for (const [ns, byLoc] of Object.entries(catalogs)) {
    const base = byLoc[source] ?? {}; const ids = Object.keys(base); stats[ns] = { keys: ids.length };
    for (const loc of locales.filter((l) => l !== source)) {
      const tr = byLoc[loc] ?? {}; let done = 0;
      for (const id of ids) {
        if (!tr[id]) { raw.push({ rule: 'I18N-MISSING', path: base[id].path, line: base[id].line, anchor: `${ns}:${id} ${loc}` }); continue; }
        done++;
        if (paramsOf(tr[id].text).join() !== paramsOf(base[id].text).join()) raw.push({ rule: 'I18N-PARAM', path: tr[id].path, line: tr[id].line, anchor: `${ns}:${id} ${loc}` });
      }
      stats[ns][loc] = done;
    }
  }
  for (const k of keys) { const [ns, id] = k.key.includes(':') ? k.key.split(':') : []; if (ns && catalogs[ns] && !catalogs[ns][source]?.[id]) raw.push({ rule: 'I18N-UNKNOWN', path: k.path, line: k.line, anchor: k.key }); }
  return { raw, stats };
}
