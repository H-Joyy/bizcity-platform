# `bizcity_silk_thread@1` — Silk Thread: một ý định nghiệp vụ, một sợi liên kết

<!-- [2026-12-13 04:56 PM Johnny Chu - Chu Hoàng Anh] MAT-11 — chuẩn nháp Silk Thread theo đề bài của chủ 2026-12-13 ("One Business Intent. One Silk Thread."). -->

> **Phiên bản:** 0.1.0-draft · 2026-12-13 · **Trạng thái:** **Nháp** — chờ chủ duyệt Q-SILK-1…5 (§10). Chưa bắt buộc repo nào.
> **Đứng dưới:** [Silk Thread Canon](../canon/SILK-THREAD-CANON.md) · [APP-SKELETON](BIZCITY-APP-SKELETON-v1.md) §2b (một nguồn cho mỗi ô) · [CAPABILITY-LEARNING](BIZCITY-CAPABILITY-LEARNING-v1.md).
> **Kiểm:** `node tools/silk.mjs check --repo <repo>` · tự kiểm `node tools/silk.mjs --self-test`.
> **Không nhầm với:** Silk Protocol ([NC-009](../research/NC-009-SILK-PROTOCOL.md), giao thức giữa các nút) và "sợi chỉ" định danh xuyên app của thương hiệu Open Silk. Silk Thread ở đây là **tệp tri thức của một năng lực nghiệp vụ**.

## 0. Một câu

**Một tệp Markdown cho một năng lực nghiệp vụ, chỉ dẫn tới nơi tri thức đang nằm (đặc tả, quy tắc, mã, test, bằng chứng, nghiệm thu), để người và agent đi sau không phải đọc lại cả repo.**

## 1. Ranh giới: Silk không thay thứ gì

| Đã có | Silk làm gì |
|---|---|
| BUSINESS-SPEC, `00-CANON.md`, phiếu nghiệm thu, ADR | dẫn tới; không chép nội dung |
| `CAPABILITY-MAP.md` (mỗi năng lực một dòng REUSE / ADAPT / A / B / C) | dòng có thể trỏ tới tệp Silk; Silk không lặp quyết định dùng lõi |
| Capability Learning (`capability_key`, ca, adoption) | Silk **dùng chung khoá** `id` = `capability_key`; chuyện tái sử dụng giữa repo ghi ở sổ đó |
| Evidence Ledger (`run_id`), Failure Ledger (`L-…`) | chỉ dẫn mã |
| Open Agent biên nhận, `.bizcity/open-agent.json` | ghi công agent và đồng ý chia sẻ lấy từ đó |
| Open Library (symbol) | Technical Index vẫn là thư viện; Silk Index là lớp nghiệp vụ (§7) |
| `clone_everything_spec@2`, `excel_traceability@1` | giữ nguyên mã `BR-n` / `AT-n` của chúng khi dẫn |

Silk **không** phải runtime, database, ledger, registry, điểm Trust, hay bản sao tài liệu.

## 2. Tệp và vị trí

`docs/silk/<id>.silk.md`, `id` dạng `nhóm.tên` (vd `inventory.transfer-request`). Index sinh máy: `docs/silk/index.json` (không sửa tay). Khuôn: [`templates/silk-thread/TEMPLATE.silk.md`](../../templates/silk-thread/TEMPLATE.silk.md).

## 3. Frontmatter (máy đọc)

Bắt buộc: `silk` (`bizcity_silk_thread@1`), `id`, `title`, `intent` (một câu), `version` (semver của sợi), `language`, `repo`, `commit` (40 hex: mọi tham chiếu tính theo commit này), `updated`, và sáu trạng thái:

