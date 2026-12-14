# PHASE-009 · 10 — Kiểm toán nguồn i18n

<!-- [2026-12-14 08:35 PM Johnny Chu - Chu Hoàng Anh] I18N-01 — kiểm toán trên origin/main ngày 2026-12-14. -->

| Repo | Commit đã đọc |
|---|---|
| open-silk | `663f935f249814028510d857c5067fe0128f02b1` |
| open-ketoan | `f92a8966af66814165e25e0701e4394f4fbcb47d` |
| bizcity-platform | `f417a07169230ce713a22f73fabc97801f18850e` |
| open-cake | `07fe0dfd6af2af8d5cfe3195be9d3bce8d07b457` |
| open-kiot | `f6fb171e6f7b370f4e62e9a84740b3e1953b9abc` |

## 1. Đã có ở lõi

| Mã | Commit | Năng lực | Tệp | Test |
|---|---|---|---|---|
| KHUNG-I18N-1 | `ed04f9f4` (#255) | `defineMessages`, `t`, `resolveLocale`, `formatDecimal`, `formatDate`, `core.i18n.catalog` | `packages/platform/src/core/i18n.ts` | `platform/test/i18n.test.mjs` 5/5 |
| KHUNG-I18N-2 | `3d3a6d9e` (#267) | `I18nProvider`, `useT`, `makeT`, `loadShellCatalog`, vùng tên `shell` | `packages/web-shell/src/{i18n-core.ts,i18n.tsx,shell-messages.ts}` | `web-shell/test/i18n-shell.test.mjs` 8/8 |
| KHUNG-I18N-3 | `f763ab37` (#273) | màn Cài đặt và bộ lọc đã lưu | như trên | như trên |
| VFER-001…008 | `bab47256` (#712) | thành phần View Framework mới lấy chữ qua `t()` | `data-grid`, `list-actions`, `line-grid`, `document-kit`… | test từng thành phần |

Danh mục `shell` có **1.352 khoá**, `vi` và `en` khớp khoá và tham số. Phần View Framework của web-shell còn **1** chuỗi viết thẳng (`form-kit.tsx:130`).

## 2. Có nhưng chưa ai dùng

| Chỗ | Bằng chứng |
|---|---|
| open-ketoan không gắn `I18nProvider`, không gọi `t()` hay `defineMessages` lần nào | `apps/web/src/main.tsx`; bộ đo: 0 lời gọi trên 1.458 tệp |
| open-cake có bộ chữ riêng | `apps/web/src/i18n/index.ts:13`, `packages/ui-kit/src/vi.ts`, test R-WEB-11 |
| open-kiot có tệp chữ riêng | `apps/web/src/i18n/` |
| `resolveLocale` nhận `acceptLanguage` nhưng không chỗ nào truyền vào | chỉ xuất hiện trong `core/i18n.ts` |
| SDK, template, kit, skill, hướng dẫn module không nhắc i18n | tìm toàn văn: 0 kết quả |

open-cake và open-kiot đã gom chữ ra khỏi màn nên dễ chuyển nhất.

## 3. Số đo

Lệnh: `node tools/i18n-check.mjs measure --repo <repo>`.

| Vùng | Gọi `t()` | Chữ JSX | Nhãn khai báo | Chuỗi trong mã | Logic theo chữ | Định dạng riêng |
|---|---:|---:|---:|---:|---:|---:|
| open-silk · web-shell | 1.357 | 636 | 98 | 292 | 3 | 32 |
| open-silk · platform | 2 | 0 | 364 | 1.801 | 3 | 1 |
| open-ketoan · toàn repo | 0 | 21.949 | 7.435 | 16.573 | 52 | 654 |
| open-ketoan · Mua hàng | 0 | 6.584 | 1.263 | 2.942 | 27 | 297 |
| open-ketoan · Bán hàng | 0 | 501 | 165 | 570 | 1 | 14 |
| open-cake · web | 0 | 15 | 0 | 0 | 0 | 3 |
| open-kiot · web | 0 | 0 | 0 | 0 | 0 | 0 |

- 733 trong 734 chữ giao diện còn lại của web-shell nằm ở các màn lane I: Bàn soi, chủ dữ liệu, hộp thư và nguồn đồng bộ, hành trình, trường tuỳ biến.
- Bán hàng nhỏ hơn Mua hàng khoảng 12 lần nên hợp làm nơi chuyển đầu tiên.
- Chữ lặp nhiều ở open-ketoan: "Đóng" 109 tệp, "Chi nhánh" 106, "Trạng thái" 103, "Ghi chú" 94, "Mã hàng" 83. Một vùng tên dùng chung tránh dịch lại hàng trăm lần.

## 4. Khoảng trống

| Mã | Mức | Khoảng trống | Bằng chứng | Hướng |
|---|---|---|---|---|
| GAP-1 | **Nghiêm trọng** | Ô số hiện kiểu Anh nhưng đọc kiểu Việt. Đã chạy: ô hiện `1,234` (một nghìn hai trăm ba mươi tư), người dùng gõ tiếp thì máy đọc ra 1.234, nhỏ đi 1.000 lần | `format.ts` `parseNum`, `form-kit.tsx` `numTyped`; test `todo` VFER-013 đang đỏ | VFER-013. Trước đó **không** truyền `en-US` vào ô số |
| GAP-2 | Cao | Điều kiện so bằng câu đang hiển thị: 52 chỗ ở open-ketoan. `'Trên phiếu'` là giá trị đánh dấu chiết khấu tay trong bộ tính; `'Hàng trả đi'` chọn bút toán để bù trừ | `modules/mua-hang/domain/src/khuyen-mai.ts:117`, `apps/api/src/phan-he/mua-hang/{store.ts:206,tra-chinh-sach.ts:80,posting.ts:448}` | đổi sang mã **trước** khi dịch chữ ở các tệp này |
| GAP-3 | Cao | Nhãn khai báo (cột, trường, menu, trạng thái, báo cáo) không có khoá dịch; màn `en` ra chữ lẫn: `Search mã nhóm…` | `entity/screen.ts`, `core/workflow.ts`, `core/report.ts` | VFER-014 |
| GAP-4 | Cao | Không có nút đổi ngôn ngữ; provider không có `setLocale`; đổi prop `locale` khi không có `call` không có tác dụng; `<html lang>` không đổi | `web-shell/src/i18n.tsx` | VFER-015 |
| GAP-5 | Trung bình | `core.i18n.catalog` đòi `documents:read`, nên màn đăng nhập và người ít quyền không tải được chữ của phân hệ | `core/i18n.ts` | VFER-016 |
| GAP-6 | Trung bình | Formatter không theo ngôn ngữ đang chọn; `'vi-VN'` ghi cứng ở 11 tệp; ngày `en` ở máy chủ khác ở web | `core/i18n.ts` `formatDate`, `web-shell/src/format.ts` `date` | VFER-017, Q-I18N-2, 3 |
| GAP-7 | Trung bình | Câu lỗi và cách sửa chỉ có tiếng Việt | `contracts/src/{errors,remedy}.ts` | VFER-018 |
| GAP-8 | Trung bình | Module SDK và mặt tiền `@ketoan/ui-kit` không có đường i18n cho module | `module-sdk`, `packages/ui-kit` | VFER-019 |
| GAP-9 | Thấp | Báo cáo in ghi cứng `lang="vi"` | `core/report.ts:158` | VFER-020 |
| GAP-10 | Trung bình | Khoá trợ giúp sinh từ tiêu đề đang hiện: dịch tiêu đề là mất trang trợ giúp | `form-kit.tsx` `modalHelpKey`; `apps/web/src/components/ui.tsx:21` | VFER-021 |
| GAP-11 | Thấp | Thông báo, tiêu đề việc lưu thẳng câu tiếng Việt | `entity/money-audit` ghi `entity_tasks.title` | R-STD-I18N-7: lưu kèm mã và tham số |

## 5. Bất biến đã kiểm trên mã hiện tại

Cùng một nghiệp vụ (lập phiếu, gửi duyệt, sửa tiền, thử không quyền, thử số sai kiểu) chạy ở một đơn vị tiếng Việt và một đơn vị tiếng Anh trên Postgres 16. Chứng từ, tiền, trạng thái, hoạt động, nhật ký và mã từ chối **giống nhau**; chỉ loại khỏi phép so các trường luôn khác giữa hai đơn vị (id, giờ, mã yêu cầu, hash). Test: open-silk `packages/platform/test/i18n-invariants.test.mjs` 3/3, `packages/web-shell/test/i18n-invariants.test.mjs` 4 đạt và 1 `todo` đỏ (GAP-1).

**Chưa kiểm:** bút toán sổ cái của open-ketoan ở hai ngôn ngữ, màn thật trên trình duyệt, bản dịch kế toán do người có nghề soát.
