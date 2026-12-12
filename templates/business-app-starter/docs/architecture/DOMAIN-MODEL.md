# Mô hình nghiệp vụ — <tên app>

<!-- [2026-12-13 02:33 AM Johnny Chu - Chu Hoàng Anh] BAS-09 — khung kiến trúc, mô hình nghiệp vụ, hướng dẫn đóng góp cho repo nghiệp vụ -->

> Agent điền từ `docs/BUSINESS-SPEC.md`, người làm nghiệp vụ duyệt. Luật tiền, thuế, giá vốn chưa được người có thẩm quyền duyệt: ghi `BLOCKED`, không tự suy.

## 1. Thực thể

Định danh là ID bất biến; **mã đổi được, ID thì không**. Dữ liệu nguồn tách khỏi bản chiếu.

| Thực thể | ID (ai cấp, dạng gì) | Mã hiển thị | Chủ dữ liệu | Nguồn / bản chiếu |
|---|---|---|---|---|
| <vd: phiếu chuyển> | <ULID, app cấp> | <số phiếu> | <app này> | <nguồn> |

## 2. Trạng thái

Mỗi dòng là một lần chuyển **được phép**. Không có trong bảng thì phải bị từ chối.

| Từ | Sang | Ai làm | Điều kiện | Tác động kèm theo |
|---|---|---|---|---|
| <vd: nháp> | <đã xuất> | <thủ kho nơi xuất> | <đủ hàng> | <phát chứng từ xuất> |

## 3. Bất biến

Điều luôn đúng, kể cả khi lỗi giữa chừng. Mã giữ ổn định để test dẫn lại.

| Mã | Bất biến | Nơi chặn | Phép thử |
|---|---|---|---|
| INV-1 | <vd: tổng hàng hai nơi + đang đi đường không đổi> | <mã, ràng buộc CSDL> | <tên test> |

## 4. Giao dịch, chống lặp, lịch sử

- Trong cùng một giao dịch: <những bảng nào>.
- Khoá chống lặp: <lấy từ đâu>.
- Sửa / huỷ: <bút toán đảo, phiên bản mới…>; lịch sử đã được tham chiếu thì không xoá.
