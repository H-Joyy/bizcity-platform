# 35 · MAT-15 — Open Neuralese: định vị lõi và căn chỉnh hệ sinh thái

<!-- [2026-12-15 05:52 PM Johnny Chu - Chu Hoàng Anh] MAT-15 ON-POS -->

> **Nguồn yêu cầu:** đề bài "Open Neuralese — Core Positioning & Ecosystem Alignment" của chủ (15/12/2026; không chép vào repo). Hướng chủ đã chốt trong đề bài; chi tiết là đề xuất.
> **Đứng trên:** [34 · MAT-14](34-OPEN-NEURALESE.md) (chuẩn, công cụ, bằng chứng của Open Neuralese). Doc này không làm lại MAT-14; nó đưa Open Neuralese lên vị trí định vị và căn chỉnh sáu repo.
> **Nguồn sự thật:** marketing = opensilk-growth `brand/messaging.json › openNeuralese, openLibrary, marketPosition` + `docs/POSITIONING.md`; kỹ thuật = [`open_neuralese@1`](../../standard/OPEN-NEURALESE-v1.md) (0.1.1-draft); bằng chứng = opensilk-benchmarks `experiments/open-neuralese.json`.
> **Trạng thái:** ◐ **CHƯA XONG.** Năm PR đã mở, chưa merge; khối README sinh tự động mới khớp ở các repo trong phạm vi, các repo khác sinh lại sau khi growth merge (§5); website chưa đổi; benchmark bị chặn (§4).

## 1. Hiện trạng (đọc `origin/main` ngày 15/12/2026)

| Repo | Commit | Open Neuralese trước phase này |
|---|---|---|
| opensilk-growth | `32ee101` | **0 chỗ** nhắc Neuralese; phân loại "An open-source, AI-native foundation…"; không có thực thể Open Library |
| bizcity-platform | `a582b8a` | chuẩn 0.1.0-draft, adapter `business-silk` + `function` + symbol `CTR`; 4 loại kế hoạch; chưa có lời định vị |
| open-silk | `23bd2ae0` (0.9.0) | README không nhắc; khối chung trong AGENTS.md lệch mẫu (thiếu dòng `project` của MAT-14) |
| tracking-open-library | `0b0e1bd` (0.17.1) | `/agent/silks` JSON + Markdown + `llms.txt` chạy trên bizcity.vn; README gọi là "community tracking" |
| agentless-skill | `94f4d4b` (v0.1.1) | `references/knowledge.md` dạy `silk.mjs project` và `/agent/silks`; không dùng tên "Open Neuralese" |
| opensilk-benchmarks | `df70538` | không có thiết kế đo Neuralese; ON-07 bị chặn ngân sách |

Phát hiện phụ: (a) `automation/silk-inventory` của growth **gãy** khi `library/_silk` có tệp chỉ mục dẫn xuất (`_people-*`, `_neuralese-*`), nên số Silk trên README dừng ở 13/12 (10 sợi); đã sửa, đếm lại 15/12: **13 sợi, 11 thẻ**. (b) website `/open-silk/` (open-hub `data/open-silk-growth.php`) sinh từ growth nhưng chưa sinh lại từ 07/12 (còn phân loại "Trust-First…").

## 2. Quyết định (đề xuất theo đề bài, chủ duyệt qua PR)

