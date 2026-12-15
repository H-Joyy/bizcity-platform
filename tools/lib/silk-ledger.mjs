// Copyright (c) 2026 Johnny Chu (Chu Hoàng Anh) / BizCity. GPL-2.0-or-later. See LICENSE.
// @bizcity-layer platform
// [2026-12-15 09:29 PM Johnny Chu - Chu Hoàng Anh] MAT-16 SL — Silk Ledger Index: sổ quan hệ giữa các sợi, chống trùng ý định, quản trị quan hệ.
//   Hàm thuần: nhận danh sách sợi đã đọc { id, title, intent, relations: { requires: [], … } }, không đọc đĩa, không gọi git.
//   - relationFindings: tự trỏ chính mình, vòng ở quan hệ có hướng (requires / extends / composed_of / derived_from),
//     mâu thuẫn (cùng một sợi vừa requires vừa supersedes; hai sợi supersedes nhau).
//   - duplicateIntents: hai sợi có ý định + tiêu đề giống nhau từ ngưỡng DUP_MIN trở lên mà sợi này không thay thế sợi kia.
//   - inbound: quan hệ chiều ngược (ai cần sợi này, ai thay sợi này…) để index đọc được cả hai chiều mà không bắt người viết khai hai lần.
//   Quan hệ sang repo khác (repo:id) chỉ được ghi lại, không kiểm vòng (không có dữ liệu của repo đó).

export const RELATIONS = ['requires', 'extends', 'related', 'supersedes', 'derived_from', 'composed_of'];
export const INBOUND = { requires: 'required_by', extends: 'extended_by', related: 'related_by', supersedes: 'superseded_by', derived_from: 'derived_by', composed_of: 'composed_into' };
const DIRECTED = ['requires', 'extends', 'composed_of', 'derived_from'];
/** Ngưỡng trùng: đo trên 11 sợi open-ketoan ngày 15/12/2026, cặp giống nhất chỉ 0,25. */
export const DUP_MIN = 0.6;
/** Ngưỡng gợi ý khi tiếp nhận nghiệp vụ mới (lệnh dupes): thấp hơn để người viết tự xem trước khi tạo sợi. */
export const DUP_HINT = 0.35;

const fold = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
const STOP = new Set(('va cua cho theo khi thi la co khong duoc mot cac nhung tu den tren duoi voi trong ra vao de da se hay hoac nay do ma ve bang '
  + 'phan mem neu sau truoc lai con chi deu moi nhu the and of to a an for in on by with is are be or not').split(' '));
export const intentKey = (s) => new Set(fold(s).split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w)));
export function similarity(a, b) {
  const x = a instanceof Set ? a : intentKey(a), y = b instanceof Set ? b : intentKey(b);
  let both = 0; for (const w of x) if (y.has(w)) both++;
  const all = x.size + y.size - both;
  return all ? both / all : 0;
}
const list = (v) => (Array.isArray(v) ? v : v ? [v] : []);
const local = (t) => !String(t).includes(':');
const rel = (it, r) => list(it.relations?.[r]);

/** Mỗi sợi ⇒ quan hệ chiều ngược, chỉ trong cùng repo. Kết quả tất định (sắp theo id). */
export function inbound(items) {
  const out = Object.fromEntries(items.map((it) => [it.id, Object.fromEntries(Object.values(INBOUND).map((k) => [k, []]))]));
  for (const it of items) for (const r of RELATIONS) for (const t of rel(it, r)) if (local(t) && out[t] && !out[t][INBOUND[r]].includes(it.id)) out[t][INBOUND[r]].push(it.id);
  for (const v of Object.values(out)) for (const k of Object.keys(v)) v[k].sort();
  return out;
}

/** Lỗi quan hệ: [{ id, msg }]. */
export function relationFindings(items) {
  const out = []; const byId = new Map(items.map((it) => [it.id, it]));
  for (const it of items) {
    for (const r of RELATIONS) if (rel(it, r).includes(it.id)) out.push({ id: it.id, msg: `${r}: tự trỏ chính mình` });
    for (const t of rel(it, 'requires')) if (rel(it, 'supersedes').includes(t)) out.push({ id: it.id, msg: `vừa requires vừa supersedes "${t}": sợi đã bị thay thì không còn là điều kiện` });
    for (const t of rel(it, 'supersedes')) if (byId.has(t) && rel(byId.get(t), 'supersedes').includes(it.id) && it.id < t) out.push({ id: it.id, msg: `"${it.id}" và "${t}" supersedes nhau` });
  }
  // Vòng ở đồ thị có hướng (mọi quan hệ có hướng gộp lại): DFS ba màu, báo một lần mỗi vòng theo id nhỏ nhất của vòng.
  const color = new Map(); const seen = new Set();
  const next = (id) => DIRECTED.flatMap((r) => rel(byId.get(id), r)).filter((t) => local(t) && byId.has(t) && t !== id);
  const visit = (id, stack) => {
    color.set(id, 1); stack.push(id);
    for (const t of next(id)) {
      if (color.get(t) === 1) {
        const cyc = stack.slice(stack.indexOf(t)); const key = [...cyc].sort().join('>');
        if (!seen.has(key)) { seen.add(key); const head = [...cyc].sort()[0]; const i = cyc.indexOf(head); const ring = [...cyc.slice(i), ...cyc.slice(0, i), head]; out.push({ id: head, msg: `vòng quan hệ: ${ring.join(' → ')}` }); }
      } else if (!color.get(t)) visit(t, stack);
    }
    stack.pop(); color.set(id, 2);
  };
  for (const id of [...byId.keys()].sort()) if (!color.get(id)) visit(id, []);
  return out;
}

