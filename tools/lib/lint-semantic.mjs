// Copyright (c) 2026 Johnny Chu (Chu Hoàng Anh) / BizCity. GPL-2.0-or-later. See LICENSE.
// @bizcity-layer platform
// [2026-12-14 10:02 PM Johnny Chu - Chu Hoàng Anh] LINT-01 — lớp semantic của OpenSilk Lint: adapter mỏng sang ALint (moeru-ai/alint, MIT). ALint lo gọi model, đệm, song song; ở đây chỉ có cửa cho phép,
//   hạn mức, chặn bí mật và đổi khuôn kết quả. Repo tự cài và tự cấu hình provider cho ALint; platform không thêm phụ thuộc, không đọc khoá.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const SECRET = /-----BEGIN [A-Z ]*PRIVATE KEY-----|\bsk-[A-Za-z0-9_-]{20,}|\bghp_[A-Za-z0-9]{30,}|\bAKIA[0-9A-Z]{16}\b|\bxox[abp]-[A-Za-z0-9-]{20,}|postgres(?:ql)?:\/\/[^\s:'"`$]+:[^\s@'"`$]+@(?!localhost|127\.)/;
/** Ước lượng thô để chặn trước khi gọi; số thật lấy từ ALint. */
const tokens = (s) => Math.ceil(s.length / 3);

/** Lập kế hoạch, không gọi gì. NOT_RUN: chưa được phép gửi mã · BLOCKED: vượt hạn mức hoặc có bí mật · READY: gọi được. */
export function planSemantic({ policy, files, rules, isTestFile }) {
  const jobs = files.flatMap((f) => rules.filter((r) => (r.scope.files === 'test') === isTestFile(f.path)).map((r) => ({ file: f.path, rule: r.id, tokens: tokens(f.text) + tokens(r.semantic.instruction) + 400 })));
  const plan = { calls: jobs.length, tokens: jobs.reduce((s, j) => s + j.tokens, 0), jobs };
  if (!policy?.allow_send) return { ...plan, status: 'NOT_RUN', reason: 'chính sách repo chưa cho gửi mã (semantic.allow_send)' };
  const leak = files.filter((f) => SECRET.test(f.text)).map((f) => f.path);
  if (leak.length) return { ...plan, status: 'BLOCKED', reason: `có chuỗi giống bí mật: ${leak.slice(0, 3).join(', ')}` };
  if (plan.calls > policy.max_calls) return { ...plan, status: 'BLOCKED', reason: `${plan.calls} lượt, hạn mức ${policy.max_calls}` };
  if (plan.tokens > policy.max_input_tokens) return { ...plan, status: 'BLOCKED', reason: `${plan.tokens} token, hạn mức ${policy.max_input_tokens}` };
  return { ...plan, status: 'READY' };
}

/** Kết quả `alint --format json` → khuôn của Lint. Nhận định của model luôn là needs_review; thiếu việc ⇒ PARTIAL. ALint đếm `completed` riêng với `cached`, và tự gọi lại tối đa 3 lần khi model trả sai khuôn. */
export function parseAlint(out, rules, src = '') {
  const id = new Map(rules.map((r) => [r.slug, r.id])); const e = out.execution ?? {}; const ran = (e.completed ?? 0) + (e.cached ?? 0); const done = ran >= (e.planned ?? Infinity) && !e.failed;
  return {
    status: done ? 'COMPLETED' : 'PARTIAL', ...(done ? {} : { reason: `xong ${ran} / ${e.planned ?? '?'}, hỏng ${e.failed ?? '?'}` }),
    calls: e.completed ?? 0, cached: e.cached ?? 0, input_tokens: out.usage?.inputTokens ?? null, output_tokens: out.usage?.outputTokens ?? null,
    findings: (out.diagnostics ?? []).map((d) => ({ rule: id.get(String(d.ruleId).split('/').pop()) ?? d.ruleId, path: (src ? relative(src, resolve(dirname(src), d.filePath)) : d.filePath).replace(/\\/g, '/'), line: d.loc?.start?.line ?? 0, message: String(d.message).split('\n')[0], confidence: d.confidence ?? 'unknown', status: 'needs_review' })),
  };
}

const launch = (args, cwd, timeout_s) => new Promise((done) => {
  const p = spawn(process.execPath, args, { cwd, env: { ...process.env, NO_COLOR: '1' }, stdio: ['ignore', 'pipe', 'pipe'] }); let o = ''; let e = ''; let late = false;
  const t = setTimeout(() => { late = true; p.kill(); }, timeout_s * 1000);
  p.stdout.on('data', (d) => { o += d; }); p.stderr.on('data', (d) => { e += d; });
  p.on('close', (code) => { clearTimeout(t); done({ code, o, e, late }); });
});

/**
 * Chạy ALint trong một thư mục riêng ngoài repo, chỉ chứa bản chép của đúng các tệp đã duyệt gửi: model và công cụ đọc tệp của nó không thấy phần còn lại của repo.
 * Cấu hình sinh từ danh bạ luật (nguồn duy nhất). Provider lấy từ cấu hình người dùng của ALint (`alint setup`); thư mục giữ lại đệm giữa các lượt.
 */
export async function runAlint({ bin, model, stage, files, policy, plan, rules }) {
  const blocked = (reason) => ({ status: 'BLOCKED', findings: [], reason });
  if (!bin || !existsSync(bin)) return blocked('thiếu --alint <đường dẫn alint.mjs>; cài @alint-js/cli trong thư mục công cụ của repo');
  const exe = resolve(bin); const src = join(stage, 'src'); const put = (file, text) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, text); };
  rmSync(src, { recursive: true, force: true }); rmSync(join(stage, 'rules'), { recursive: true, force: true });
  try {
    for (const f of files) put(join(src, f.path), f.text);
    const q = JSON.stringify; const used = rules.filter((r) => plan.jobs.some((j) => j.rule === r.id));
    for (const r of used) put(join(stage, 'rules', r.slug, 'rule.alint.json'), q({ name: r.slug, builtInAgent: 'basic-structured', instruction: r.semantic.instruction }));
    const groups = used.map((r) => `[[config.group]]\nfiles = ${q(plan.jobs.filter((j) => j.rule === r.id).map((j) => `src/${j.file}`))}\n\n[config.group.plugins]\nopensilk = "./rules"\n\n[config.group.rules]\n${q(`opensilk/${r.slug}`)} = "warn"\n`);
    put(join(stage, 'alint.config.toml'), groups.join('\n'));
    const tail = (x) => x.e.trim().split('\n').slice(-3).join(' ').slice(0, 300);
    const setup = await launch([exe, 'plugin', 'install'], stage, 60);
    if (setup.code !== 0) return blocked(`alint plugin install thoát ${setup.code}: ${tail(setup)}`);
    const res = await launch([exe, '--format', 'json', '--no-stats', '--cache-location', join(stage, 'cache'), '--rule-concurrency', String(policy.concurrency ?? 2), ...(model ? ['--model', model] : []), ...new Set(plan.jobs.map((j) => `src/${j.file}`))], stage, policy.timeout_s ?? 300);
    if (res.late) return blocked('quá giờ');
    if (res.code === 2 || !res.o.trim()) return blocked(`alint thoát ${res.code}: ${tail(res)}`);
    return parseAlint(JSON.parse(res.o), rules, src);
  } finally { rmSync(src, { recursive: true, force: true }); }
}
