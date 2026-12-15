# ADR-0007: Open Neuralese — một bản mã cạnh parser Silk ở bizcity-platform, chưa chuyển sang open-silk

<!-- [2026-12-15 03:14 PM Johnny Chu - Chu Hoàng Anh] ON-00 -->

**Trạng thái:** **Chấp nhận** — chủ duyệt 2026-12-15 (Q-ON-1) <!-- [2026-12-15 03:25 PM Johnny Chu - Chu Hoàng Anh] MAT-14 — chủ duyệt 2026-12-15 --> · **Ngày:** 2026-12-15 · **Mức:** K1 · **Phase:** [PHASE-007 · 34](../phases/PHASE-007-ECOSYSTEM-MATURITY/34-OPEN-NEURALESE.md)

## Bối cảnh

Đề bài "Open Neuralese — Native Silk Integration" (15/12/2026) muốn OpenSilk sở hữu một spec / schema / validator / projection engine dùng chung, Bizcity Platform giữ điều phối, CLI và Library. Đề bài cũng cho phép: *"Nếu chưa thể chuyển implementation an toàn, lập ADR, tạm thời giữ owner cũ và adapter gọi owner đó; không triển khai bản thứ hai."*

Kiểm kê ON-00 (đọc `origin/main` ngày 15/12/2026):

- Mọi mã Silk đang ở bizcity-platform: `tools/silk.mjs` (`parse`, `check`, `find`, `stale`, `index`), `tools/lib/silk-report.mjs` (`show`, `sections`, `ESSENCE`), `tools/lib/silk-content.mjs` (`contentOf`), `silk-publish`, `silk-library`, `silk-gate`, `silk-kpi`. open-silk không có công cụ Silk nào; 0 chỗ nhắc "neuralese" ở cả hai repo.
- bizcity-platform **không có phụ thuộc npm nào** (R-PLAT-5). Các kit và skill ghim bizcity-platform theo commit.
- Thêm package vào open-silk cần: ADR mới (R-PLAT-5, số trống 0019), sửa `package.json` gốc + `pnpm-lock.yaml` (lane R sở hữu), thêm vào chuỗi build và danh sách test cố định, qua `kiem-khung` (version = gốc), `kiem-ranh-gioi`, sổ nợ code-quality. Tiền lệ [ADR-0006](ADR-0006-opensilk-lint.md) đã đặt Lint ở đây cùng lý do.

## Quyết định

1. **Một bản mã duy nhất** ở `tools/lib/silk-neuralese.mjs`, dựng trên `parse`, `sections`, `ESSENCE`, `contentOf` đang có. Không parser, không định nghĩa L1, không bộ trích quy tắc thứ hai.
2. **Chuẩn và schema** đặt cạnh chuẩn Silk: `docs/standard/OPEN-NEURALESE-v1.md`, `schema/open-neuralese/`. open-silk không giữ bản sao.
3. **CLI**: thêm lệnh `project` vào `tools/silk.mjs`; kiểm khối mô tả thành SILK-11 trong `check`. Không thêm công cụ cạnh tranh.
4. **Không có dịch vụ, cơ sở dữ liệu, vector DB, phụ thuộc hay repo mới.** Phép chiếu sinh khi đọc, không lưu.
5. **Chuyển sang open-silk là việc sau, có điều kiện:** khi bizcity-platform có cách ghim một package của open-silk mà không thêm phụ thuộc chạy cho mọi repo dùng nó, và lane R nhận việc (CLAIMS + LANES §6). Lúc đó di chuyển nguyên module + ca kiểm, bizcity-platform gọi qua adapter, xoá bản cũ trong cùng đợt.

## Phương án đã loại

| Phương án | Vì sao không |
|---|---|
| Viết `packages/neuralese` ở open-silk ngay | phải chép hoặc tách lại `parse` / `sections` / `contentOf` (vi phạm Zero Core Duplication), cần ADR + lockfile + build của lane R, và bizcity-platform không có đường nạp package |
| Spec ở open-silk, mã ở platform | hợp đồng và mã ở hai repo, ca kiểm phải đọc chéo repo; thêm việc mà không thêm giá trị |
| Tệp `.neuralese.json` sinh sẵn trong repo nghiệp vụ | thêm diff cho contributor (trái Zero Friction), dễ lệch với tệp gốc |

## Hệ quả

- Đề bài nói "OpenSilk sở hữu"; ADR này giữ chủ sở hữu tạm là bizcity-platform. Chủ đã duyệt 2026-12-15; việc chuyển cần lane R nhận khi đủ điều kiện ở Quyết định 5.
- Repo nghiệp vụ không phải đổi gì; khối `neuralese:` là tuỳ chọn.
- Kit nào ghim bizcity-platform chỉ có lệnh `project` khi dời ghim.
