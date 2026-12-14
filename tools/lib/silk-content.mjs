// Copyright (c) 2026 Johnny Chu (Chu Hoàng Anh) / BizCity. GPL-2.0-or-later. See LICENSE.
// @bizcity-layer platform
// [2026-12-14 12:26 AM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 — phép chiếu nội dung một sợi cho trang tài sản: chỉ chữ thuần và link ghim commit, không HTML; chỉ phát khi tệp đồng ý ghi phạm vi nội dung.
import { sections } from './silk-report.mjs';

export const SCOPE_MARK = /^silk-scope:\s*content\s*$/m;
const URL_RE = /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/(blob|tree)\/[0-9a-f]{40}\/[\w./-]+$/;
const SECTION_KEYS = [
  ['tests', /^(Test|Tests)\b/], ['acceptance', /^(Nghiệm thu|Acceptance)/], ['reuse', /^(Dùng lại|Reuse)/],
  ['limits', /^(Giới hạn|Mâu thuẫn chưa giải|Known limitations|Open conflicts)/], ['applicability', /^(Phạm vi áp dụng|Applicability)/],
];

/** Markdown ⇒ chữ thuần một dòng: bỏ dấu nhấn, backtick, lấy chữ của link. */
export const plain = (s) => String(s ?? '').replace(/<!--[\s\S]*?-->/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/\*\*|`/g, '').replace(/[\x00-\x1f\x7f]+/g, ' ').replace(/\s+/g, ' ').trim();
const bodyOf = (sec) => sec.text.split('\n').slice(1).join('\n').replace(/<!--[\s\S]*?-->/g, '');
const paragraphs = (text) => text.split(/\n\s*\n|\n(?=\s*(?:[-*]|\d+\.)\s)/).map((p) => plain(p.replace(/^\s*(?:[-*>]|\d+\.)\s+/, ''))).filter(Boolean).slice(0, 20);
const table = (text) => {
  const rows = text.split('\n').filter((l) => /^\s*\|.*\|\s*$/.test(l)).map((l) => l.trim().slice(1, -1).split(/(?<!\\)\|/).map((c) => c.trim()));
  return rows.length < 2 || !rows[1].every((c) => /^:?-{2,}:?$/.test(c)) ? null : { head: rows[0].map(plain), rows: rows.slice(2) };
};

/** Nguồn trong một ô: mỗi đoạn `đường[#ký_hiệu]` thành link ghim commit của sợi. Chữ không phải đường dẫn giữ làm nhãn, không có link. */
function sources(cell, repo, commit) {
  return [...cell.matchAll(/`([^`]+)`/g)].slice(0, 6).map((m) => {
    const [path, symbol] = m[1].split('#');
    const url = `https://github.com/${repo}/blob/${commit}/${path.replace(/\/$/, '')}`;
    return { label: plain(symbol ? `${path}#${symbol}` : path), url: path.includes('/') && !path.includes('..') && URL_RE.test(url) ? url : null };
  });
}

