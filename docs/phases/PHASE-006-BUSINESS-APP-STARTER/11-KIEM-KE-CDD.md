# Kiểm kê và nền — Canon-Driven Development

<!-- [2026-12-13 02:37 AM Johnny Chu - Chu Hoàng Anh] BAS-10 — kiểm kê trên origin/main từng repo, trước khi sửa -->

> Đọc trên `origin/main` ngày 2026-12-13. Nguồn yêu cầu: `BIZCITY-CANON-DRIVEN-DEVELOPMENT.md` của chủ dự án (không chép vào repo). `EXISTING` có sẵn, dùng nguyên · `EXTEND` mở rộng tệp đang có · `GAP` thiếu · `BLOCKED` chưa làm được.

## 1. Thứ đã có và cách dùng

| Yêu cầu | Hiện trạng | Xếp loại |
|---|---|---|
| Canon chung, bản đồ chuẩn, Core First, Core Admission A / B / C | `docs/canon/`, `docs/standard/README.md`, `BIZCITY-CORE-FIRST-v1.md` | EXISTING |
| Lối INIT duy nhất | `opensilk.mjs starter` ở bốn kit (một bản mã giống nhau) + skill `opensilk-init` | EXTEND |
| Mẫu BUSINESS-SPEC, CAPABILITY-MAP, ACCEPTANCE, AGENTS, mẫu PR | `templates/business-app-starter/` | EXISTING |
| Mẫu kiến trúc, mô hình nghiệp vụ, CONTRIBUTING, manifest app | không có | GAP ⇒ BAS-09 |
| `00-CANON` của mẫu trỏ canon chung | thiếu, nên app vừa INIT đã KHÔNG ĐẠT SC-STD-1 | GAP ⇒ BAS-09 |
| Cổng AGENT-FIT, LIBRARY, EVIDENCE, LCQ | SC-STD-4, SC-CLL-MAP, `verification-run-check`, `code-quality-check` | EXISTING |
| Cổng INIT, ARCH | `standard-check` chưa kiểm | EXTEND ⇒ SC-STD-6, SC-STD-7 |
| Framework Utilization | chưa có | EXTEND `capability-check` |
| Điểm, registry, runtime, generator mới | không tạo | — |
| CI bắt buộc | GitHub Actions khoá vì billing, job không chạy | BLOCKED (chủ tài khoản) |
| Nâng cổng lên enforced | cần chủ duyệt (Q-BAS-5) | BLOCKED (chủ dự án) |

## 2. Nền từng repo (trước retrofit)

| Repo | SHA | Lõi ghim | standard-check | Thiếu so với khuôn |
|---|---|---|---|---|
| open-ketoan | `921a2078` | beta.21 | S2, 0 chặn, 5 cảnh báo | DOMAIN-MODEL, BUSINESS-SPEC, CAPABILITY-MAP, ACCEPTANCE (nhiều ô có tài liệu tương đương, chưa ánh xạ) |
| open-cake | `6cec7e30` | beta.10 | S2, 0 chặn, 6 cảnh báo | như trên + ARCHITECTURE (có `10…90-*.md`, thiếu trang đầu) |
| open-kiot | `122e32ea` | beta.10 | S2, 0 chặn, 7 cảnh báo | như trên; SC-STD-7 `module-bypass` 5 chỗ ở `modules/ban-hang/module.ts` |
| opensilk-pilot | `e8b9bf81` | beta.20 | **3 chặn**, 4 cảnh báo | manifest, liên kết canon, ARCHITECTURE, DOMAIN-MODEL, CONTRIBUTING |
| open-silk | `9ca80828` | (lõi) | S1 | không áp khuôn app |
| bizcity-open-setup | `3dd166e1` | — | — | N/A: Python, không dùng gói lõi |

## 3. Số đo Utilization lúc nền

| Repo | Dùng lại có bằng chứng / có sẵn phù hợp | Đọc thế nào |
|---|---|---|
| opensilk-pilot | 8 / 8 | chưa đáng tin: hai hàng cùng trỏ `transferDocumentSchema`, năm hàng C là nhu cầu kit tự sinh không thuộc bài toán. Rà lại ở BAS-11 |
| open-ketoan, open-cake, open-kiot | chưa đo | chưa có CAPABILITY-MAP |

## 4. Chỗ lệch tìm thấy

1. open-ketoan, open-cake, open-kiot: `docs/00-CANON.md` còn trỏ canon ở open-hub; nguồn hiện tại là `bizcity-platform/docs/canon/`.
2. open-cake, open-kiot ghim lõi beta.10, kém bản của kit (beta.22) mười hai bản. Nâng lõi là việc riêng, không gộp vào retrofit tài liệu.
3. `BAS-08` trùng mã giữa hai repo: giữ cho open-silk.

