#!/usr/bin/env node
// Copyright (c) 2026 Johnny Chu (Chu Hoàng Anh) / BizCity. GPL-2.0-or-later. See LICENSE.
// @bizcity-layer platform
// [2026-12-15 03:14 PM Johnny Chu - Chu Hoàng Anh] ON-04 — đo KHÔNG tốn tiền, tất định, của Open Neuralese trên các sợi thật của một repo:
//   giữ đủ quy tắc / quyết định mở / mâu thuẫn không (cổng cứng), và token ước lượng của L0 / L1 / L2 so với `silk.mjs show` hiện có.
//   Đây KHÔNG phải benchmark agent: không gọi model, không đo đúng / sai của một việc. Số token là ước lượng (utf8_bytes/4), ghi rõ trong đầu ra.
//
//   node tools/neuralese-bench.mjs --repo <dir> [--dir docs/silk] [--ref HEAD] [--json]
//   thoát 0 = mọi sợi giữ đủ cốt lõi và khớp schema · 1 = có sợi mất quy tắc / quyết định / mâu thuẫn hoặc sai schema · 2 = dùng sai
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { stale } from './silk.mjs';
import { show } from './lib/silk-report.mjs';
import { checkEnvelope, estimateTokens, projectSilk, PROJECTION_VERSION, TOKEN_METHOD } from './lib/silk-neuralese.mjs';

export function bench(repo, { dir = 'docs/silk', ref = 'HEAD' } = {}) {
  const base = join(repo, dir);
  if (!existsSync(base)) return { status: 'UNKNOWN', reason: `không có ${dir}` };
  const head = execFileSync('git', ['-C', repo, 'rev-parse', ref], { encoding: 'utf8' }).trim();
  const st = Object.fromEntries(stale(repo, ref, dir).map((x) => [x.id, x.changed]));
  const rows = readdirSync(base).filter((f) => f.endsWith('.silk.md')).sort().map((f) => {
    const id = f.slice(0, -'.silk.md'.length);
    const text = readFileSync(join(base, f), 'utf8');
    const p = projectSilk(text, { path: `${dir}/${f}`, stale: st[id] ?? null });
    const rawRules = (text.match(/^\|\s*[A-Z]{1,3}\d{1,3}\s*\|/gm) || []).length;
    const lost = [
      ...p.constraints.rule_ids.filter((r) => !p.payload?.includes(r)),
      ...p.trust.open_decisions.filter((q) => !p.payload?.includes(q)),
      ...p.trust.unresolved_conflicts.filter((c) => !p.payload?.includes(c)),
    ];
    return {
      id, status: p.status, schema_errors: checkEnvelope(p).length, rules: p.constraints.rule_ids.length, rules_in_source: rawRules, lost: lost.length,
      open_decisions: p.trust.open_decisions.length, conflicts: p.trust.unresolved_conflicts.length, freshness: p.trust.freshness,
      tokens: { card: p.delivery.tokens_by_level.card, essence: p.delivery.tokens_by_level.essence, context: p.delivery.tokens_by_level.context, show_essence: estimateTokens(show(repo, id, 'essence', dir) ?? '') },
    };
  });
  const sum = (k) => rows.reduce((n, r) => n + r.tokens[k], 0);
  const hard = rows.filter((r) => r.status !== 'OK' || r.schema_errors || r.lost || r.rules !== r.rules_in_source);
  return {
    schema: 'bizcity_neuralese_bench@1', projection_version: PROJECTION_VERSION, token_method: TOKEN_METHOD,
    note: 'Đo tĩnh trên tệp, không phải benchmark agent: không nói gì về đúng / sai, chi phí hay thời gian của một việc.',
    head, status: hard.length ? 'FAIL' : 'PASS', silks: rows.length, failed: hard.map((r) => r.id),
    totals: { card: sum('card'), essence: sum('essence'), show_essence: sum('show_essence'), context: sum('context') },
    ratios: {
      essence_vs_context: rows.length ? +(1 - sum('essence') / sum('context')).toFixed(3) : null,
      essence_vs_show_essence: rows.length ? +(1 - sum('essence') / sum('show_essence')).toFixed(3) : null,
    },
    rows,
  };
}

const main = (argv) => {
  const opt = (n, d) => { const i = argv.indexOf(n); return i > -1 ? argv[i + 1] : d; };
  if (!argv.includes('--repo')) { console.error('dùng: neuralese-bench.mjs --repo <dir> [--dir docs/silk] [--ref HEAD] [--json]'); process.exit(2); }
  const r = bench(resolve(opt('--repo')), { dir: opt('--dir', 'docs/silk'), ref: opt('--ref', 'HEAD') });
  if (argv.includes('--json')) console.log(JSON.stringify(r, null, 2));
  else {
    console.table(r.rows?.map((x) => ({ id: x.id, status: x.status, rules: `${x.rules}/${x.rules_in_source}`, lost: x.lost, open: x.open_decisions, conflicts: x.conflicts, L0: x.tokens.card, L1: x.tokens.essence, show_L1: x.tokens.show_essence, L2: x.tokens.context })));
    console.log(`${r.status} · ${r.silks} sợi · L1/L2 giảm ${r.ratios?.essence_vs_context} · L1 so với show essence giảm ${r.ratios?.essence_vs_show_essence} (token ước lượng)`);
  }
  if (r.status !== 'PASS') process.exit(1);
};
if (process.argv[1] && resolve(process.argv[1]).endsWith('neuralese-bench.mjs')) main(process.argv.slice(2));
