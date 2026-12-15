# `bizcity_i18n@1` — Đa ngôn ngữ kế thừa từ lõi

<!-- [2026-12-14 08:32 PM Johnny Chu - Chu Hoàng Anh] I18N-01 — chuẩn mới 0.1.0-draft theo đề bài "i18n xuyên suốt OpenSilk — View Framework PHASE-047" (chủ giao 2026-12-14). Chốt thiết kế trước, chưa đổi hợp đồng công khai của gói nào. -->

> **Phiên bản:** 0.1.0-draft · 2026-12-14 · **Trạng thái:** Nháp, chờ chủ chốt Q-I18N-1…6 (§12) · **Trụ:** T9
> **Đứng cạnh:** [WEB](BIZCITY-WEB-v1.md) R-WEB-11 · [UX](BIZCITY-UX-v1.md) R-UX-11 · [ERRORS](BIZCITY-ERRORS-v1.md) R-ERR-10 · [CODE-QUALITY](BIZCITY-CODE-QUALITY-v1.md) (cùng mô hình bánh cóc)
> **Hiện thực:** open-silk `packages/platform/src/core/i18n.ts`, `packages/web-shell/src/{i18n-core.ts,i18n.tsx,shell-messages.ts,format.ts}` (KHUNG-I18N-1…3) · **Phase:** [PHASE-009](../phases/PHASE-009-I18N/README.md)
> **Không nhầm với:** LCL-I18N, việc dịch nội dung trang Open Library.

## 0. Một câu

**Lõi giữ bộ dịch, chọn ngôn ngữ, định dạng và lùi ngôn ngữ; phân hệ chỉ khai chữ của mình.** Đổi ngôn ngữ chỉ đổi chữ trên màn, không đổi dữ liệu, tiền, sổ, quyền hay nhật ký.

## 1. Ma trận trách nhiệm

| Việc | OpenSilk (lõi) | Repo nghiệp vụ | Cấm ở repo nghiệp vụ |
|---|---|---|---|
| Bộ dịch, điền tham số, lùi ngôn ngữ | `t`, `makeT`, `useT` | gọi | viết `t` / `useT` riêng, thêm thư viện i18n |
| Chọn ngôn ngữ | `resolveLocale`: yêu cầu → người → đơn vị → trình duyệt → `vi` | không làm gì | đọc `navigator.language`, lưu khoá ngôn ngữ riêng |
| Nơi lưu lựa chọn | `bizcity.ui.locale` (người, đơn vị) | không làm gì | cột / bảng / localStorage riêng |
| Chữ của khung (nút, lưới, hộp thoại, bốn trạng thái) | vùng tên `shell`, `core` | dùng lại | khai lại "Lưu", "Huỷ", "Đang tải…" |
| Chữ nghiệp vụ | cơ chế `defineMessages` | **khai danh mục `vi` + `en` của phân hệ** | chữ viết thẳng trong màn |
| Nhãn màn khai báo (cột, trường, menu, trạng thái) | dịch khi trả `core.meta.*` (đề xuất VFER-014) | khai khoá nhãn | tự dịch ở web |
| Tiền, số, ngày; đọc số người gõ | `format.ts`, `formatDecimal`, `formatDate` | truyền giá trị gốc | `toLocaleString`, `Intl.*` |
| Lỗi | mã ổn định + câu theo ngôn ngữ (đề xuất VFER-018) | khai lý do lỗi có mã | so chuỗi câu lỗi |
| Mẫu in pháp lý | ngôn ngữ của chứng từ là tham số riêng | chọn theo mẫu | lấy theo ngôn ngữ màn hình |
| Đo và bánh cóc | `tools/i18n-check.mjs` (repo này) | giữ `bizcity.i18n.json` + sổ nợ | viết bộ kiểm riêng |

## 2. Các lớp

```text
bizcity.ui.locale (người › đơn vị) ─► resolveLocale ─► core.i18n.catalog ─► I18nProvider ─► useT() ─► màn
                                                             ▲                                  │
defineMessages('core' | 'auth' | '<phân hệ>', { vi, en }) ───┘        format.ts (giá trị gốc) ──┘
```