| Mã | Quyết định |
|---|---|
| D-ON15-1 | **Phân loại (đích):** "The open-source Neuralese framework for AI-built, accounting-connected business software". **Giới thiệu (cái đang có):** "An open-source framework for AI-built, accounting-connected business software, with Open Neuralese, a draft open standard that helps AI agents find and reuse business knowledge and capabilities." ~~Câu đích luôn đi với "aims to be" / "hướng tới".~~ **Chủ duyệt 2026-12-15: câu phân loại là điểm chính** — đứng làm tiêu đề (in đậm) ở README open-silk, khối value chung và llms.txt; ngay sau nó là câu "Open Neuralese … hiện là bản nháp" (messaging `openNeuralese.*.short`). <!-- [2026-12-15 06:32 PM Johnny Chu - Chu Hoàng Anh] MAT-15 — chủ: câu phân loại là key point --> |
| D-ON15-2 | Thứ bậc: phân loại → Agent Less → ba Less → **Open Neuralese** → Dual Trust → Business Silks → bằng chứng → Zero Friction. Agent Less vẫn là điểm mạnh duy nhất; Open Neuralese là lớp ngữ nghĩa đứng sau ba Less. |
| D-ON15-3 | Không được nói: giao tiếp tiềm ẩn gốc giữa các mô hình, chuẩn Neuralese quốc tế, Neuralese tiết kiệm token / chi phí. Có trong `claimsPolicy.forbidden` và test. |
| D-ON15-4 | Open Library = **AI Knowledge & Capability Library**; phục vụ, không sở hữu; giữ đồng ý và quyền của repo nguồn. |
| D-ON15-5 | Một sổ cái chuẩn (`library/manifest.json`) + chỉ mục dẫn xuất; R-ON-8 (một nguồn), R-ON-9 (khi nào một loại được gọi là "có") — chuẩn §3b. |
| D-ON15-6 | Một thứ tự tra cho agent, phát qua khối chung `bizcity:loi-truoc@1` (mẫu `templates/loi-truoc/AGENTS-khoi.md`), không viết lại ở từng repo. |
| D-ON15-7 | AgentLess Skill **không đổi** ở phase này: nó độc lập, v0.1.1 đã dạy đúng đường tra; đổi tên gọi sang "Open Neuralese" cần phát hành mới + dời ghim ở năm skill phễu và growth (Q-ON15-2). |

## 3. Kiểm kê thay đổi xuyên repo

