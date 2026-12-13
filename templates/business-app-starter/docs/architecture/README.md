# Kiến trúc — <tên app>

<!-- [2026-12-13 02:33 AM Johnny Chu - Chu Hoàng Anh] BAS-09 — khung kiến trúc, mô hình nghiệp vụ, hướng dẫn đóng góp cho repo nghiệp vụ -->

> Chỉ ghi phần **riêng của app**. Lớp, thư mục, luật chung: [APP-SKELETON](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/standard/BIZCITY-APP-SKELETON-v1.md) · [Lean Dual Trust](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/canon/LEAN-DUAL-TRUST-CANON.md). Không vẽ lại.

## 1. Một runtime, bốn lớp

App chạy trên **một** Universal App Runner (`@bizcity/server`). Phụ thuộc đi một chiều: app → module → SDK công khai của lõi.

| Lớp | Ở đâu trong repo | Giữ gì |
|---|---|---|
| Lõi OpenSilk | `package.json` (gói phát hành, ghim bản) | khởi động, đăng nhập, quyền, chứng từ, sự kiện, CSDL, bằng chứng |
| Module | `modules/<key>/` | nghiệp vụ, qua `@bizcity/module-sdk` |
| App | `main.mjs`, `modules.mjs`, `ops.mjs` | lắp ráp, cấu hình; không chứa luật nghiệp vụ |
| App khác (vd Open-Kế toán) | hợp đồng, API | <gửi / nhận gì> |

## 2. Không được làm

- Dựng máy chủ HTTP hoặc runtime thứ hai.
- Chép mã lõi vào repo, hoặc import `@bizcity/*/src`, `dist`, `internal`.
- Để module đi vòng SDK, tắt RLS, hoặc đọc CSDL của app khác.
- Ghi thẳng bảng sổ kế toán (`ledger_*`, `accounting_events`).

Máy quét cú pháp các điều trên (`standard-check --repo`, SC-STD-7). Viết lại thứ lõi đã có thì máy không chắc bắt được: người duyệt đối chiếu `docs/CAPABILITY-MAP.md`.

## 3. Ranh giới tin cậy và dữ liệu

| Câu hỏi | Trả lời |
|---|---|
| Phạm vi dữ liệu: đơn vị (tenant) / site / chi nhánh / sổ. Sổ là pháp nhân, **không suy từ tenant** | |
| Ai được ghi, lớp nào chặn (quyền, RLS, ràng buộc CSDL) | |
| Dữ liệu từ ngoài vào qua cửa nào, kiểm gì trước khi nhận | |
| Gửi lặp, gửi lỗi giữa chừng thì sao (khoá chống lặp, hàng chờ) | |
| Migration: ai chạy, có lùi được không, sao lưu trước khi nâng | |

## 4. Khuôn tài liệu của repo này

Bảng máy đọc (SC-STD-6). Repo đã có tài liệu tương đương thì **sửa đường dẫn ở đây**, không tạo bản thứ hai. Ô không dùng ghi `NOT_APPLICABLE` kèm lý do.

<!-- bizcity:skeleton@1 — bảng ánh xạ khuôn; giữ hai dấu, sửa đường dẫn -->
| Ô khuôn | Tệp thật | Ghi chú |
|---|---|---|
| CANON | `docs/00-CANON.md` | |
| ARCHITECTURE | `docs/architecture/README.md` | |
| DOMAIN-MODEL | `docs/architecture/DOMAIN-MODEL.md` | |
| BUSINESS-SPEC | `docs/BUSINESS-SPEC.md` | |
| CAPABILITY-MAP | `docs/CAPABILITY-MAP.md` | |
| ACCEPTANCE | `docs/ACCEPTANCE.md` | |
| CONTRIBUTING | `CONTRIBUTING.md` | |
<!-- /bizcity:skeleton -->