| Lớp | Hợp đồng i18n | Trạng thái |
|---|---|---|
| Core | `defineMessages`, `t`, `resolveLocale`, `formatDecimal`, `formatDate`, action `core.i18n.catalog` | có mã, có test |
| Web Shell | `I18nProvider`, `useT`, `makeT`, `loadShellCatalog`, 1.352 khoá `shell` đủ `vi` và `en` | có mã, có test |
| View Framework | mọi thành phần lấy chữ qua `useT()`; nhãn nghiệp vụ đi vào bằng props đã dịch | có mã; còn 1 chuỗi (`form-kit.tsx:130`) |
| Màn của lane I (Bàn soi, chủ dữ liệu, hộp thư đồng bộ, hành trình…) | như trên | 733 chuỗi viết thẳng |
| Metadata, UIF, Document, báo cáo | nhãn là chuỗi tiếng Việt, chưa có khoá | **thiếu** (VFER-014, VFER-020) |
| Lỗi | câu tiếng Việt, mã ổn định | **thiếu** bản `en` (VFER-018) |
| Module SDK | chưa nói gì về i18n | **thiếu** (VFER-019) |

## 3. Luật

| Mã | Luật |
|---|---|
| R-STD-I18N-1 | Một bộ dịch, ở lõi. Repo nghiệp vụ không có bộ dịch, bộ chọn ngôn ngữ, formatter hay bậc lùi thứ hai. |
| R-STD-I18N-2 | Tiếng Việt là nguồn, bắt buộc. Bản dịch không có khoá thừa và cùng tham số với bản nguồn (`defineMessages` ném lỗi khi sai). |
| R-STD-I18N-3 | Khoá là `<phân hệ>:<màn hoặc khái niệm>.<việc>`, chữ thường, không đổi nghĩa sau khi phát hành. Không dùng câu tiếng Việt làm khoá. |
| R-STD-I18N-4 | Không ghép câu từ mảnh đã dịch. Câu có biến dùng tham số `{tên}`. |
| R-STD-I18N-5 | Không dịch dữ liệu: mã, số chứng từ, tên hàng, diễn giải người nhập, giá trị enum trên dây. |
| R-STD-I18N-6 | Ngôn ngữ không đi vào input nghiệp vụ, khoá chống trùng, điều kiện quyền, bút toán hay băm nhật ký. |
| R-STD-I18N-7 | Bản ghi lưu bền (nhật ký, thông báo, việc, sự kiện) giữ mã và tham số; có kèm câu thì câu ở ngôn ngữ nguồn. |
| R-STD-I18N-8 | Mã nhận số từ người gõ phải đọc đúng thứ chính nó hiện. Chưa có bộ đọc theo ngôn ngữ thì ô số **giữ kiểu Việt ở mọi ngôn ngữ** (VFER-013). |
| R-STD-I18N-9 | Không có provider, thiếu bản dịch, máy chủ lỗi ⇒ tiếng Việt. Không bao giờ trắng chữ. |
| R-STD-I18N-10 | Component mới hoặc vừa chuẩn hoá không thêm chữ viết thẳng hay định dạng riêng. Nợ mới ⇒ KHÔNG ĐẠT. |
| R-STD-I18N-11 | Sổ nợ chỉ giảm. Đổi phạm vi đo hoặc ngoại lệ cần PR có người duyệt. Không đo được là CHƯA ĐO, không phải ĐẠT. |
| R-STD-I18N-12 | Ngoại lệ ghi tại dòng: `// i18n: miễn — <lý do>`. Hợp lệ: tên riêng, mẫu pháp lý cố định, chữ chỉ dành cho máy hoặc người phát triển. |
| R-STD-I18N-13 | Không lấy chữ đang hiển thị làm khoá hay điều kiện (`state === 'Đang áp dụng'`, khoá trợ giúp sinh từ tiêu đề). So bằng mã. |

## 4. Khai chữ của một phân hệ

Chạy được với lõi 0.8.x, không cần API mới:

```ts
// modules/sales/messages.ts — máy chủ nạp khi khởi động, như action
import { defineMessages } from '@bizcity/platform/core/i18n';
defineMessages('sales', {
  vi: { 'order.create': 'Thêm đơn bán', 'order.late': '{count} đơn trễ hạn' },
  en: { 'order.create': 'New sales order', 'order.late': '{count} overdue orders' },
});
```