/** Nội dung có cấu trúc của một sợi. Không suy thêm: không có mục "Luồng" thì không có lưu đồ, không có "Ví dụ minh hoạ" thì không có bảng. */
export function contentOf(meta, body) {
  const all = sections(body); const get = (re) => all.find((s) => re.test(s.head));
  const intent = get(/^(Ý định|Intent)/); const rules = get(/^(Quy tắc hiện hành|Current rules)/);
  const out = { commit: meta.commit, intent: [], warnings: [], rules: [], flow: [], example: null, sections: [] };
  if (intent) {
    for (const p of bodyOf(intent).split(/\n\s*\n/)) {
      for (const w of p.matchAll(/\*\*((?:Cảnh báo|Warning)[\s\S]*?)\*\*/g)) out.warnings.push(plain(w[1]));
      const rest = plain(p.replace(/\*\*(?:Cảnh báo|Warning)[\s\S]*?\*\*/g, '')); if (rest) out.intent.push(rest);
    }
  }
  const t = rules && table(bodyOf(rules));
  if (t) {
    const col = (re) => t.head.findIndex((h) => re.test(h));
    const [id, text, type, src] = [col(/^ID$/i), col(/^(Quy tắc|Rule)/i), col(/^(Loại|Type)/i), col(/^(Nguồn|Source)/i)];
    if (id >= 0 && text >= 0) {
      out.rules = t.rows.slice(0, 60).filter((r) => /^[A-Z]{1,3}\d{1,3}$/.test(plain(r[id]))).map((r) => ({
        id: plain(r[id]), type: type >= 0 ? plain(r[type]) || null : null, text: plain(r[text]), sources: src >= 0 ? sources(r[src] ?? '', meta.repo, meta.commit) : [],
      }));
    }
  }
  const flow = get(/^(Luồng|Flow)\b/);
  if (flow) {
    out.flow = bodyOf(flow).split('\n').filter((l) => /^\s*\d+\.\s/.test(l)).slice(0, 20).map((l) => ({
      text: plain(l.replace(/^\s*\d+\.\s+/, '').replace(/\(\s*R\d+(?:\s*,\s*R\d+)*\s*\)/g, '')), rules: [...l.matchAll(/\bR\d{1,3}\b/g)].map((x) => x[0]).filter((x) => out.rules.some((r) => r.id === x)),
    })).filter((s) => s.text);
  }
  const ex = get(/^(Ví dụ minh hoạ|Ví dụ minh họa|Illustrative example)/);
  const et = ex && table(bodyOf(ex));
  if (et) out.example = { columns: et.head.slice(0, 8), rows: et.rows.slice(0, 20).map((r) => et.head.slice(0, 8).map((_, i) => plain(r[i]))) };
  for (const [key, re] of SECTION_KEYS) {
    const s = get(re); if (s) { const text = paragraphs(bodyOf(s)); if (text.length) out.sections.push({ key, text }); }
  }
  return out;
}

// [2026-12-14 04:55 PM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 — người được ghi công: chỉ `contributors: [gh:<tên>]` khai trong sợi, không suy từ chữ "Ghi công" hay git blame.
export const GH_RE = /^gh:([A-Za-z0-9](?:[A-Za-z0-9-]{0,38}))$/;
const LOGIN_RE = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/;

// [2026-12-14 07:15 PM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 — Gate E: tệp "ai dùng lại sợi nào, kèm phiếu test". Chung vector với bản PHP.
const SILK_REF = /^[\w.-]+\/[\w.-]+:[a-z0-9][a-z0-9.-]{0,99}$/;
export function checkReuse(d) {
  const keys = (o, want) => o && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).sort().join() === [...want].sort().join();
  if (!keys(d, ['schema_version', 'source_sha', 'repo', 'edges']) || d.schema_version !== 'bizcity_silk_reuse@1') return ['schema_version'];
  if (!/^[0-9a-f]{40}$/.test(d.source_sha) || !/^[\w.-]+\/[\w.-]+$/.test(d.repo) || !Array.isArray(d.edges) || d.edges.length > 500) return ['đầu tệp sai'];
  const seen = new Set();
  const pinned = (u) => typeof u === 'string' && u.startsWith(`https://github.com/${d.repo}/blob/`) && /\/blob\/[0-9a-f]{40}\/[\w./-]+$/.test(u) && !u.includes('..');
  return d.edges.flatMap((x, n) => {
    const ok = keys(x, ['source', 'consumer', 'run_id', 'run_url', 'silk_url']) && SILK_REF.test(x.source) && /^[a-z0-9][a-z0-9.-]{0,99}$/.test(x.consumer)
      && x.source !== `${d.repo}:${x.consumer}` && /^[A-Za-z0-9-]{8,80}$/.test(x.run_id) && pinned(x.run_url) && pinned(x.silk_url) && !seen.has(`${x.source} ${x.consumer}`);
    if (ok) seen.add(`${x.source} ${x.consumer}`);
    return ok ? [] : [`cạnh ${n} sai khuôn`];
  });
}

/** Kiểm khuôn tệp người ghi công (chung vector với bản PHP). */
export function checkPeople(d) {
  const keys = (o, want) => o && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).sort().join() === [...want].sort().join();
  if (!keys(d, ['schema_version', 'source_sha', 'repo', 'people']) || d.schema_version !== 'bizcity_silk_people@1') return ['schema_version'];
  if (!/^[0-9a-f]{40}$/.test(d.source_sha) || !/^[\w.-]+\/[\w.-]+$/.test(d.repo) || !Array.isArray(d.people) || d.people.length > 200) return ['đầu tệp sai'];
  const seen = new Set();
  return d.people.flatMap((p, n) => {
    const ok = keys(p, ['login', 'silks']) && LOGIN_RE.test(p.login) && !seen.has(p.login.toLowerCase()) && Array.isArray(p.silks) && p.silks.length > 0 && p.silks.length <= 500
      && new Set(p.silks).size === p.silks.length && p.silks.every((x) => typeof x === 'string' && /^[a-z0-9][a-z0-9.-]{0,99}$/.test(x));
    if (ok) seen.add(p.login.toLowerCase());
    return ok ? [] : [`người ${n} sai khuôn`];
  });
}