/** Cặp sợi trùng ý định: [{ a, b, score }] (a < b), bỏ cặp mà một bên supersedes bên kia. */
export function duplicateIntents(items, min = DUP_MIN) {
  const keyOf = new Map(items.map((it) => [it.id, intentKey(`${it.intent ?? ''} ${it.title ?? ''}`)]));
  const out = [];
  const sorted = [...items].sort((x, y) => (x.id < y.id ? -1 : 1));
  for (let i = 0; i < sorted.length; i++) for (let j = i + 1; j < sorted.length; j++) {
    const a = sorted[i], b = sorted[j];
    if (rel(a, 'supersedes').includes(b.id) || rel(b, 'supersedes').includes(a.id)) continue;
    const score = similarity(keyOf.get(a.id), keyOf.get(b.id));
    const sameTitle = fold(a.title).trim() && fold(a.title).trim() === fold(b.title).trim();
    if (score >= min || sameTitle) out.push({ a: a.id, b: b.id, score: Math.round(score * 100) / 100 });
  }
  return out;
}

/** Gợi ý trước khi tạo sợi mới: các sợi đã có giống ý định này, giống nhất trước. */
export function similarSilks(items, intent, min = DUP_HINT) {
  const k = intentKey(intent);
  return items.map((it) => ({ id: it.id, title: it.title, score: Math.round(similarity(k, intentKey(`${it.intent ?? ''} ${it.title ?? ''}`)) * 100) / 100 }))
    .filter((x) => x.score >= min).sort((x, y) => y.score - x.score || (x.id < y.id ? -1 : 1));
}

export function ledgerSelfTest(want) {
  const S = (id, intent, relations = {}, title = id) => ({ id, intent, title, relations });
  const a = S('inventory.fefo-picking', 'Ưu tiên xuất lô hết hạn sớm trước', { related: ['inventory.fifo-picking'] });
  const b = S('inventory.fifo-picking', 'Dòng xuất không ghi lô thì tự lấy lô, nhập trước chỉ dùng cho lô cùng hạn', { related: ['inventory.fefo-picking'] });
  const dup = S('inventory.expiry-first', 'Uu tien xuat lo het han som truoc', {});
  want('SL-1 trùng ý định: cùng ý nghĩa (khác dấu) bị bắt, ý định khác không bị bắt', duplicateIntents([a, b, dup]).length === 1 && duplicateIntents([a, b, dup])[0].a === 'inventory.expiry-first' && duplicateIntents([a, b]).length === 0);
  want('SL-2 trùng ý định: sợi thay thế sợi cũ không bị coi là trùng', duplicateIntents([a, { ...dup, relations: { supersedes: ['inventory.fefo-picking'] } }]).length === 0);
  want('SL-3 trùng tiêu đề (bỏ dấu) bị bắt dù ý định khác', duplicateIntents([S('x.a', 'tính khấu hao tài sản', {}, 'Giá bán'), S('x.b', 'đối soát công nợ phải thu', {}, 'Gia ban')]).length === 1 && duplicateIntents([S('x.a', 'tính khấu hao tài sản', {}, 'Giá bán'), S('x.b', 'đối soát công nợ phải thu', {}, 'Giá mua')]).length === 0);
  const cyc = [S('a.x', 'p', { requires: ['a.y'] }), S('a.y', 'q', { extends: ['a.z'] }), S('a.z', 'r', { composed_of: ['a.x'] })];
  const f = relationFindings(cyc);
  want('SL-4 vòng qua ba loại quan hệ có hướng: báo đúng một lần', f.length === 1 && f[0].msg === 'vòng quan hệ: a.x → a.y → a.z → a.x');
  want('SL-5 related hai chiều không phải vòng', relationFindings([a, b]).length === 0);
  want('SL-6 tự trỏ / vừa cần vừa thay / thay nhau bị bắt', relationFindings([S('a.x', 'p', { requires: ['a.x'] })]).some((x) => x.msg.includes('tự trỏ'))
    && relationFindings([S('a.x', 'p', { requires: ['a.y'], supersedes: ['a.y'] }), S('a.y', 'q')]).some((x) => x.msg.includes('vừa requires'))
    && relationFindings([S('a.x', 'p', { supersedes: ['a.y'] }), S('a.y', 'q', { supersedes: ['a.x'] })]).filter((x) => x.msg.includes('supersedes nhau')).length === 1);
  want('SL-7 quan hệ sang repo khác: không kiểm vòng, không tính chiều ngược', relationFindings([S('a.x', 'p', { requires: ['o/r:a.x'] })]).length === 0 && inbound([S('a.x', 'p', { requires: ['o/r:a.y'] })])['a.x'].required_by.length === 0);
  const inb = inbound([S('s.a', 'p', { requires: ['s.b'], related: ['s.c'] }), S('s.b', 'q'), S('s.c', 'r', { related: ['s.a'] })]);
  want('SL-8 chiều ngược: s.b required_by s.a; related_by đọc cả hai phía', inb['s.b'].required_by.join() === 's.a' && inb['s.c'].related_by.join() === 's.a' && inb['s.a'].related_by.join() === 's.c');
  want('SL-9 gợi ý trước khi tạo sợi: ý định gần nhất đứng đầu, ý định xa không ra', similarSilks([a, b], 'xuất lô hết hạn sớm')[0]?.id === 'inventory.fefo-picking' && similarSilks([a, b], 'tính lương tháng').length === 0);
}