```tsx
// Màn: provider gắn MỘT lần ở gốc app
const { t } = useT();
<button>{t('sales:order.create')}</button>
<button>{t('core:action.cancel')}</button>   {/* chữ của khung: dùng lại, không khai */}
```

Đường import đúng theo bản lõi đang ghim: tra `symbol-inventory find defineMessages`.

## 5. Phần mở rộng đề xuất (chưa có mã)

Tất cả là thêm mới, tuỳ chọn; app không dùng thì không thấy khác. Mỗi mục đi qua Core Admission của open-silk và chỉ làm sau khi chủ chốt.

| VFER | Năng lực | Hình dạng đề xuất |
|---|---|---|
| 013 | đọc số theo ngôn ngữ | `parseNum(s, decimals?, format?)`; `NumInput` và ô lọc dùng cùng `format` để hiện và đọc |
| 014 | nhãn metadata dịch được | trường tuỳ chọn `labelKey` cạnh `label` ở entity, screen, menu, workflow, báo cáo; máy chủ dịch khi trả `core.meta.*`; thiếu khoá ⇒ dùng `label` |
| 015 | đổi ngôn ngữ ngay trên màn | `setLocale` ở `useT()`, thành phần `LocaleSwitch`, lưu `bizcity.ui.locale` của người, đặt `<html lang>` |
| 016 | chữ trước đăng nhập và cho người ít quyền | `core.i18n.catalog` hiện đòi `documents:read`; tách phần công khai `shell`, `core`, `auth`; thêm mã phiên bản danh mục để đệm |
| 017 | formatter theo ngữ cảnh | `useFormat()` lấy ngôn ngữ và múi giờ đơn vị; thay 32 chỗ ghi cứng trong web-shell |
| 018 | lỗi hai ngôn ngữ | `message_en`, `hint_en` theo mã (R-ERR-10 đã cho phép) |
| 019 | Module SDK | trường `messages` trong khai báo module; mặt tiền `useT` cho module không import web-shell |
| 021 | khoá trợ giúp không sinh từ tiêu đề | `modalHelpKey` đang lấy chữ tiêu đề làm khoá; ưu tiên `helpKey` tường minh, khoá cũ vẫn tra được |
| 020 | ngôn ngữ của chứng từ in | `reportPrintHtml` nhận `locale` (đang ghi cứng `lang="vi"`) |

## 6. Bất biến phải giữ

| Mã | Bất biến | Phép thử đang có (open-silk) |
|---|---|---|
| I18N-INV-1 | Mã, số chứng từ, dữ liệu người nhập giống nhau ở mọi ngôn ngữ | web-shell + Postgres |
| I18N-INV-2 | Giá trị tiền và số không đổi; chỉ dấu phân cách đổi | web-shell + Postgres |
| I18N-INV-3 | Số hiện trong ô rồi đọc lại ra đúng số cũ | kiểu Việt ĐẠT; **kiểu Anh KHÔNG ĐẠT** (VFER-013) |
| I18N-INV-4 | Quyền cho và từ chối như nhau, cùng mã lỗi | Postgres |
| I18N-INV-5 | Chứng từ, hoạt động, nhật ký như nhau | Postgres |
| I18N-INV-6 | Đổi ngôn ngữ chỉ ghi khoá cài đặt, không chạm chứng từ | Postgres |
| I18N-INV-7 | Định dạng ở máy chủ không đi qua số dấu phẩy động | đơn vị, tới 18 chữ số |

Bút toán sổ cái là của open-ketoan: cùng phép thử phải chạy ở Bán hàng trước khi ghi mức 4. **Chưa chạy.**

## 7. Tiêu chí nghiệm thu của một màn