/** Kiểm khuôn một index công bố (dùng chung vector với bản PHP của tracking-open-library). Trả danh sách lỗi. */
export function checkIndex(d) {
  const e = [];
  const str = (v, max = 2000) => typeof v === 'string' && v.length > 0 && v.length <= max && !/[\x00-\x1f\x7f]/.test(v);
  const arr = (v, max) => Array.isArray(v) && v.length <= max;
  const keys = (o, want) => o && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).sort().join() === [...want].sort().join();
  if (d?.schema_version !== 'bizcity_silk_library@1') return ['schema_version'];
  if (!arr(d.items, 500)) return ['items'];
  const seen = new Set();
  d.items.forEach((it, n) => {
    const bad = (m) => e.push(`item ${n} (${it?.id}): ${m}`);
    const base = ['id', 'title', 'intent', 'keywords', 'version', 'language', 'spec', 'implementation', 'verification', 'acceptance', 'credits', 'url', 'consent'];
    if (!keys(it, it?.content === undefined ? base : [...base, 'content'])) return bad('thiếu hoặc thừa trường');
    const repo = /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/blob\/[0-9a-f]{40}\/[\w./-]+\.silk\.md$/.exec(it.url)?.[1];
    if (!/^[a-z0-9][a-z0-9.-]{0,99}$/.test(it.id)) bad('id sai');
    if (!repo) bad('url không ghim commit');
    else if (seen.has(`${repo}:${it.id}`)) bad('trùng'); else seen.add(`${repo}:${it.id}`);
    for (const k of ['title', 'intent', 'version', 'language', 'spec', 'implementation', 'verification', 'acceptance']) if (!str(it[k])) bad(`${k} sai`);
    if (it.credits !== null && !str(it.credits)) bad('credits sai');
    if (!arr(it.keywords, 30) || !it.keywords.every((x) => str(x, 80))) bad('keywords sai');
    if (!arr(it.consent, 5) || !it.consent.length || !it.consent.every((x) => URL_RE.test(x))) bad('thiếu đồng ý ghim commit');
    const c = it.content; if (c === undefined) return;
    if (!keys(c, ['commit', 'intent', 'warnings', 'rules', 'flow', 'example', 'sections'])) return bad('content thiếu hoặc thừa trường');
    const texts = (v, max) => arr(v, max) && v.every((x) => str(x));
    if (!/^[0-9a-f]{7,40}$/.test(c.commit) || !texts(c.intent, 20) || !texts(c.warnings, 10)) bad('content sai');
    if (!arr(c.rules, 60) || !c.rules.every((r) => keys(r, ['id', 'type', 'text', 'sources']) && /^[A-Z]{1,3}\d{1,3}$/.test(r.id) && (r.type === null || str(r.type, 40)) && str(r.text)
      && arr(r.sources, 6) && r.sources.every((s) => keys(s, ['label', 'url']) && str(s.label, 300) && (s.url === null || (URL_RE.test(s.url) && !s.url.includes('..')))))) bad('rules sai');
    if (!arr(c.flow, 20) || !c.flow.every((f) => keys(f, ['text', 'rules']) && str(f.text) && arr(f.rules, 10) && f.rules.every((x) => /^[A-Z]{1,3}\d{1,3}$/.test(x)))) bad('flow sai');
    const x = c.example;
    if (x !== null && !(keys(x, ['columns', 'rows']) && texts(x.columns, 8) && x.columns.length && arr(x.rows, 20) && x.rows.every((r) => arr(r, 8) && r.length === x.columns.length && r.every((v) => typeof v === 'string' && v.length <= 300)))) bad('example sai');
    if (!arr(c.sections, 10) || !c.sections.every((s) => keys(s, ['key', 'text']) && SECTION_KEYS.some(([k]) => k === s.key) && texts(s.text, 20))) bad('sections sai');
  });
  return e;
}