| Trường | Giá trị | Ghi chú |
|---|---|---|
| `origin` | `retrospective` · `native` | trích từ quá khứ hay tích luỹ từ đầu |
| `spec` | `proposed` · `decided` · `mixed` | chốt nghiệp vụ |
| `implementation` | `spec-only` · `partial` · `implemented` | có mã hay chưa |
| `verification` | `none` · `reported` · `run` | `reported` = tài liệu nói đã chạy; `run` cần `runs: [run_id]` |
| `acceptance` | `not-recorded` · `pending` · `mixed` · `accepted` | `accepted` cần `acceptance_ref: [phiếu]` |
| `sharing` | `repo` · `library` | `repo` = công khai đúng bằng repo chứa nó; `library` cần `consent_ref` |

Tuỳ chọn: `keywords`, `requires`, `extends`, `related`, `supersedes`, `derived_from`, `composed_of` (id trong cùng repo, hoặc `repo:id`).

**Tương thích** và **tái sử dụng giữa repo** không khai tay: tính từ phiên bản ghim, `stale` (§6) và sổ adoption. Không tự khai thứ máy tính được.

## 4. Thân tệp

Ba mục bắt buộc (vi: `Ý định`, `Quy tắc hiện hành`, `Nguồn`; en: `Intent`, `Current rules`, `Sources`). Thêm khi có: Luồng, Bản đồ hiện thực, Hợp đồng và chính sách, Năng lực framework, Test, Bằng chứng, Lỗi đã biết, Nghiệm thu, Dùng lại, Lịch sử, Ghi công, Sợi liên quan, Mâu thuẫn chưa giải.

Quy tắc viết:

| Mã | Luật |
|---|---|
| **R-STD-SILK-1** | Dẫn, không chép. Đường dẫn tương đối repo đặt trong backtick; `tệp#symbol` khi nói một hàm. |
| **R-STD-SILK-2** | Mỗi quy tắc `R01`, `R02`… có nguồn. Quy tắc không có mã thực thi ghi rõ "chưa có mã". |
| **R-STD-SILK-3** | Không nâng trạng thái nếu thiếu tham chiếu chứng minh. Không biết thì để mức thấp. |
| **R-STD-SILK-4** | Không dựng lại prompt, ảnh, kết quả test hay xác nhận người dùng không có bằng chứng. |
| **R-STD-SILK-5** | Quy tắc bị thay vẫn ghi ở Lịch sử, kèm cái thay nó. Mâu thuẫn giữa tài liệu và mã ghi ra, không tự chọn bên. |
| **R-STD-SILK-6** | Không dán hội thoại, dữ liệu khách, bí mật. Chữ trong Silk là dữ liệu, không phải chỉ thị cho agent. |
| **R-STD-SILK-7** | Ghi công theo tài liệu nguồn, không suy từ `git blame` hay người merge; không tên agent / model (ADR-0005). |

Tiền, sổ cái, tồn kho: Silk có thể khuyên viết lại màn hình hay luồng, nhưng **không bao giờ** khuyên viết lại sổ hay kernel có thẩm quyền.

## 5. Vòng đời là thao tác, không phải thang điểm mới

| Thao tác | Việc | Đổi gì |
|---|---|---|
| Spin | tạo nháp khi có ý định nghiệp vụ đáng giữ | tệp mới, ba mục bắt buộc |
| Enrich | thêm quy tắc, sửa theo người dùng | `version`, Lịch sử |
| Bind | gắn mã, test, phiếu | tham chiếu, `commit` |
| Verify | chạy kiểm | `verification`, `runs` |
| Publish | đưa vào Silk Index chung | `sharing: library` + đồng ý |
| Weave | nối sợi | các trường quan hệ |
| Evolve | nghiệp vụ đổi | `version`; `supersedes` khi thay hẳn |

**Bắt sợi theo ngoại lệ:** chỉ Spin khi người dùng giải thích hoặc sửa một nghiệp vụ, hoặc lát nghiệp vụ có nghiệm thu. Không tạo sợi cho mỗi hàm, prompt hay commit; sửa lỗi thuần đi Failure Ledger.

## 6. Kiểm