1. `i18n-check` của vùng đó không có nợ mới; nợ giảm đúng số đã khai trong PR.
2. Vẽ ở `vi`: chữ giống trước khi sửa. Vẽ ở `en`: không còn chữ tiếng Việt của khung hay phân hệ, trừ dữ liệu và ngoại lệ.
3. Bốn trạng thái (tải, rỗng, lỗi, không có quyền) có đủ hai ngôn ngữ.
4. Chữ `en` dài hơn không vỡ bố cục ở 360 px và 1280 px.
5. I18N-INV-1…6 chạy trên thao tác ghi của màn.

## 8. Đo mức

| Mức | Nghĩa | Ai cấp |
|---|---|---|
| 0 | chưa gọi `t()` | công cụ |
| 1 | có gọi nhưng app chưa gắn `I18nProvider` | công cụ |
| 2 | đã kế thừa, còn nợ | công cụ |
| 3 | phủ ≥ 95 %, không định dạng riêng, không bộ dịch riêng, danh mục `en` đủ | công cụ |
| 4 | mức 3 và có lượt test hai ngôn ngữ đạt, kèm `run_id` | người duyệt |

"Phủ" = lời gọi `t()` ÷ (lời gọi `t()` + chữ viết thẳng trên giao diện). Đây là số đếm mã nguồn, không phải tỉ lệ màn đã dịch.

## 9. SelfCheck

`tools/i18n-check.mjs` đọc cây cú pháp bằng TypeScript của repo được quét.

| Luật | Bắt | Chặn nợ mới |
|---|---|---|
| I18N-TEXT-JSX | chữ viết thẳng trong JSX và thuộc tính cho người đọc | có |
| I18N-LOGIC | điều kiện `===`, `case` so với câu tiếng Việt | có |
| I18N-FORMAT | `toLocaleString`, `Intl.*Format` ngoài formatter chung | có |
| I18N-ENGINE | thư viện i18n ngoài, hoặc tự khai bộ dịch | có |
| I18N-MISSING · PARAM · UNKNOWN | thiếu bản dịch, lệch tham số, gọi khoá không có | có |
| I18N-TEXT-META | nhãn trong khai báo | chỉ đo, tới khi có VFER-014 |
| I18N-TEXT-CODE | chuỗi tiếng Việt trong mã (thông báo, lỗi) | chỉ đo, tới khi có VFER-018 |

Hai luật cuối chưa chặn vì lõi chưa cho cách sửa; chặn lúc này chỉ sinh đường vòng.

**Giới hạn đã biết:** chữ tiếng Việt không dấu trong mã `.ts` không bị bắt; chuỗi ghép lúc chạy không nhìn thấy; chữ dành cho lập trình viên vẫn bị đếm tới khi ghi ngoại lệ.

### 9b. Chuyển chữ cũ ra danh mục <!-- [2026-12-15 02:00 PM Johnny Chu - Chu Hoàng Anh] I18N-08 — công cụ chuyển chữ -->

`tools/i18n-convert.mjs` dùng lại bộ quét ở trên. `plan` chỉ in; `apply` ghi tệp. Máy chỉ đổi một chỗ khi đủ ba điều:

1. **Chuỗi nguyên vẹn:** phần tử chỉ có một mẩu chữ (nút, `<th>`, nhãn), hoặc thuộc tính `title`, `label`, `placeholder`… là một chuỗi.
2. **Một nghĩa:** cụm ứng với đúng một khoá trong tệp cụm từ của repo (`--phrases`), hoặc người đã chốt trong `--map`.
3. **Chữ `vi` giống hệt:** chữ của khoá trong danh mục đã nạp (danh mục của repo + `SHELL_CATALOGS` của lõi) trùng từng ký tự với chữ gốc, nên màn tiếng Việt không đổi.

Máy thêm `const { t } = useT()` vào component (chỉ component dùng làm thẻ trong tệp hoặc được xuất, không bị gọi như hàm thường) và thêm dòng nhập `useT` (`--use-t-from`, module của app thì truyền mặt tiền của app). Chỗ còn lại được liệt kê theo lớp để người làm: nhiều nghĩa, chưa có khoá, chữ lệch, mảnh câu cạnh biểu thức, ngoài component, trùng tên `t`, và các dạng bộ quét đếm mà công cụ không xét (chữ trong biểu thức điều kiện, thuộc tính khác). Công cụ chưa đổi `toLocaleString`.