## 5. Sau retrofit

<!-- [2026-12-13 02:59 AM Johnny Chu - Chu Hoàng Anh] BAS-12 — đo lại trên origin/main sau khi merge -->

`capability-check --utilization --repos …` và `standard-check` trên bản đã merge:

| Repo | HEAD | Lõi ghim | Khuôn | standard-check | Dùng lại có bằng chứng / có sẵn phù hợp | Chưa chứng minh | Có ở lõi mà tự viết | Chưa có ở lõi | Nghiệp vụ | Loại | Chưa quyết |
|---|---|---|---|---|---|---|---|---|---|---|---|
| open-ketoan | `df5c0570` | beta.21 | 7 / 7 | 0 chặn, 5 → 0 cảnh báo | 0 / 16 | 16 | 0 | 0 | 2 | 1 | 0 |
| open-cake | `66dd2df9` | beta.10 | 7 / 7 | 0 chặn, 6 → 0 | 0 / 8 | 8 | 0 | 0 | 1 | 0 | 1 |
| open-kiot | `0959b821` | beta.10 | 7 / 7 | 0 chặn, 7 → 1 | 0 / 9 | 9 | 0 | 0 | 1 | 0 | 2 |
| opensilk-pilot | `84d224de` | beta.22 | 7 / 7 | 3 → 0 chặn, 2 cảnh báo | **8 / 11 (72.7 %)** | 1 | 2 | 1 | 1 | 1 | 0 |

**Đọc thế nào.** `0 / N` không phải "không dùng lõi": ba repo import các năng lực đó, nhưng chưa có lượt nghiệm thu ghi bằng Evidence Ledger. Cột "có ở lõi mà tự viết" = 0 ở ba repo nghĩa là **chưa rà**, vì bản đồ nền chỉ rút từ import. Không so bốn repo với nhau bằng con số này.

## 6. Repo không áp khuôn app

Quét `package.json` gốc của 45 repo không lưu trữ (2026-12-13): chỉ bốn repo trên ghim gói `@bizcity/*`.

| Nhóm | Repo | Vì sao |
|---|---|---|
| Lõi và điều phối | open-silk, bizcity-platform | là nguồn của lõi và của chuẩn |
| Kit, skill, đo, phân phối | bốn kit, opensilk-skills, opensilk-benchmarks, opensilk-growth, clone-everything, excel / html / screenshot-to-anything, vibe-to-production, agentless-skill, open-agent | công cụ, không phải app nghiệp vụ |
| App mẫu nằm trong repo công cụ | excel-to-anything `examples/quotation` (0.7.0), screenshot-to-anything `examples/{quotation,inventory}` (0.7.8), vibe-to-production `examples/order-desk-opensilk` (beta.10) | bản minh hoạ ghim lõi cũ, không phải repo nghiệp vụ; nâng lõi là việc riêng |
| Danh mục, tài liệu | awesome-ke-toan và repo chỉ có tài liệu | không có mã app |
| Runtime khác | bizcity-open-setup (Python), zalo-hub (Node, không dùng gói lõi), bizcity-fb-bridge (Go), các repo PHP / WordPress | không ép đổi runtime |

Lối INIT của các công cụ: excel-to-anything và screenshot-to-anything → skill Clone Everything → kit (`plan → fetch → starter`). html-to-anything chạy trang có sẵn và agentless-skill chọn cách làm, cả hai không sinh repo nghiệp vụ.

## 7. Chờ chủ dự án

1. Mở khoá billing GitHub Actions; tới lúc đó mọi bằng chứng là LOCAL_ONLY.
2. Nâng SC-STD-6 / SC-STD-7 từ cảnh báo lên bắt buộc (Q-BAS-5). Đề xuất: SC-STD-6 cho repo mới trước; SC-STD-7 sau khi open-kiot trả nợ 5 chỗ.
3. open-cake, open-kiot: chuyển sang Universal App Runner và nâng lõi từ beta.10. Đổi runtime nên cần phase riêng ở từng repo.
4. Lõi: phạm vi chi nhánh chưa được gán từ người dùng (pilot obs-0005), cần ca Core Admission.
5. opensilk-pilot: cổng LCQ chặn sẵn từ lần đổi tên repo (0 phát hiện, lệch dấu vân tay chính sách); lập lại nền cần chủ duyệt.
6. open-cake: `SC-CAKE-WEB-1` trượt sẵn trên main vì màn web import `@bizcity/web-shell`; quyết sửa luật hay sửa mã.
