# Business App Starter — bộ tài liệu mẫu cho repo nghiệp vụ

<!-- [2026-12-11 09:35 PM Johnny Chu - Chu Hoàng Anh] BAS-02 — mẫu tài liệu Business App Starter cho repo nghiệp vụ -->

Bộ này **là tài liệu, chưa phải app chạy được**. Dùng cùng app tạo từ open-silk `templates/tarball-app` (hoặc `bizcity template create`). Lối cài chính: skill `opensilk-init` (opensilk-skills) — cài bộ này, ghim SHA bizcity-platform, không ghi đè nội dung app đã có (PHASE-006 BAS-03).

| Tệp | Ai điền | Dùng để |
|---|---|---|
| `docs/BUSINESS-SPEC.md` | **người làm nghiệp vụ** (không cần biết kỹ thuật) | mô tả bài toán bằng ví dụ đầu vào / đầu ra tính tay |
| `AI-DOC-TRUOC-KHI-VIET-TAI-LIEU-NGHIEP-VU/` | công cụ | lối vào cho ChatGPT / Claude khi có người dán link repo và xin tài liệu nghiệp vụ; README của app đặt một dòng dẫn tới đây ở gần đầu trang <!-- [2026-12-14 08:33 PM Johnny Chu - Chu Hoàng Anh] BIZ-SPEC-CORE — mọi app cùng một khuôn --> |
| `docs/00-CANON.md` | agent, người làm nghiệp vụ duyệt | mục đích app, ai là chủ dữ liệu, năm câu trục / sổ (APP-SKELETON §1), chuẩn đang ghim |
| `docs/architecture/README.md` | agent | ranh giới lớp, tin cậy, dữ liệu; **bảng ánh xạ** khuôn → tài liệu đang có <!-- [2026-12-13 02:34 AM Johnny Chu - Chu Hoàng Anh] BAS-09 --> |
| `docs/architecture/DOMAIN-MODEL.md` | agent, người làm nghiệp vụ duyệt | thực thể, trạng thái, bất biến |
| `CONTRIBUTING.md` | người giữ repo | mức việc, các bước, ai duyệt |
| `bizcity.app.json` | agent | manifest `bizcity_app@1` |
| `bizcity.i18n.json` | agent | phạm vi đo đa ngôn ngữ; sửa `repo` và `paths`, rồi `i18n-check debt --init` khi repo còn sạch để sổ nợ bắt đầu từ 0 <!-- [2026-12-14 08:35 PM Johnny Chu - Chu Hoàng Anh] I18N-06 --> |
| `bizcity.lint.json` | agent | phạm vi đo OpenSilk Lint; sửa `repo`, `paths`, `tenancy.migrations`, rồi `lint debt --init` khi repo còn sạch <!-- [2026-12-14 10:18 PM Johnny Chu - Chu Hoàng Anh] LINT-05 --> |
| `docs/CAPABILITY-MAP.md` | agent | từng năng lực: đã tra gì, ở bản lõi nào, dùng lại / tự viết, vì sao |
| `docs/ACCEPTANCE.md` | agent, người làm nghiệp vụ duyệt ví dụ | khi nào coi là xong: ví dụ tính tay, ca phải bị từ chối, bằng chứng |
| `AGENTS.md`, `CLAUDE.md`, `.github/pull_request_template.md` | công cụ | khối chung Lõi trước / Thư viện trước do `tools/agents-block.mjs --write` chèn; phần riêng của app viết ngoài khối |

**Repo đã có tài liệu tương đương:** đừng tạo bản thứ hai. Chép riêng bảng `bizcity:skeleton@1` vào `docs/architecture/README.md` của repo và trỏ từng ô vào tệp đang có. Kiểm: `node tools/standard-check.mjs --repo <app>` (SC-STD-6 khuôn, SC-STD-7 ranh giới; chỉ nhắc, không chặn).

Cài tay (khi không dùng kit): chép thư mục này vào gốc app, rồi `node <bizcity-platform>/tools/agents-block.mjs --repo <app> --write`. Không sửa tay bên trong khối `bizcity:loi-truoc@1`.

Chuẩn gốc (không chép, chỉ trỏ): `BIZCITY-APP-SKELETON-v1`, `BIZCITY-CORE-FIRST-v1`, `BIZCITY-CAPABILITY-LEARNING-v1`, `BIZCITY-CODE-QUALITY-v1` §10, `BIZCITY-VERIFICATION-RUN-v1`, skill `library-first`. Chuẩn khác mẫu thì theo chuẩn và sửa mẫu.