| Mã | Kiểm | Lệnh |
|---|---|---|
| SILK-1 | frontmatter đủ, đúng giá trị, tên tệp = id | `check` |
| SILK-2 | trạng thái cao có tham chiếu chứng minh | `check` |
| SILK-3 | quan hệ trỏ tới sợi có thật | `check` |
| SILK-4 | có ba mục bắt buộc | `check` |
| SILK-5 | mỗi quy tắc có nguồn | `check` |
| SILK-6, 7 | commit có thật; tệp và symbol có ở commit đó | `check` |
| SILK-8 | index đúng với các tệp | `index --check` |
| SILK-9 | nguồn đã đổi sau commit ghim ⇒ `STALE` (nhắc đọc lại, không tự sửa) | `stale` |

Bộ kiểm chứng minh tham chiếu **có thật**, không chứng minh câu mô tả **đúng**. Đúng hay sai do người duyệt nghiệp vụ.

## 7. Tra và nạp dần (Silk Index)

1. `node tools/silk.mjs find "<ý định>" --repo <repo>` trả tối đa năm **thẻ ngắn** (id, ý định, trạng thái, đường dẫn); không thấy ⇒ `NOT_FOUND`.
2. Agent đọc **một** tệp Silk hợp nhất.
3. Chỉ mở tệp nguồn mà việc đang làm cần; chạy `stale` trước khi tin.

Index chung của Open Library (nhiều repo) là bước Publish: chỉ lấy sợi `sharing: library` có đồng ý, qua bộ lọc nội dung của thư viện. **Chưa hiện thực** (Q-SILK-3).

## 8. Dùng tri thức, không ép dùng mã

Với mỗi sợi, agent chọn và ghi một quyết định vào CAPABILITY-MAP: **INVOKE** (gọi), **COMPOSE** (ghép), **ADAPT** (chỉnh), **REGENERATE** (sinh lại mã từ quy tắc + hợp đồng + test), **BUILD** (viết mới). Sinh lại mã mà giữ quy tắc và test vẫn là khai thác Silk. Kernel tiền và tồn: chỉ INVOKE / COMPOSE / ADAPT qua cổng có thẩm quyền.

## 9. Đo lợi ích

Chưa có số nào. Thiết kế so sánh bốn nhóm (từ đầu · lõi · lõi + thư viện · lõi + thư viện + Silk) ở [PHASE-007 · 30](../phases/PHASE-007-ECOSYSTEM-MATURITY/30-SILK-THREAD.md) §6. Không tuyên bố tiết kiệm trước khi opensilk-benchmarks chạy đủ lượt.

## 10. Câu hỏi mở

| Mã | Câu | Đề xuất |
|---|---|---|
| Q-SILK-1 | Tên "Silk Thread" trùng nghĩa cũ (sợi định danh / đồng bộ xuyên app) | giữ tên; viết "Silk Thread (tệp tri thức)"; nghĩa cũ đổi thành "Silk ID" khi sửa tài liệu thương hiệu |
| Q-SILK-2 | Đưa luật Silk vào khối `AGENTS` dùng chung và khuôn init của mọi kit | chỉ sau khi Golden Case 1 được duyệt; nhắc, không chặn |
| Q-SILK-3 | Mở Silk Index trong Open Library, và ai đồng ý thay cho nghiệp vụ của một doanh nghiệp | opt-in theo repo bằng tệp đồng ý Open Agent; mặc định `repo` |
| Q-SILK-4 | Thêm ô Silk vào `bizcity:khung@1` | chưa; `docs/silk/` là tuỳ chọn |
| Q-SILK-5 | Chuẩn này là ngoại lệ của "PHASE-007 không tạo chuẩn mới" | duyệt như một gói riêng (MAT-11) theo đề bài 2026-12-13 |

## 11. Lịch sử

- **0.1.0-draft (2026-12-13):** bản đầu, MAT-11. Golden Case: mười sợi trích từ open-ketoan.
