#!/usr/bin/env node
// Copyright (c) 2026 Johnny Chu (Chu Hoàng Anh) / BizCity. GPL-2.0-or-later. See LICENSE.
// @bizcity-layer platform
// [2026-12-15 09:18 PM Johnny Chu - Chu Hoàng Anh] MAT-14 ON-11 — công bố loại `contract` của Open Neuralese cho Open Library (Q-ON-6).
//   node tools/neuralese-publish.mjs contracts --repo <owner/repo> --dir <thư mục clone> [--ref origin/main] [--out library/_neuralese/contracts-<tên>.json]
//       Đọc MỌI `*.schema.json` ở commit của --ref (qua git, không đọc cây làm việc), chiếu bằng contractItem rồi ghi open_neuralese_contracts@1.
//       Schema sai khuôn bị BỎ và báo (không bịa, không công bố nửa vời khi tệp kết quả không qua checkContracts). Thư viện chỉ chép lời khai
//       của repo nguồn: trust.verification = null. Ghi tất định (chạy hai lần giống từng byte).
//   `evidence` và `failure` sẽ thêm vào cùng công cụ này (ON-11 bước sau).
// Thoát: 0 OK · 1 lỗi dữ liệu · 2 dùng sai.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { checkContracts, contractItem, CONTRACTS_SCHEMA } from './lib/neuralese-assets.mjs';

const git = (dir, a) => execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8', maxBuffer: 64 << 20 });

/** Dựng tệp từ danh sách {path, text} ở commit sha. Trả { ok, file, skipped } hoặc { ok:false, errors }. */
export function buildContracts(repo, sha, sources) {
  const items = [], skipped = [], ids = new Map();
  for (const { path, text } of sources) {
    const r = contractItem(text.replace(/\r\n/g, '\n'), { repo, sha, path });
    if (!r.ok) { skipped.push(`${path}: ${r.errors.join('; ')}`); continue; }
    if (ids.has(r.item.id)) return { ok: false, errors: [`mã ${r.item.id} trùng giữa ${ids.get(r.item.id)} và ${path}`] };
    ids.set(r.item.id, path); items.push(r.item);
  }
  items.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const file = { schema_version: CONTRACTS_SCHEMA, repo, source_sha: sha, items };
  const bad = checkContracts(file);
  return bad.length ? { ok: false, errors: bad } : { ok: true, file, skipped };
}

export function main(argv = process.argv.slice(2)) {
  const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 && argv[i + 1] !== undefined ? argv[i + 1] : d; };
  const repo = opt('--repo', ''), dir = opt('--dir', '');
  if (argv[0] !== 'contracts' || !/^[\w.-]+\/[\w.-]+$/.test(repo) || !dir) { console.error('dùng: neuralese-publish.mjs contracts --repo <owner/repo> --dir <thư mục clone> [--ref origin/main] [--out <tệp>]'); return 2; }
  const ref = opt('--ref', 'origin/main'); const d = resolve(dir);
  let sha; try { sha = git(d, ['rev-parse', `${ref}^{commit}`]).trim(); } catch { console.error(`không đọc được ${ref} trong ${d}`); return 2; }
  const paths = git(d, ['ls-tree', '-r', '--name-only', sha]).split('\n').filter((p) => p.endsWith('.schema.json') && !/(^|\/)node_modules\//.test(p)).sort();
  const r = buildContracts(repo, sha, paths.map((path) => ({ path, text: git(d, ['show', `${sha}:${path}`]) })));
  if (!r.ok) { for (const e of r.errors) console.error(`  ✘ ${e}`); return 1; }
  const out = resolve(opt('--out', `library/_neuralese/contracts-${repo.split('/')[1].toLowerCase()}.json`));
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(r.file, null, 2) + '\n');
  console.log(`đã ghi ${out}: ${r.file.items.length} hợp đồng @ ${sha.slice(0, 7)}${r.skipped.length ? `; bỏ qua ${r.skipped.length}:\n  - ${r.skipped.join('\n  - ')}` : ''}`);
  return 0;
}
if (process.argv[1]?.replace(/\\/g, '/').endsWith('tools/neuralese-publish.mjs')) process.exitCode = main();
