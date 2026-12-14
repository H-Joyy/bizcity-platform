# Bảng điểm i18n — sổ tập trung

<!-- Tệp SINH bởi `node tools/i18n-check.mjs board` từ ledger/i18n/<repo>/*.json (bizcity_verification_run@1). Không sửa tay; npm test chạy board --check. -->

Lượt đo mới nhất của từng repo theo chuẩn [`bizcity_i18n@1`](../../docs/standard/BIZCITY-I18N-v1.md) §10. "Phủ" = lời gọi `t()` ÷ (lời gọi `t()` + chữ viết thẳng trên giao diện): số đếm theo mã nguồn, không phải tỉ lệ màn hình đã dịch. Mức 4 cần lượt test VI / EN có bằng chứng, công cụ không tự cấp.

| Repo | Vùng | Lượt | Commit | Cổng | Mức | Phủ % | Gọi `t()` | Chữ JSX | Nhãn khai báo | Chuỗi trong mã | Logic theo chữ | Định dạng riêng | Bộ dịch riêng | Lỗi danh mục |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| open-cake | **toàn repo** | 2026-12-14 (1) | 07fe0dfd | chưa có sổ nợ | 0 | 0 | 0 | 15 | 145 | 433 | 0 | 3 | 1 | 0 |
| open-cake | web | 2026-12-14 (1) | 07fe0dfd | chưa có sổ nợ | 0 | 0 | 0 | 15 | 0 | 0 | 0 | 3 | 1 | 0 |
| open-ketoan | **toàn repo** | 2026-12-14 (1) | f92a8966 | chưa có sổ nợ | 0 | 0 | 0 | 21949 | 7435 | 16573 | 52 | 654 | 0 | 0 |
| open-ketoan | mua-hang | 2026-12-14 (1) | f92a8966 | chưa có sổ nợ | 0 | 0 | 0 | 6584 | 1263 | 2942 | 27 | 297 | 0 | 0 |
| open-ketoan | ban-hang | 2026-12-14 (1) | f92a8966 | chưa có sổ nợ | 0 | 0 | 0 | 501 | 165 | 570 | 1 | 14 | 0 | 0 |
| open-ketoan | ui-kit | 2026-12-14 (1) | f92a8966 | chưa có sổ nợ | 0 | 0 | 0 | 1491 | 531 | 380 | 3 | 53 | 0 | 0 |
| open-kiot | **toàn repo** | 2026-12-14 (1) | f6fb171e | chưa có sổ nợ | 0 | 0 | 0 | 0 | 20 | 26 | 0 | 0 | 0 | 0 |
| open-kiot | web | 2026-12-14 (1) | f6fb171e | chưa có sổ nợ | 0 | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| open-silk | **toàn repo** | 2026-12-14 (1) | 663f935f | chưa có sổ nợ | 2 | 52.1 | 1359 | 636 | 613 | 2821 | 6 | 34 | 0 | 0 |
| open-silk | web-shell | 2026-12-14 (1) | 663f935f | chưa có sổ nợ | 2 | 64.9 | 1357 | 636 | 98 | 292 | 3 | 32 | 0 | 0 |
| open-silk | platform | 2026-12-14 (1) | 663f935f | chưa có sổ nợ | 2 | 0.5 | 2 | 0 | 364 | 1801 | 3 | 1 | 0 | 0 |
| open-silk | contracts | 2026-12-14 (1) | 663f935f | chưa có sổ nợ | 0 | 0 | 0 | 0 | 88 | 481 | 0 | 1 | 0 | 0 |
| open-silk | catalog | 2026-12-14 (1) | 663f935f | chưa có sổ nợ | 0 | 0 | 0 | 0 | 63 | 157 | 0 | 0 | 0 | 0 |
| open-silk | module-sdk | 2026-12-14 (1) | 663f935f | chưa có sổ nợ | 0 | — | 0 | 0 | 0 | 88 | 0 | 0 | 0 | 0 |
