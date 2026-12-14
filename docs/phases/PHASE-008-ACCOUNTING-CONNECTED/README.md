# PHASE-008 — Định vị liên thông kế toán (Positioning & Growth v2)

<!-- [2026-12-14 04:33 PM Johnny Chu - Chu Hoàng Anh] POS-V2 — owner decision 2026-12-14: accounting-connected market focus -->

**Trạng thái:** ◐ W1–W3 đã mở PR, chưa merge; W4–W6 còn việc.
**Repo:** opensilk-growth · bizcity-platform · opensilk-benchmarks · open-silk · open-ketoan · open-cake · open-kiot · kit / skill · tracking-open-library

## 1. Quyết định của chủ (2026-12-14)

- Định vị: **The default foundation for building accounting-connected business software with AI.** (vị trí hướng tới).
- Điểm mạnh duy nhất: **Agent Less. Build More.** — Less Rebuilding → Less Rewriting → Less Rediscovery, đúng thứ tự.
- "Start with 90% done" là mục tiêu thiết kế, là thông điệp hỗ trợ, không còn là North Star.
- Không framework mới, không registry mới, không đổi tên repo, không đổi runtime / luật kế toán / dữ liệu vì marketing.

Thứ bậc thông điệp, phân tầng A–D và từ ngữ: [opensilk-growth POSITIONING](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md) (không chép ở đây). Phạm vi kỹ thuật: [chiến lược §13](../../strategy/BIZCITY-AGENT-CENTRIC-STRATEGY.md).

## 2. GAP (đo ngày 2026-12-14 trên `origin/main`)

| Trước | Sau | Repo / tệp | Phụ thuộc | Ưu tiên | Nghiệm thu |
|---|---|---|---|---|---|
| Phân loại "Trust-First AI-Native Business Application Framework", headline "Start with 90% done. Build with Dual Trust." | Vị trí liên thông kế toán; headline cũ thành lịch sử | growth `brand/`, `docs/`, `registry/` | quyết định chủ | P0 | test `positioning.test.mjs` đạt |
| Từ khoá chính `Start with 90% done` | cụm `accounting-connected business software` | growth `registry/keywords.json` | P0 | P0 | một cụm north-star duy nhất |
| Không có cẩm nang thương hiệu, sổ nội dung | `docs/BRAND.md`, `content/registry.json`, bản nháp EN/VI | growth | P0 | P1 | chủ duyệt trước khi đăng |
| "10 phút", "90% nền móng đã sẵn" đứng một mình | trạng thái nằm cùng dòng | growth generator, clone-everything | P0 | P0 | test quét mọi khối sinh |
| README / geo.json mang câu cũ | khối sinh lại | 18 repo | growth merge trước | P1 | audit 100 (cảnh báo có sẵn ghi riêng) |
| Chưa có nhánh so sánh Supabase | kế hoạch đo, chưa chạy | opensilk-benchmarks | chủ duyệt ngân sách | P1 | không số nào khi chưa đủ lượt |
| Silk: trang tài sản, hồ sơ người góp mới có đặc tả; web chưa triển khai | theo BRAND §6 | tracking-open-library, open-hub | deploy được duyệt | P1 | chữ ký, đồng ý, smoke thật |
| `docs/geo.json` open-silk `unverified` | giữ nguyên | open-silk | bằng chứng riêng | — | không tự nâng |

## 3. Workstream

| WS | Nội dung | PR |
|---|---|---|
| W0 | Baseline, GAP, phase này | PR của tệp này |
| W1 | Chiến lược chuẩn | [growth #55](https://github.com/hoanganh8389/opensilk-growth/pull/55), PR của tệp này |
| W2 | Brand, generator, claim, drift gate | [growth #55](https://github.com/hoanganh8389/opensilk-growth/pull/55) |
| W3 | Lan toả (PR nháp, chờ #55) | [open-silk #707](https://github.com/hoanganh8389/open-silk/pull/707) · [open-ketoan #1719](https://github.com/hoanganh8389/open-ketoan/pull/1719) · [open-cake #42](https://github.com/hoanganh8389/open-cake/pull/42) · [open-kiot #30](https://github.com/hoanganh8389/open-kiot/pull/30) · [benchmarks #33](https://github.com/hoanganh8389/opensilk-benchmarks/pull/33) · [skills #21](https://github.com/hoanganh8389/opensilk-skills/pull/21) · kit [#32](https://github.com/hoanganh8389/opensilk-agent-kit/pull/32) [#33](https://github.com/hoanganh8389/opensilk-accounting-kit/pull/33) [#33](https://github.com/hoanganh8389/opensilk-erp-kit/pull/33) [#32](https://github.com/hoanganh8389/opensilk-crm-kit/pull/32) · [clone #19](https://github.com/hoanganh8389/clone-everything/pull/19) · [excel #23](https://github.com/hoanganh8389/excel-to-anything/pull/23) · [screenshot #8](https://github.com/hoanganh8389/screenshot-to-anything/pull/8) · [html #6](https://github.com/hoanganh8389/html-to-anything/pull/6) · [vibe #5](https://github.com/hoanganh8389/vibe-to-production/pull/5) · [open-agent #3](https://github.com/hoanganh8389/open-agent/pull/3) · [tracking #25](https://github.com/hoanganh8389/tracking-open-library/pull/25) · [pilot #14](https://github.com/hoanganh8389/opensilk-pilot/pull/14) |
| W4 | Silk marketing | đặc tả ở growth `docs/BRAND.md` §6; phần web chưa làm |
| W5 | Benchmark | [benchmarks #34](https://github.com/hoanganh8389/opensilk-benchmarks/pull/34) (kế hoạch) |
| W6 | Nội dung công khai | growth `content/positioning-v2/` (nháp, chưa đăng) |

Checklist: [CHECKLIST.md](CHECKLIST.md).

## 4. Câu cần chủ quyết

- **Q-POS-1** "10 phút" nay ghi "(mục tiêu)": giữ, hay ghi thẳng như luật cũ?
- **Q-POS-2** README standard: con số trích riêng được phải kèm trạng thái cùng dòng (đè một phần luật 2026-12-08 "không câu nào gây hoài nghi"). Đồng ý?
- **Q-POS-3** open-ketoan giữ câu mở đầu "Framework Dual Trust cho phần mềm doanh nghiệp, không chỉ ERP." hay đổi theo định vị mới?
- **Q-POS-4** Màu, banner, slug landing page trong BRAND / content pack.
- **Q-POS-5** Ngân sách và model cho ABCDE và nhánh Supabase.
- **Q-POS-6** Câu cũ còn ở nơi ngoài 18 repo: open-hub (`/open-silk/`, `/vibe-anything/`), mô tả / topic GitHub (`npm run sync -- --apply`), luật cá nhân của phiên làm việc và skill `opensilk-voice`.

## 5. Bằng chứng và giới hạn

- Local (Windows, Node): growth `npm test` 78/78, audit growth 100/100, sitemap và scoreboard khớp; benchmarks `npm test` 48/48.
- CI: **không chạy** — GitHub trả "account is locked due to a billing issue" (growth #55 run 49256567942; `main` cũng đỏ từ trước). Dấu đỏ trên các PR không phải kết quả kiểm. Selfcheck riêng của từng repo nhận khối README: NOT_RUN.
- Chưa đăng bài, chưa deploy, chưa đổi metadata GitHub, chưa chạy benchmark trả phí.
- Chưa đo lượng tìm kiếm, thứ hạng hay độ chính xác khi AI trích; chưa audit mã nguồn website.
