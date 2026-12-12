# Đóng góp cho <tên app>

<!-- [2026-12-13 02:33 AM Johnny Chu - Chu Hoàng Anh] BAS-09 — khung kiến trúc, mô hình nghiệp vụ, hướng dẫn đóng góp cho repo nghiệp vụ -->

Bạn tự do làm nghiệp vụ mới. Phần không tự đổi: kiến trúc chung, quyền truy cập, sự thật kế toán.

## Chạy thử trên máy

```bash
pnpm install
export DATABASE_URL=postgres://… JWT_SECRET=<ít nhất 16 ký tự ngẫu nhiên>
node ops.mjs migrate && node ops.mjs install && node main.mjs
TEST_DATABASE_URL=postgres://…/postgres npm test
```

Không cần tài khoản, khoá API, gắn sao hay gửi số liệu về đâu để chạy và test.

## Chọn mức việc

| Mức | Ví dụ | Cần gì |
|---|---|---|
| Chỉ tài liệu | sửa chính tả | PR |
| Sửa nhỏ | một lỗi, một màn | test tái hiện lỗi, kiểm vùng bị chạm |
| Nghiệp vụ mới | thêm luồng | `BUSINESS-SPEC` có ví dụ số → `CAPABILITY-MAP` → mã → `ACCEPTANCE` |
| Chạm tiền, quyền, dữ liệu khách, migration, hợp đồng | — | như trên, thêm ca bị từ chối; không tính theo số dòng sửa |

## Các bước

1. Đồng bộ `main`. Nhiều người cùng làm thì giữ chỗ ở `docs/phases/CLAIMS.md` trước khi viết mã: một phạm vi, một người.
2. Đọc phần liên quan trong `AGENTS.md`, `docs/00-CANON.md`, `docs/BUSINESS-SPEC.md`. Không cần đọc cả repo.
3. Tra thư viện trước khi viết thứ dùng lại được; ghi một dòng vào `docs/CAPABILITY-MAP.md`.
4. Viết phần khác biệt. Gặp chỗ chưa rõ về nghiệp vụ thì ghi `BLOCKED` ở đúng dòng và làm phần khác.
5. Chạy test, dán kết quả thật và `run_id` vào PR. `SKIP` không phải đạt. Không sửa số mong đợi cho khớp kết quả.

## Ai duyệt

| Thay đổi | Người duyệt |
|---|---|
| Luật nghiệp vụ, ví dụ có số, quyền | <người làm nghiệp vụ> |
| Tiền, thuế, sổ | <kế toán trưởng> |
| Mã, kiến trúc, ngoại lệ, merge | <người giữ repo> |

Ghi công theo bằng chứng: người góp nghiệp vụ, test, review đều được ghi. Không ghi tên agent hay model.
