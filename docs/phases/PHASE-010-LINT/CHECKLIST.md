# PHASE-010 — Checklist

<!-- [2026-12-14 10:18 PM Johnny Chu - Chu Hoàng Anh] LINT-00 -->

Ký hiệu: ☐ chưa · 🟡 đang · ✅ xong · ⛔ chờ. "Xong" = có mã hoặc tài liệu, test và bằng chứng trong nhánh; chưa có nghĩa là đã vào `main`.

| Mã | Việc và điều kiện nghiệm thu | Trạng thái |
|---|---|---|
| LINT-00 | Kiểm toán năm repo, LobeHub, ALint; có commit | ✅ |
| LINT-01 | Danh bạ, schema, năm bộ dò, vector, cổng, đệm; SC-LINT-1…4 | ✅ |
| LINT-02 | Quét bốn repo, ghi sổ bằng chứng, bảng điểm sinh | ✅ |
| LINT-03 | Hiệu chỉnh trên mã thật, nhãn, sửa báo nhầm và bỏ sót | ✅ |
| LINT-04 | Adapter ALint; thử đường ống bằng model giả | ✅ |
| LINT-05 | Khối AGENTS dùng chung, Starter có `bizcity.lint.json` | ✅ |
| LINT-06 | open-silk: chính sách, sổ nợ, bọc lệnh, test đơn vị khác sửa / xoá bị từ chối (#718) <!-- [2026-12-14 10:35 PM Johnny Chu - Chu Hoàng Anh] LINT-06 --> | ✅ |
| LINT-07 | open-ketoan: giữ chỗ (#1761), chính sách và sổ nợ (#1762) <!-- [2026-12-14 10:35 PM Johnny Chu - Chu Hoàng Anh] LINT-07 --> | ✅ |
| LINT-08 | open-cake, open-kiot nhận chuẩn khi có người làm tiếp ở repo đó | ☐ |
| LINT-09 | Đồng bộ khối AGENTS: open-silk, open-ketoan xong; open-cake, open-kiot chưa <!-- [2026-12-14 10:35 PM Johnny Chu - Chu Hoàng Anh] LINT-09 --> | 🟡 |
| LINT-12 | App dựng từ khuôn của open-silk có sẵn Lint (open-silk #720): `paths: ["."]`, sổ nợ rỗng không bị chặn khi luật lên bản <!-- [2026-12-14 11:08 PM Johnny Chu - Chu Hoàng Anh] LINT-12 --> | ✅ |
| LINT-13 | LINT-006 no-silent-copy-drift: `copies` trong chính sách, so dấu băm bản đã duyệt, vector 3 xấu / 4 tốt, test đệm và lệch đã duyệt (open-ketoan S047-44, open-silk PHASE-008 SUC-08a) <!-- [2026-12-15 03:40 PM Võ Hoàng] LINT-13 (đóng góp) --> | 🟡 |
| LINT-10 | Lượt semantic thật đầu tiên: chủ chọn provider, cho phép gửi mã, đặt hạn mức | ⛔ |
| LINT-11 | Người rà độc lập gán nhãn; đủ điều kiện mới đề nghị nâng nấc | ⛔ |
