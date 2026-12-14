# ADR-0006: OpenSilk Lint — luật ở bizcity-platform, phần tĩnh tự viết mỏng, phần semantic mượn ALint

<!-- [2026-12-14 10:16 PM Johnny Chu - Chu Hoàng Anh] LINT-01 -->

**Trạng thái:** **Chấp nhận** — chủ giao triển khai 2026-12-14 · **Ngày:** 2026-12-14 · **Mức:** K1 · **Phase:** [PHASE-010](../phases/PHASE-010-LINT/README.md)

## Bối cảnh

Đề bài (OPENSILK-LINT-STANDARD-v1) muốn lỗi đã gặp trở thành luật máy kiểm, tham khảo cách LobeHub dùng ALint. Đề bài đặt danh bạ luật ở open-silk.

## Quyết định

1. **Danh bạ, bộ dò và sổ đo ở bizcity-platform**, không ở open-silk. Lý do: AGENTS của open-silk ghi repo đó không chứa chuẩn; bánh cóc, sổ bằng chứng và khối AGENTS dùng chung đều đang ở đây. Open-silk và app chỉ giữ chính sách và sổ nợ.
2. **Không có engine, cơ sở dữ liệu hay repo mới.** Dùng lại phép so nợ và ngoại lệ của `code-quality-check`, khuôn `bizcity_verification_run@1`, `agents-block`.
3. **Phần tĩnh viết bằng trình phân tích TypeScript của repo được quét.** bizcity-platform vẫn không có phụ thuộc.
4. **Phần semantic là adapter mỏng sang ALint**, tắt mặc định. Nhận định của model không chặn merge.
5. **Viết mới toàn bộ câu chữ, vector, bộ dò.** LobeHub dùng LobeHub Community License, hạn chế phân phối sản phẩm phái sinh, nên chỉ lấy ý tưởng và ghi xuất xứ theo commit. ALint là MIT.

## Phương án đã loại

| Phương án | Vì sao không |
|---|---|
| Chép rule của LobeHub | vướng giấy phép; ví dụ của họ theo mã của họ |
| Viết thành plugin ESLint | LINT-004 cần đọc migration để biết bảng nào có RLS; thêm phụ thuộc cho mọi repo |
| Dùng model cho cả năm luật | tốn tiền mỗi lượt, gửi mã ra ngoài, kết quả không lặp lại được |
| Bảng điểm Lint riêng | thêm một thang điểm phải nuôi |

## Hệ quả

- Repo cần bản sao bizcity-platform ở cạnh, như các bộ kiểm khác.
- Phần tĩnh không thấy ranh giới nằm ở hàm gọi; LINT-004 vì vậy chưa thể nâng nấc ở repo không có RLS (số đo ở PHASE-010).
- Đường lùi: xoá `bizcity.lint.json` ở repo, Lint ngừng áp dụng; không có gì chạy lúc vận hành.
