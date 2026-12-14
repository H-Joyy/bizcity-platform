# PHASE-010 — OpenSilk Lint

<!-- [2026-12-14 10:18 PM Johnny Chu - Chu Hoàng Anh] LINT-00 — mở phase theo OPENSILK-LINT-STANDARD-v1 của chủ (giao 2026-12-14). -->

> **Trạng thái:** ◐ danh bạ, năm luật, cổng, sổ đo chạy được; cả năm luật ở nấc shadow
> **Áp dụng cho:** bizcity-platform · open-silk · open-ketoan · open-cake · open-kiot
> **Chuẩn:** [`bizcity_lint@1`](../../standard/BIZCITY-LINT-v1.md) (nháp) · **Quyết định:** [ADR-0006](../../adr/ADR-0006-opensilk-lint.md) · **Bảng điểm:** [ledger/lint](../../../ledger/lint/BANG-DIEM.md)

**Kết luận:** mã hiện tại của bốn repo không có phát hiện nào. Đó **không** phải bằng chứng là sạch: LINT-001, 003, 005 gần như không gặp mã thuộc phạm vi, còn LINT-004 an toàn chủ yếu nhờ RLS. Giá trị trước mắt là chặn lỗi mới ngay khi agent viết.

## Kiểm toán: đã có gì, thiếu gì

| Năng lực | Đã có | Lint thêm |
|---|---|---|
| Bánh cóc nợ | `tools/code-quality-check.mjs` | dùng lại `matchDebt`, `approvedExceptions`, `fingerprint` |
| Sổ bằng chứng | `bizcity_verification_run@1` | thêm runner `bizcity-platform/lint` |
| Đưa vào mọi agent | `agents-block`, Starter | một dòng trong khối chung |
| Bài học | Failure Ledger, Silk, Open Library | dẫn tới mã luật, không chép |
| Cô lập đơn vị | RLS ép ở CSDL; open-silk `at16-isolation`, `at17-db-roles` | LINT-004 đọc migration để biết bảng nào được ép |
| Danh bạ luật + vector đúng / sai | chưa có | `schema/lint/` |
| Lớp semantic | chưa có | adapter ALint, tắt mặc định |

Commit đã đọc: bizcity-platform 8f453a74, open-silk acec33a7, open-ketoan (dev) 06960a56, open-cake 2318fb1b, open-kiot 6c300537; LobeHub 0d849bb1; ALint 0.9.1.

## Số đo hiệu chỉnh

- **Mã hiện tại:** 0 phát hiện ở cả bốn repo. open-cake và open-kiot là tập giữ riêng, không xem trước khi viết bộ dò.
- **LINT-001 bản 0.1.0:** 2 phát hiện ở open-ketoan, cả hai báo nhầm (`toBe` kiểm cùng một đối tượng). Đã thành vector tốt và sửa ở 0.2.0.
- **LINT-004 trên open-ketoan trước khi có RLS** (commit 00c964a1): bản 0.1.0 báo 45, bản 0.2.0 báo 37. Trong 37 có **14 báo nhầm, 0 đúng, 23 chưa rõ** vì phải lần tới nơi gọi. Vì vậy luật này **chưa được nâng nấc** và không nên bật chặn ở repo không có RLS.
- **Bỏ sót đã sửa:** tên bảng module `mod_<khoá>.<bảng>` không khớp migration, làm nhiều lệnh ghi của open-ketoan rơi vào nhóm "chưa biết" (84 → 1).
- **Đệm:** open-ketoan 2.161 tệp, nguội 19,7 giây, ấm 2,6 giây trên máy dev.
- **Chỗ dựa của LINT-004** <!-- [2026-12-14 10:35 PM Johnny Chu - Chu Hoàng Anh] LINT-06 -->: ở open-silk, test `lint004-tenant-deny` trên Postgres 16 cho thấy câu sửa / xoá theo khoá của đơn vị khác trúng 0 dòng, dữ liệu không đổi; bỏ RLS thì chính câu đó lọt. `at16-isolation` và `at17-db-roles`: 11 / 11 đạt.
- **Semantic:** chưa gọi model thật lần nào. Adapter đã thử với một model giả trong máy: gọi, đọc kết quả, đệm, sửa một luật chỉ gọi lại luật đó, chặn tệp có bí mật.

Nhãn do người viết luật gán, chưa có người rà độc lập.

Việc theo repo: [CHECKLIST](CHECKLIST.md).
