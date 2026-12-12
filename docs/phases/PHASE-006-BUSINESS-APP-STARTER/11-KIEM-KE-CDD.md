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
