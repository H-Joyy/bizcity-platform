# PHASE-009 — i18n xuyên suốt OpenSilk

<!-- [2026-12-14 08:35 PM Johnny Chu - Chu Hoàng Anh] I18N-00 — mở phase theo đề bài của chủ 2026-12-14, gắn với open-ketoan PHASE-047 View Framework. -->

> **Trạng thái:** ◐ kiểm toán, chuẩn nháp, bộ đo và baseline xong; chờ chủ chốt Q-I18N-1…6 trước khi đổi hợp đồng gói
> **Áp dụng cho:** open-silk · open-ketoan · bizcity-platform · open-cake · open-kiot
> **Chuẩn:** [`bizcity_i18n@1`](../../standard/BIZCITY-I18N-v1.md) (nháp) · **Bảng điểm:** [ledger/i18n](../../../ledger/i18n/BANG-DIEM.md)

**Kết luận:** lõi đã có đủ bộ dịch, bậc lùi và 1.352 khoá hai ngôn ngữ. Việc còn lại là **dùng nó** và vá các khoảng trống ở kiểm toán §4, không phải dựng framework mới.

| Tệp | Nội dung |
|---|---|
| [10-KIEM-TOAN-NGUON](10-KIEM-TOAN-NGUON.md) | đã có gì, thiếu gì, chưa dùng gì; commit, tệp, bằng chứng |
| [20-DI-TRU](20-DI-TRU.md) | di trú không vỡ hành vi, đường lùi, cách đo lại |
| [CHECKLIST](CHECKLIST.md) | việc theo repo |
| [mockup](mockup/doi-ngon-ngu.html) | đổi ngôn ngữ ở Mua hàng và Bán hàng, dữ liệu mẫu, chủ đã duyệt 2026-12-14 |

Phần riêng của open-ketoan ở PHASE-047 · `100-I18N.md`. Ma trận trách nhiệm và câu hỏi cho chủ ở chuẩn §1, §12.

**Ba Less:** không dựng lại bộ dịch cho từng app; không viết lại "Lưu", "Huỷ", "Chi nhánh" ở từng màn; không phải dò lại vì sao ô số phải giữ kiểu Việt.
