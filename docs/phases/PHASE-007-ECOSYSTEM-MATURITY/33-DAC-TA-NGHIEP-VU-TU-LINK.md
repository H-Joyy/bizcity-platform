# 33 · MAT-13 — Đặc tả nghiệp vụ từ một đường dẫn và một câu nói

<!-- [2026-12-14 10:30 PM Johnny Chu - Chu Hoàng Anh] BIZ-SPEC — hiện trạng, phần đã dựng, kết quả đo, việc còn lại -->

> **Skill:** [`business-specification`](https://github.com/hoanganh8389/open-ketoan/pull/1736) (open-ketoan) · **Tiếp nhận:** [`business-silk-intake`](../../../skills/business-silk-intake/SKILL.md) · **Trước đó:** [32 · MAT-12](32-NATIVE-BUSINESS-SILK-INTAKE.md)
> **Trạng thái:** ◐ khuôn gốc ở open-silk; open-ketoan, open-cake và Starter đã có trang dẫn; open-kiot chờ chủ merge ([#32](https://github.com/hoanganh8389/open-kiot/pull/32)). Nội dung chưa kế toán nào chấm. <!-- [2026-12-14 09:10 PM Johnny Chu - Chu Hoàng Anh] BIZ-SPEC-CORE -->

Kế toán dán đường dẫn open-ketoan và một câu vào ChatGPT hoặc Claude, nhận về tài liệu nghiệp vụ đã đối chiếu với mã và Silk có sẵn. Developer đưa tài liệu đó cho agent và đi tiếp, không phải phân tích lại.

## 1. Hiện trạng và khoảng trống

| Đã có | Thiếu | Lấp bằng |
|---|---|---|
| Silk Thread, Open Library, tài liệu phase của open-ketoan | AI chỉ có web không biết bắt đầu từ đâu | bốn nguồn có link ngay trong README |
| Skill nhận PDF thành Silk (MAT-12) | Skill viết ra PDF đó | `business-specification`: `SKILL.md` một trang, `KHUON.md` chi tiết |
| Phiếu, sợi, mã UAT | Chỗ nối giữa tài liệu và agent lập trình | khối `silk_handoff` cuối tài liệu |
| — | Mẫu để kế toán và AI noi theo | hai tài liệu mẫu, có PDF |

Không thêm framework, registry, database hay schema.

## 2. Các PR

| PR | Nội dung |
|---|---|
| [open-ketoan #1735](https://github.com/hoanganh8389/open-ketoan/pull/1735) | hai tài liệu mẫu: giá bán cố định; chi phí chờ phân bổ theo hợp đồng thuê |
| [open-ketoan #1736](https://github.com/hoanganh8389/open-ketoan/pull/1736) | skill, khuôn, README, AGENTS, GEO; xếp trên #1735 |
| open-ketoan [#1740](https://github.com/hoanganh8389/open-ketoan/pull/1740), [#1741](https://github.com/hoanganh8389/open-ketoan/pull/1741) | `xuat-pdf.mjs` xuất PDF và báo phần thiếu so với khuôn; `llms.txt` |
| open-ketoan [#1744](https://github.com/hoanganh8389/open-ketoan/pull/1744) | mở khuôn trước tiên; trang dẫn cho trợ lý AI ở gốc repo |
| [#213](https://github.com/hoanganh8389/bizcity-platform/pull/213) | skill tiếp nhận đọc tiếp `silk_handoff` |
| [opensilk-benchmarks #35](https://github.com/hoanganh8389/opensilk-benchmarks/pull/35) | câu hỏi, bộ đếm, số đo |

## 3. Hai tài liệu mẫu

| Mẫu | Quyết định đề nghị | Sẵn sàng (tự chấm) | Câu hỏi chặn |
|---|---|---|---|
| Giá bán cố định | EVOLVE `pricing.fixed-selling-price` | 65/100 | 4 |
| Chi phí chờ phân bổ theo hợp đồng | phần lớn đã chạy; bổ sung bảng theo hợp đồng, số tạm tính, hợp đồng chưa có kỳ | 69/100 | 1: số tiền kỳ có gồm VAT được khấu trừ và thuế nộp thay chủ nhà không |

Điểm do người viết tự chấm. Chưa kế toán nào nghiệm thu.

## 4. Đo bằng phiên mới

### Vòng 1 và 2

Tám phiên Claude (Sonnet, chỉ có web và ghi file), 14/12/2026, tổng 2,77 USD.

| Nhóm | Số phiên | Đọc skill | Tìm thấy tài liệu then chốt | Số mục trên 20 | Có `silk_handoff` |
|---|---|---|---|---|---|
| Không có skill | 2 | – | 2/2 | 5; 6 | 0/2 |
| Skill vòng 1 (dài) | 2 | 2/2 | **0/2** | 9; 13 | 0/2 |
| Skill vòng 2 (một trang) | 4 | 3/4 | 4/4 | 7; 7; 9; 20 | 2/4 |

- **Vòng 1 làm kết quả tệ đi.** Công cụ web của AI tóm tắt trang dài, làm rơi danh sách mục và link nguồn. Tài liệu cho AI đọc qua web phải gọn trong một trang.
- **Vòng 2 sửa được phần tìm nguồn**, chưa sửa được phần theo khuôn: chỉ 1/4 phiên ra đủ 20 mục, 1/4 phiên không mở skill.
- Nền vốn đã khá. Mẫu quá nhỏ để kết luận hơn kém, và không có số nào về tiết kiệm token, thời gian hay chi phí. Cách đếm số mục nghiêng về phía nhóm có skill.

**Chưa đo:** ChatGPT; nội dung đúng hay sai theo kế toán; phiên mới tự ra PDF (phiên đo không có shell); chặng developer từ tài liệu tới code.

### Vòng 3: vì sao thiếu mục, và cách sửa

<!-- [2026-12-15 01:15 AM Johnny Chu - Chu Hoàng Anh] BIZ-SPEC — mười bốn phiên thêm, bốn nghiệp vụ không có mẫu -->

Nhật ký cho thấy phiên thiếu mục vì **không hề thấy tên mục**: công cụ web chỉ đưa bản tóm tắt. Phiên đạt 20/20 ở vòng 2 là phiên duy nhất mở bảng trong `KHUON.md`.

| Link người dùng dán | AI đọc web kiểu | Đủ 20 mục, FR có UAT, có `silk_handoff` |
|---|---|---|
| gốc repo | bản tóm tắt | **0/4** |
| gốc repo | nguyên văn (công cụ mô phỏng) | 4/4 |
| trang dẫn cho trợ lý AI | bản tóm tắt | 6/6 |

- Vòng 2 đẹp hơn thực tế: tên nhánh thử có chữ "bizspec", câu hỏi trùng ví dụ README.
- Bài học dùng chung: tài liệu cho AI đọc qua web phải để danh sách bắt buộc trong bảng, và link đưa cho người dùng phải trỏ thẳng tới trang đó.

Tổng 8,81 USD. Chi tiết: [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks/tree/main/experiments/business-specification).

### Vòng 4: chỉ cần link gốc

<!-- [2026-12-15 12:30 PM Johnny Chu - Chu Hoàng Anh] BIZ-SPEC — chủ hỏi: chỉ dán link gốc được không -->

Bản tóm tắt gần như luôn giữ danh sách thư mục gốc, nên trang dẫn thành thư mục ở gốc repo và đầu README có bảng "mở gì trước" ([#1748](https://github.com/hoanganh8389/open-ketoan/pull/1748)). Mười phiên, dán link gốc, AI đọc bản tóm tắt: **10/10 tự mở trang dẫn; 9/10 đủ 20 mục và khối bàn giao**; bản lời dặn cuối cùng 6/6, trong đó 2 phiên chạy trên `main`. Thêm 6,26 USD.

### Vòng 5: link repo nào cũng ra cùng chuẩn

<!-- [2026-12-14 09:10 PM Johnny Chu - Chu Hoàng Anh] BIZ-SPEC-CORE — chủ 2026-12-14: chuẩn phải xuất phát từ framework -->

Khuôn dời về open-silk (open-silk#715). Mười hai phiên, dán link gốc open-silk, open-cake, open-kiot:

| Bản | Đủ 20 mục đúng tên | Lỗi còn thấy |
|---|---|---|
| trang dẫn chỉ trỏ tới khuôn | 0/3 (một phiên không đếm được) | đổi tên mục; một phiên không tìm ra khuôn |
| thêm tên mục và khoá bàn giao thành dòng ngắn ngay ở trang dẫn | 5/5 | phiên kiểm kê sót màn KHO02; một phiên ghi sai giá trị `decision` |
| thêm link thẳng tới màn và phiếu của open-ketoan | 3/3 (chỉ thử link open-silk) | – |

Vòng lặp Silk từ link open-silk: một phiên duyệt giá bán, nhận đúng `pricing.fixed-selling-price`, chọn `EVOLVE`, giữ mã cũ và đánh số tiếp. Mới là một ví dụ. Chủ dự án chạy một phiên ChatGPT thật với link open-ketoan: đủ 20/20 mục và ra PDF. Thêm 7,38 USD.

Chủ dự án cho đưa vào Starter trước khi đạt ngưỡng ở §5; phần kế toán chấm và chặng developer vẫn phải làm.

**Vẫn chưa đo:** ChatGPT và claude.ai thật đủ số phiên; nội dung đúng hay sai theo kế toán; phiên mới tự ra PDF; chặng developer.

## 5. Việc tiếp

1. ✔ Đã merge mẫu, skill, công cụ PDF, trang dẫn.
2. Kế toán trả lời câu hỏi chặn của mẫu hợp đồng thuê và chấm đúng / sai cả hai mẫu.
3. Chạy tay trên ChatGPT và Claude theo `prompts.md`, dán link gốc.
4. Một developer đưa PDF cho agent với câu "Triển khai nghiệp vụ này." và ghi lại agent có giữ mã, có hỏi câu chặn không.

**Đưa vào chuẩn chung và Starter khi:** ít nhất 4/5 phiên mới mỗi nền tảng ra đủ khuôn, kế toán chấp nhận cả hai mẫu, và bước 4 đạt. Đây là ngưỡng đề nghị, chờ chủ duyệt.