| Repo | PR | Thay đổi | Kiểm |
|---|---|---|---|
| opensilk-growth | [#58](https://github.com/hoanganh8389/opensilk-growth/pull/58) | `openNeuralese`, `openLibrary`, phân loại, giới thiệu, thứ bậc, FAQ, cấm nói, khối `pitch` có mục Open Neuralese + bảng quan hệ, thực thể `open-neuralese` / `open-library`, cụm từ khoá, mô tả + topic hai repo (chưa `sync --apply`), POSITIONING · BRAND · GEO · DISTRIBUTION · STRATEGY · RED-THREAD · profile hai thứ tiếng, `llms.txt`, sửa `silk-inventory` | `npm test` 89/89, sitemap, skills, audit 0 lỗi, retail ok |
| bizcity-platform | PR này | chuẩn 0.1.1-draft (§0b, §3b, R-ON-8/9, thứ tự tra), dòng thứ tự tra trong khối chung AGENTS, doc 35, chỉ mục chuẩn và phase | §6 |
| open-silk | [#731](https://github.com/hoanganh8389/open-silk/pull/731) | dòng dưới H1, đoạn mở đầu, một hàng ở "Where to start", thứ tự tra ở bước 1 cho agent, khối `pitch` / `faq` sinh lại, AGENTS (vị trí, tiêu đề README, khối chung), ARCHITECTURE §7, một dòng ở trang đặc tả nghiệp vụ (khuôn 20 mục và `silk_handoff` giữ nguyên) | link 160 tệp 0 chết, audit 0 lỗi, agents-block ĐẠT, standard-check ĐẠT |
| tracking-open-library | [#35](https://github.com/hoanganh8389/tracking-open-library/pull/35) | README hai thứ tiếng: AI Knowledge & Capability Library, bảng bảy loại; AGENTS luật 15; khối `value` sinh lại | audit 0 lỗi; không đổi mã |
| opensilk-benchmarks | [#39](https://github.com/hoanganh8389/opensilk-benchmarks/pull/39) | `experiments/open-neuralese.json` (ON-0…ON-3, so ON-2 với ON-3, nhánh ON-R, chín chỉ số), test, BENCHMARKS, khối sinh lại | `npm test` 51/51, report --check |
| agentless-skill | — | không đổi (D-ON15-7) | — |

**Thứ tự merge:** growth #58 → PR platform này → open-silk #731, tracking-open-library #35, benchmarks #39 (sau khi growth merge, chạy lại `readme-blocks` theo growth `main` để chắc khối không đổi).

## 4. Bảng điểm độ chín (công bố tách bốn mức)

Kiểm với bizcity-platform `a582b8a` và bizcity.vn ngày 2026-12-15. Không gộp thành một trạng thái.

**Bảy loại tài sản**

| # | Loại | Trạng thái | Adapter chiếu | Chỉ mục trong manifest | Ca kiểm |
|---|---|---|---|---|---|
| 1 | Business Silk | có | `projectSilk` | `_silk/<repo>.json`, `_neuralese-<repo>.json` | ON-C01…C07, ON-D1…D4 (silk self-test) |
| 2 | Function | có | `projectSymbol` | `<lib>/<ver>.json`, `_agent/` | 3488 symbol, 13952 kiểm (phiếu ON-08a) |
| 3 | Contract | một phần | `projectSymbol` (vai CTR); `schema/**` chưa | như function | như function |
| 4 | Framework | kế hoạch | — | — | — |
| 5 | Workflow | kế hoạch | — | — | — |
| 6 | Evidence | kế hoạch | — | `_impact/evidence/` (chưa chiếu) | — |
| 7 | Failure Knowledge | kế hoạch | — | — | — |

**Năng lực**

| Mức | Năng lực |
|---|---|
| có | chiếu Business Silk theo ba mức với ngân sách token, thiếu ngân sách thì báo chứ không cắt quy tắc · chiếu function và symbol hợp đồng từ Open Library · Open Library trả phép chiếu Silk dạng JSON và Markdown, có mục trong llms.txt (bizcity.vn) · AGENTS.md của các kit và AgentLess Skill v0.1.1 dặn agent tra và chiếu trước khi viết |
| thử nghiệm | khối neuralese: tuỳ chọn (concepts, aliases) trong .silk.md; chưa sợi nào có |
| kế hoạch | framework, workflow, evidence, failure knowledge và hợp đồng JSON Schema · bộ câu có nhãn để đo tra Silk (Recall@5, Success@3) |
| bị chặn | benchmark agent có đối chứng giữa tra Silk và tra Neuralese (chưa duyệt ngân sách) |

**Chín chỉ số của đề bài** (thiết kế ở opensilk-benchmarks `experiments/open-neuralese.json`):

| Chỉ số | Hôm nay | Công cụ đếm |
|---|---|---|
| Độ đúng khi tìm | UNKNOWN (chưa có bộ câu có nhãn cho Silk; symbol: `bol_search@5` hit@5 90 % trên 46 ca, khác loại tài sản) | thiếu |
| Tài sản liên quan được lấy | UNKNOWN | thiếu (vết truy xuất) |
| Token ngữ cảnh | tĩnh: L1 = 5 775, L2 = 11 827 token ước lượng trên 11 sợi (MAT-14 §4) | một phần |
| Tổng token của agent | UNKNOWN (không có lượt chạy) | có |
| Thời gian tới kết quả đã kiểm | UNKNOWN | có |
| Giữ quy tắc nghiệp vụ | tĩnh: 64 / 64 quy tắc trong L1 (không phải lượt agent) | một phần |
| Tỉ lệ đạt nghiệm thu | UNKNOWN | có |
| Tỉ lệ dùng lại | UNKNOWN | thiếu |
| Chi phí mỗi việc đã kiểm | UNKNOWN | có |

**Kiểm tay trên bizcity.vn (15/12/2026, 5 câu, không phải bộ đo):** `/agent/silks?q=` trả đúng `pricing.fixed-selling-price` cho "giá bán", "selling price", "pricing", "fixed price"; trả `inventory.stock-transfer`, `inventory.transfer-request` cho "chuyển kho"; **"gia ban" (không dấu) ⇒ NOT_FOUND**. Ghi thành nợ D-ON15-a; không phải số đo độ đúng.

**So tra Silk hiện có với tra Neuralese:** chỉ có số tĩnh — bản gọn Neuralese nhỏ hơn `show essence` khoảng 4 % (5 775 / 6 040), giữ đủ quy tắc ở cả hai. Không có số nào về token của một việc, độ đúng hay chi phí. Tuyên bố tiết kiệm, chính xác hơn hay hơn ai: **không được nói** (R-ON-7, claims của growth).

## 5. Báo cáo nhất quán tài liệu

Cách đo: `audit-readme --all` của growth (nhánh PR #58, messaging mới) đọc README trên **GitHub `main`** của 21 repo trong registry, 15/12/2026. Lỗi `block-*` = khối sinh tự động lệch messaging mới; cảnh báo `positioning-superseded` = README còn câu giới thiệu cũ.

| Nhóm | Repo | Trên `main` hôm nay | Sau PR của phase này |
|---|---|---|---|
| Trong phạm vi | opensilk-growth, open-silk, tracking-open-library, opensilk-benchmarks | khối lệch (value / ecosystem / pitch / faq) | **khớp** (audit từng nhánh PR: 0 lỗi) |
| Trong phạm vi, không đổi | agentless-skill | 0 lỗi (không mang khối value; cảnh báo `skill-brand` có từ trước) | không đổi (D-ON15-7) |
| Sinh lại sau khi growth merge (D-ON15-b) | open-ketoan, open-cake, open-kiot, open-agent, opensilk-agent-kit, opensilk-erp-kit, opensilk-accounting-kit, opensilk-crm-kit, opensilk-skills, clone-everything, excel-to-anything, screenshot-to-anything, html-to-anything, vibe-to-production, awesome-ke-toan | khối `value` (+ `ecosystem` / `faq` / `footer`) lệch | chưa làm — một lệnh mỗi repo: `node <growth>/automation/readme-blocks/run.mjs --repo <tên> --dir <repo> --write` |
| Không mang khối | opensilk-pilot | 0 lỗi | — |

Ngoài khối README:

| Bề mặt | Nhất quán? | Ghi chú |
|---|---|---|
| Câu phân loại, giới thiệu (growth messaging ↔ POSITIONING ↔ BRAND ↔ STRATEGY ↔ RED-THREAD ↔ profile ↔ llms.txt) | khớp trên nhánh #58 | test `positioning`, `open-neuralese` giữ |
| Trạng thái bảy loại (chuẩn §3/§3b ↔ growth `openNeuralese.assetTypes` ↔ README open-silk ↔ README Open Library ↔ ARCHITECTURE §7) | khớp | growth ghi `checkedCommit` `a582b8a`; đổi trạng thái phải đổi ở chuẩn trước |
| Thứ tự tra của agent (chuẩn §3b ↔ khối chung AGENTS ↔ README open-silk bước 1) | khớp | khối chung đồng bộ cho open-silk, platform, Starter; repo khác ở lần đồng bộ kế tiếp (D-ON15-g) |
| Mô tả + topic GitHub | chưa | `sync` chạy thử: open-silk, tracking-open-library có thay đổi; chưa `--apply` (D-ON15-d) |
| Website `/open-silk/` | **không** | dữ liệu open-hub sinh từ growth ngày 07/12 (D-ON15-c) |
| CLAUDE.md cấp người dùng, skill `opensilk-voice` | **không** | còn câu giới thiệu cũ (D-ON15-h) |

## 6. Bằng chứng kiểm

| Repo | Lệnh | Kết quả |
|---|---|---|
| opensilk-growth (nhánh PR) | `npm test` · `sitemap --check` · `validate-skills` · `audit-readme --repo opensilk-growth` · retail checks | 89 / 89 · up to date · ok · 0 lỗi · ok |
| bizcity-platform (nhánh PR) | 50 lệnh của `npm test` chạy từng lệnh · `silk.mjs --self-test` · `standard-check` · `agents-block --repo .`, `--repo templates/business-app-starter` | PASS 50 / 50 · ĐẠT 137 ca · ĐẠT (0 phát hiện) · ĐẠT (đã đồng bộ) |
| open-silk (nhánh PR) | `kiem-lien-ket` · growth `audit-readme --repo open-silk` · `agents-block --repo .` · `standard-check --repo .` | 160 tệp 0 chết · 0 lỗi · ĐẠT · ĐẠT (0 chặn). `pnpm test` không chạy (chỉ tài liệu); CI GitHub của repo không chạy (billing) |
| tracking-open-library (nhánh PR) | growth `audit-readme` | 0 lỗi; PHP test không chạy (không đổi mã) |
| opensilk-benchmarks (nhánh PR) | `npm test` · `report --check` · growth `audit-readme` | 51 / 51 · up to date · 0 lỗi |

## 7. Nợ còn lại

| Mã | Việc | Chặn bởi |
|---|---|---|
| D-ON15-a | Tra Silk không dấu tiếng Việt ("gia ban") trả NOT_FOUND | thêm chuẩn hoá bỏ dấu vào `findLibrary` / `TOL_Agent` + ca kiểm (C10 của MAT-14) |
| D-ON15-b | Sinh lại khối README ở các repo còn lại của registry sau khi growth merge (§5) | merge growth #58 |
| D-ON15-c | Website `/open-silk/`: `node tools/sync-open-silk.mjs --growth <growth> --ketoan <open-ketoan>` ở open-hub, thêm mục Open Neuralese vào trang, chủ triển khai | merge growth #58; open-hub là repo riêng tư |
| D-ON15-d | `npm run sync -- --apply` cho mô tả + topic open-silk, tracking-open-library | chủ duyệt |
| D-ON15-e | Adapter `framework`, `workflow`, `evidence`, `failure-knowledge`, hợp đồng `schema/**` (ON-08b) | việc kỹ thuật MAT-14 |
| D-ON15-f | Benchmark ON-07: vết truy xuất trong harness, bộ câu có nhãn ON-R, workload có ca kiểm ánh xạ quy tắc, ngân sách | chủ duyệt ngân sách (Q-ON-2) |
| D-ON15-g | Khối chung AGENTS mới tới repo khác (open-ketoan, kit) ở lần đồng bộ kế tiếp; kit ghim commit platform | dời ghim bốn kit sau khi PR này merge |
| D-ON15-h | CLAUDE.md cấp người dùng (R-OPENSILK-VOICE) và skill `opensilk-voice` còn câu giới thiệu cũ | chủ sửa (tệp riêng của chủ) |
| D-ON15-i | Chuẩn `open_neuralese@1` chưa có dòng trong `docs/standard/standards.json` | thêm khi chuẩn lên mức đề xuất |

## 8. Câu hỏi cho chủ

| Mã | Câu | Đề xuất |
|---|---|---|
| Q-ON15-1 | Duyệt câu phân loại và câu giới thiệu ở D-ON15-1 (hai thứ tiếng)? | ✅ chủ duyệt 2026-12-15 ("is key point"); growth #58 đã merge (55d7e46) |
| Q-ON15-2 | Đổi `references/knowledge.md` của AgentLess sang tên "Open Neuralese" (phát hành v0.1.2 + dời ghim năm skill)? | chưa; gộp vào lần phát hành AgentLess kế tiếp |
| Q-ON15-3 | Chạy `sync --apply` mô tả + topic GitHub? | sau khi growth merge |
| Q-ON15-4 | Cập nhật website `/open-silk/` ở đợt này hay đợt sau? | đợt sau, cùng lần triển khai open-hub kế tiếp |

## 9. Nhật ký

- **15/12/2026 chiều:** ON-POS — kiểm kê sáu repo; growth #58, open-silk #731, tracking-open-library #35, benchmarks #39, PR platform này; sửa `silk-inventory`; kiểm tay `/agent/silks` trên bizcity.vn. <!-- [2026-12-15 05:52 PM Johnny Chu - Chu Hoàng Anh] MAT-15 ON-POS -->