```
node ../bizcity-platform/tools/i18n-convert.mjs plan  --repo . --path <thư mục> --phrases <cụm-từ.json> [--map <tệp>] [--list <lớp>] [--out r.json]
node ../bizcity-platform/tools/i18n-convert.mjs apply --repo . --path <thư mục> --phrases <cụm-từ.json> [--use-t-from <module>]
```

Sau `apply`: chạy kiểu, build và test của repo, thêm dấu thay đổi theo luật repo, rồi `i18n-check debt --shrink`. Mỗi phân hệ vẫn hai PR như §7: PR một chỉ đưa chữ ra danh mục.

## 10. Bánh cóc, bảng điểm, sổ bằng chứng

- **Chính sách** `bizcity.i18n.json` và **sổ nợ** nằm ở repo, theo [schema](../../schema/i18n/i18n.schema.json). Dấu vân = luật + chữ, không có số dòng hay tên tệp: dời mã không sinh nợ, chép thêm chữ cũ là nợ mới.
- **Lập sổ:** `i18n-check debt --repo . --init`, qua PR có người duyệt. **Trả nợ:** `--shrink`.
- **Bằng chứng:** `i18n-check record` ghi một `bizcity_verification_run@1` vào [`ledger/i18n/`](../../ledger/i18n/BANG-DIEM.md). Không có khuôn sổ thứ hai. Sổ nợ chưa commit không được tính là đạt.
- **Phép kiểm:** SC-I18N-1 (cổng: vector và đột biến), SC-I18N-2 (bộ quét trên fixture; thiếu TypeScript thì SKIP), SC-I18N-3 (bảng điểm khớp sổ), SC-I18N-4 (công cụ chuyển trên fixture: kết quả đúng từng ký tự, chạy lần hai không đổi, đổi chữ `vi` một ký tự thì máy không đổi; thiếu TypeScript thì SKIP).

## 11. Chỉ dẫn cho AI Coding Agent

Trước khi viết một chuỗi người dùng nhìn thấy:

1. Chữ của khung đã có ở `shell` hoặc `core` ⇒ dùng lại.
2. Chữ nghiệp vụ ⇒ thêm khoá `vi` và `en` vào danh mục của phân hệ trong cùng PR. Bản `en` do máy viết phải ghi trong PR là chưa có người soát.
3. Số, tiền, ngày ⇒ formatter của lõi.
4. Không cài thư viện i18n, không viết hàm `t`, không đọc ngôn ngữ trình duyệt.
5. Chạy `i18n-check check --repo .` trước khi mở PR; dán dòng kết quả.

## 12. Câu hỏi cho chủ

| Mã | Câu hỏi | Đề xuất |
|---|---|---|
| Q-I18N-1 | Nhãn metadata dịch bằng `labelKey` cạnh `label`, hay cho `label` nhận cả `{vi, en}`? | `labelKey`: chữ ở một nơi, khai báo cũ không đổi |
| Q-I18N-2 | Giao diện `en` hiện ngày kiểu gì? Máy chủ đang ra `2026-12-14`, web ra `14/12/2026` | `14/12/2026` ở cả hai ngôn ngữ, vì sổ sách là của Việt Nam; `MM/DD` dễ đọc nhầm |
| Q-I18N-3 | Giao diện `en` hiện tiền `1,234,567` hay giữ `1.234.567`? | giữ kiểu Việt cho tới khi VFER-013 xong, sau đó theo ngôn ngữ |
| Q-I18N-4 | Cho tải chữ `shell`, `core`, `auth` khi chưa đăng nhập? | có; không chứa dữ liệu đơn vị |
| Q-I18N-5 | Ai soát bản `en` nghiệp vụ kế toán? | một người có nghề; chưa soát thì không ghi mức 4 |
| Q-I18N-6 | Bật phép kiểm chặn ở open-ketoan khi nào? | sau khi Võ Hoàng duyệt chữ chốt SC-UI-5; chỉ chặn nợ mới |

## Lịch sử

- **0.1.0-draft (2026-12-14):** bản đầu.
- **0.1.0-draft, bổ sung (2026-12-15):** §9b công cụ chuyển chữ, SC-I18N-4. Không đổi luật.
