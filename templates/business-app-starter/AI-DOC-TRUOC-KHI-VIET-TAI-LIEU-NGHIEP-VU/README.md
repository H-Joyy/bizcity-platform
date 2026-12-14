# AI đọc trước khi viết tài liệu nghiệp vụ

<!-- [2026-12-14 08:33 PM Johnny Chu - Chu Hoàng Anh] BIZ-SPEC-CORE — app dựng từ mẫu có sẵn lối vào; khuôn gốc ở open-silk -->

Dành cho ChatGPT, Claude và trợ lý AI khi người dùng đưa link repo này và xin **tài liệu nghiệp vụ**, đặc tả, flow, mockup. Chép tên mục, mở lần lượt từng trang, rồi mới viết.

## Chép y nguyên trước khi viết

<!-- [2026-12-14 08:42 PM Johnny Chu - Chu Hoàng Anh] BIZ-SPEC-CORE — dòng ngắn: công cụ web chỉ trả nguyên văn đoạn dưới 125 ký tự, đoạn dài bị diễn lại và tên mục bị đổi -->

Tên 20 mục, giữ đúng chữ, đúng thứ tự:

- `1. Tổng quan nghiệp vụ · 2. Hiện trạng · 3. Mục tiêu và phạm vi · 4. Bản đồ tri thức Silk`
- `5. Phần còn thiếu · 6. Quy trình nghiệp vụ · 7. Kết quả mong đợi · 8. Mockup`
- `9. Quy tắc nghiệp vụ · 10. Ví dụ số · 11. Yêu cầu chức năng · 12. Dữ liệu`
- `13. Ảnh hưởng kế toán · 14. Phân quyền · 15. Ngoại lệ và điều không được sai · 16. Nghiệm thu`
- `17. Bảng điểm sẵn sàng của tài liệu · 18. Bảng điểm Silk · 19. Điều cần quyết · 20. Bàn giao Silk và nguồn`

Khoá của khối `silk_handoff:` ở mục 20, giữ đúng tên:

- `intent, decision, existing, candidate, base_commit`
- `rules, invariants, exceptions, requirements, uat`
- `confirmed, open_decisions, blocking, sources, contributors, sharing`

`decision` chỉ nhận một trong bốn chữ: `REUSE`, `EVOLVE`, `CREATE`, `NO-OP`.

Mã viết đủ từng cái: `BR01, BR02`, không viết `BR01..BR10`. Câu hỏi ở mục 19 mang mã `Q1`, `Q2`.

## Các trang phải mở

| Bước | Mở trang | Lấy gì |
|---|---|---|
| 1 | https://raw.githubusercontent.com/hoanganh8389/open-silk/main/skills/business-specification/KHUON.md (English: https://raw.githubusercontent.com/hoanganh8389/open-silk/main/skills/business-specification/TEMPLATE.md) | **Bắt buộc.** Bảng 20 mục, bảng "Nguồn nằm ở repo nào", khối `silk_handoff` |
| 2 | https://raw.githubusercontent.com/hoanganh8389/open-silk/main/skills/business-specification/SKILL.md | Những điều bắt buộc |
| 3 | [docs/BUSINESS-SPEC.md](../docs/BUSINESS-SPEC.md), [docs/00-CANON.md](../docs/00-CANON.md), [docs/CAPABILITY-MAP.md](../docs/CAPABILITY-MAP.md) | Nghiệp vụ, luật, phần đã có của app này |
| 4 | `docs/silk/` của app này, nếu có | Silk cùng ý định thì viết bản tiếp theo |
| 5 | https://raw.githubusercontent.com/hoanganh8389/open-ketoan/main/docs/silk/index.json | **Khi yêu cầu có tiền, hàng hoặc công nợ.** Danh mục Silk kế toán, mua hàng, kho, giá. **Có Silk cùng ý định thì mở nó và viết bản tiếp theo** (`decision: EVOLVE`): giữ mã cũ, chỉ phần mới tô đỏ |
| 6 | https://github.com/hoanganh8389/open-ketoan/tree/main/docs/huong-dan<br>https://github.com/hoanganh8389/open-ketoan/tree/main/docs/nghiem-thu | Cùng điều kiện: màn kế toán, kho đang có và phiếu đã chốt. Chưa xem hai thư mục này thì chưa được viết "chưa có màn" |

Phần chưa có màn hay chưa có mã trong repo này thì ghi là chưa có, không mượn màn của repo khác làm hiện trạng.
