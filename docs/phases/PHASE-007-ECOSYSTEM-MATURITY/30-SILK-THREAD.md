# 30 · MAT-11 — Silk Thread: kiểm kê, khoảng trống, lộ trình, nghiệm thu

<!-- [2026-12-13 04:58 PM Johnny Chu - Chu Hoàng Anh] MAT-11 — kế hoạch Silk Thread theo đề bài của chủ 2026-12-13. -->

> **Chuẩn:** [`bizcity_silk_thread@1`](../../standard/BIZCITY-SILK-THREAD-v1.md) (nháp) · **Canon:** [SILK-THREAD](../../canon/SILK-THREAD-CANON.md) (đề xuất)
> **Trạng thái:** ◐ — kiểm kê, chuẩn nháp, bộ kiểm, mười sợi nháp. Chưa đưa vào khuôn init, chưa vào Open Library.

## 1. Kiểm kê và khoảng trống (2026-12-13, đọc `origin/main`)

| Cần | Đã có | Thiếu thật | Nguy cơ trùng |
|---|---|---|---|
| Đặc tả, quy tắc, nghiệm thu | khuôn Starter, `khung@1`, phiếu nghiệm thu | — | Silk chép lại quy tắc |
| Dùng lõi theo năng lực | `CAPABILITY-MAP.md`, `capability-check` | không nối tới quy tắc nghiệp vụ, test, lịch sử | **cao nhất** |
| Học năng lực xuyên repo | `capability_learning@1`, adoption | không có nội dung nghiệp vụ | dùng chung khoá, không lập sổ mới |
| Bằng chứng, lỗi | Evidence Ledger, Failure Ledger | — | — |
| Ghi công, đồng ý | Open Agent biên nhận, `open-agent.json` | đồng ý cho tri thức nghiệp vụ | lập trường quyền chia sẻ riêng |
| Tra cứu | thư viện symbol ký số, `library-agent` | tra theo **ý định nghiệp vụ** của một app | index thứ hai cho symbol |
| Truy vết yêu cầu | `excel_traceability@1`, traceability của screenshot-to-anything | chỉ trong một lần sinh app | định mã yêu cầu mới |
| Một tệp nối mọi thứ theo năng lực | **không có** | **đúng chỗ Silk lấp** | — |

Kết luận: chỉ thêm **một loại tệp, một bộ kiểm, một index sinh máy**. Không repo, runtime, database, ledger hay registry mới.

## 2. Trách nhiệm từng repo

| Repo | Vai với Silk | Việc | Khi nào |
|---|---|---|---|
| bizcity-platform | chủ chuẩn | canon, chuẩn, bộ kiểm, khuôn | đợt này |
| open-ketoan | pilot | `docs/silk/` mười sợi nháp; chủ nghiệp vụ duyệt | đợt này (nháp) |
| opensilk-*-kit, opensilk-skills | Native Silk | luật trong `opensilk-init`, chép khuôn, ghim bản platform | sau Q-SILK-2 |
| clone-everything | nguồn `BR-n` / `AT-n` | build sinh sợi từ BusinessSpec | sau Golden Case 2 |
| open-silk | tầng 1, 2 | không đổi lõi; khuôn `templates/item-business-app` thêm một dòng tra Silk | sau Q-SILK-2 |
| open-kiot, open-cake | người dùng lại | Golden Case 3 | sau Golden Case 2 |
| open-agent | ghi công, đồng ý | tệp đồng ý cho `sharing: library` | sau Q-SILK-3 |
| tracking-open-library | hiển thị | trang sợi đã công bố | sau Silk Index |
| opensilk-benchmarks | bằng chứng | nhánh đo Silk (§6) | khi chủ ra lệnh chạy |
| opensilk-growth, agentless-skill | phân phối, định tuyến | không đổi trước khi có số | — |

## 3. Lộ trình và checklist

