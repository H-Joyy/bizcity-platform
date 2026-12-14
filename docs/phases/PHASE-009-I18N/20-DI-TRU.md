# PHASE-009 · 20 — Di trú không vỡ hành vi

<!-- [2026-12-14 08:35 PM Johnny Chu - Chu Hoàng Anh] I18N-05 — kế hoạch di trú và đo lại. -->

**Nguyên tắc:** mặc định `vi`; mỗi bước, màn tiếng Việt phải giống hệt trước khi sửa. Không có ngày "chuyển hết": nợ cũ trả dần, nợ mới bị chặn.

| Bước | Việc | Repo | Điều kiện vào | Cổng ra | Đường lùi |
|---|---|---|---|---|---|
| M0 | đo, chuẩn nháp, test bất biến | cả ba | — | bộ đo và test đạt | bỏ tệp mới |
| M1 | VFER-013 (ô số), 015, 016, 017, 021: thêm mới, tuỳ chọn | open-silk | chủ chốt Q-I18N-2…4 | test cũ không sửa vẫn đạt; test `todo` VFER-013 chuyển xanh; lane R phát hành | không truyền tham số mới |
| M2 | gắn `I18nProvider locale="vi"` ở gốc app; mặt tiền `useT` cho module; vùng tên dùng chung | open-ketoan | ghim bản lõi có M1 | HTML tiếng Việt không đổi | gỡ provider |
| M3 | đổi 52 điều kiện so theo chữ sang mã | open-ketoan | — | test nghiệp vụ và golden khuyến mại không đổi số | hoàn tác từng PR |
| M4 | **Bán hàng** VI/EN: chữ, định dạng, bốn trạng thái | open-ketoan | M2 | mức 3 | nợ cũ giữ nguyên |
| M5 | chạy bất biến ở Bán hàng: lập, sửa, huỷ, ghi sổ ở `vi` và `en` | open-ketoan | M4 | cùng bút toán, cùng nhật ký ⇒ xét mức 4 | — |
| M6 | VFER-014, 018, 020: nhãn metadata, lỗi, mẫu in; sau đó bật chặn I18N-TEXT-META và TEXT-CODE | open-silk | Q-I18N-1 | màn khai báo `en` không lẫn chữ | thiếu khoá thì dùng `label` |
| M7 | **Mua hàng** theo khuôn của Bán hàng, từng màn | open-ketoan | M3, M4 | mỗi PR giảm nợ | như M4 |
| M8 | open-cake, open-kiot chuyển bộ chữ riêng sang `defineMessages` | hai repo | M1 | bỏ được bộ dịch riêng | giữ tệp cũ tới khi đạt |

M1, M3 độc lập nhau nên chạy song song được. Mua hàng là **baseline** (đo và giữ hành vi), Bán hàng là nơi **chuyển đầu tiên** vì nhỏ hơn và đúng vai conformance.

## Không được làm

- Truyền `en-US` vào ô nhập số trước VFER-013.
- Dịch chữ ở tệp còn điều kiện so theo chữ.
- Thay chuỗi hàng loạt bằng script rồi gộp một PR lớn.
- Để bản `en` do máy dịch mà không ghi là chưa soát.

## Đo lại

```bash
node tools/i18n-check.mjs record --repo ../open-silk      # ghi một lượt vào ledger/i18n
node tools/i18n-check.mjs record --repo ../open-ketoan
node tools/i18n-check.mjs board                            # bảng hiện chênh so với lượt trước
```

Đo trên bản `main` sạch. Repo chưa có `bizcity.i18n.json` thì thêm `--policy ledger/i18n/policies/<repo>.json`. Hai lượt chỉ so được khi cùng chính sách (`config_digest` trong bản ghi).
