# PHASE-009 — Checklist

<!-- [2026-12-14 08:35 PM Johnny Chu - Chu Hoàng Anh] I18N-00 -->

Ký hiệu: ☐ chưa · 🟡 đang · ✅ xong · ⛔ chờ. "Xong" = có mã hoặc tài liệu, test và bằng chứng trong nhánh; chưa có nghĩa là đã vào `main`.

## Nền: bizcity-platform

| Mã | Việc và điều kiện nghiệm thu | Trạng thái |
|---|---|---|
| I18N-00 | Kiểm toán năm repo, có commit và bằng chứng | ✅ |
| I18N-01 | Chuẩn `bizcity_i18n@1` nháp, ma trận trách nhiệm, bất biến | ✅ |
| I18N-02 | Bộ đo và bánh cóc `i18n-check`: SC-I18N-1…3 | ✅ |
| I18N-03 | Chủ duyệt mockup (đã duyệt 2026-12-14); trả lời Q-I18N-1…6 (chưa) <!-- [2026-12-14 09:30 PM Johnny Chu - Chu Hoàng Anh] I18N-03 — chủ duyệt mockup --> | 🟡 |
| I18N-04 | Baseline bốn repo (có vùng Mua hàng, Bán hàng) vào sổ bằng chứng, bảng điểm sinh | ✅ |
| I18N-05 | Kế hoạch di trú | ✅ |
| I18N-06 | Khối AGENTS dùng chung và starter có luật i18n | ✅ |
| I18N-07 | Đồng bộ khối AGENTS sang các repo bằng `agents-block` sau khi merge | ☐ |
| I18N-08 | Công cụ chuyển chữ `tools/i18n-convert.mjs` ([chuẩn §9b](../../standard/BIZCITY-I18N-v1.md)), SC-I18N-4; thử ở Bán hàng open-ketoan: chữ `vi` không đổi <!-- [2026-12-15 02:00 PM Johnny Chu - Chu Hoàng Anh] I18N-08 --> | ✅ 2026-12-15: thử ở Bán hàng 507 chỗ JSX — máy đổi 68 ở 9 tệp, 44 khoá; hàm dịch thật của lõi cho ra đúng chữ cũ 68 / 68; build web đạt, không lỗi kiểu mới; lượt thử không commit vào open-ketoan |

## Lõi: open-silk

| Mã | Việc và điều kiện nghiệm thu | Trạng thái |
|---|---|---|
| I18N-10 | Test bất biến vi/en trên Postgres và web-shell; chính sách và sổ nợ; hướng dẫn `docs/guides/I18N.md`; sợi `platform.i18n-locale-invariants` | ✅ |
| I18N-11 | VFER-013 ô số đọc theo ngôn ngữ; test `todo` chuyển xanh | ⛔ |
| I18N-12 | VFER-015, 016, 017 đổi ngôn ngữ, danh mục công khai, formatter theo ngữ cảnh | ⛔ |
| I18N-13 | VFER-014, 018, 020 metadata, lỗi, mẫu in | ⛔ |
| I18N-14 | VFER-019 Module SDK; template có danh mục mẫu chạy được | ⛔ |
| I18N-15 | VFER-021 khoá trợ giúp không sinh từ tiêu đề | ⛔ |
| I18N-16 | Lane I chuyển 733 chữ của màn lane I | ☐ |

## App

| Mã | Việc và điều kiện nghiệm thu | Trạng thái |
|---|---|---|
| I18N-20 | open-ketoan: S047-17…S047-22 trong PHASE-047 · 40 | 🟡 |
| I18N-21 | open-cake: bộ chữ riêng sang `defineMessages` | ☐ |
| I18N-22 | open-kiot: bộ chữ riêng sang `defineMessages` | ☐ |