| Mã | Việc | Nghiệm thu | Trạng thái |
|---|---|---|---|
| MAT-11a | kiểm kê, khoảng trống | bảng §1 | ✔ |
| MAT-11b | canon + chuẩn nháp + khuôn | `standard-check` đạt | ✔ |
| MAT-11c | `tools/silk.mjs` | `--self-test` 15 ca, trong `npm test` | ✔ |
| MAT-11d | Golden Case 1: mười sợi ở open-ketoan | `silk check` 0 phát hiện; trạng thái không vượt bằng chứng | ◐ nháp, chờ người duyệt nghiệp vụ |
| MAT-11e | chủ duyệt Q-SILK-1…5 | câu trả lời ghi ở §5 | ☐ |
| MAT-11f | Native Silk vào khuôn init | repo mới có luật, khuôn, lệnh tra; không thêm bước cho người dùng | ☐ chờ 11e |
| MAT-11g | Golden Case 2: repo mới, một nghiệp vụ thật qua nhiều prompt | §4 | ☐ cần người dùng thật |
| MAT-11h | Golden Case 3: A tạo → B dùng và sửa → C dùng bản sửa | §4 | ☐ sau 11g |
| MAT-11i | Silk Index trong Open Library | chỉ sợi có đồng ý, qua bộ lọc nội dung | ☐ sau Q-SILK-3 |
| MAT-11j | đo bốn nhóm | §6 | ☐ cần lệnh chạy và khoá API |

## 4. Tiêu chí nghiệm thu ba Golden Case

1. **Retrospective:** ≥ 10 sợi; 100 % quy tắc có nguồn; `silk check` đạt; sợi chỉ-đặc-tả ghi `spec-only`; một người nghiệp vụ đọc ≥ 3 sợi và ghi lỗi tìm được.
2. **Native:** ≥ 5 prompt trong đó ≥ 2 lần người dùng sửa nghiệp vụ; sợi phản ánh cả hai lần sửa; người dùng không làm thao tác nào cho Silk; ghi thời gian và token agent dành cho Silk.
3. **Compounding:** ba repo; B và C tra ra sợi bằng `find`; B có cải tiến được A chấp nhận qua PR; ghi công đúng người; có run_id test ở B và C; ghi cả chi phí tra và tích hợp.

## 5. Quyết định của chủ

| Mã | Câu | Kết quả |
|---|---|---|
| Q-SILK-1…5 | [chuẩn §10](../../standard/BIZCITY-SILK-THREAD-v1.md#10-câu-hỏi-mở) | **chờ** |

Đã cho: tự merge từng lát của MAT-11 (chủ, 2026-12-13). Chưa cho: công bố vào Open Library, bắt buộc ở repo khác.

## 6. Đo (thiết kế, chưa chạy)

| Nhóm của đề bài | Ứng với SilkBench |
|---|---|
| A — từ đầu | A `baseline` |
| B — lõi | B `opensilk-core` |
| C — lõi + thư viện | LI-1 / LI-2 (hiện ngoài báo cáo nhóm) |
| D — lõi + thư viện + Silk | **chưa có**: thêm nhánh vào `tools/run.mjs`, `report.mjs`, `results/schema.json` |

Ký tự A–D của đề bài **không** trùng A–E của SilkBench; không đổi nhóm đang có. Đo: token, thời gian, chi phí tra / tạo / sửa sợi / tích hợp, số lần giải thích lại, số lần sửa AI, tỉ lệ qua acceptance, hồi quy. Cùng model, công cụ, đề, nghiệm thu; ≥ 5 lượt đạt mỗi nhánh mới nói về giảm.

Bài đo phải **thật sự cần tri thức nghiệp vụ** (vd điều chuyển có duyệt, shop nhận duyệt, thiếu hàng trả lại, giới hạn xem tồn). Bài MAT-02 đợt 1 cho thấy bài quá nhỏ không đo được gì.

## 7. Nhật ký

- 2026-12-13 04:58 PM — Mở MAT-11: kiểm kê, canon đề xuất, chuẩn nháp, bộ kiểm, khuôn.
