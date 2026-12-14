# Q-SILK-3 — Open Library: trang tài sản, portfolio, tái sử dụng

<!-- [2026-12-14 12:43 AM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 — gap analysis, quyết định đề xuất, kiến trúc, giao diện, lộ trình; theo đề bài Q-SILK-3 v0.1 của chủ. -->

> **Trạng thái:** đề bài là đề xuất của chủ (v0.1). Bảy điểm ở §2 **chưa được duyệt từng điểm**; riêng phạm vi đồng ý cho 8 sợi open-ketoan đã mở sang **nội dung** ngày 14/12/2026 (open-ketoan #1672). **Đã triển khai lên bizcity.vn 14/12/2026** (plugin 0.12.0, open-hub 2.13.1). <!-- [2026-12-14 12:49 AM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 -->

## 1. Kiểm kê (đọc `origin/main`, 14/12/2026)

| Cần | Đã có | Còn thiếu |
|---|---|---|
| Phát hành dữ liệu đã kiểm | `library/manifest.json` ký ed25519; `tools/library-activity.mjs publish-library` | không |
| Thẻ sợi, chốt đồng ý | `tools/lib/silk-publish.mjs` → `library/_silk/open-ketoan.json` (8 thẻ) | nội dung có cấu trúc (§4) |
| Đồng bộ, cách ly khi sai chữ ký / lùi thế hệ | `tracking-open-library` `TOL_Sync::run` / `judge` (T6, T10) | không |
| Trang ảo, canonical, sitemap | `TOL_Reference_Pages`, `TOL_Repos_Page`, `TOL_Reference_Sitemap` | trang sợi (§4) |
| Đồng ý của repo ngoài, tìm theo chủ đề `opensilk` | `.bizcity/open-agent.json` (`share.public`), `tools/community-repos.mjs` | phạm vi đồng ý cho sợi; đọc `docs/silk/` của repo đã đồng ý |
| Cạnh tái sử dụng | `derived_from` (tự khai), `kpi` `declared_reuse` | bằng chứng để thành "đã xác minh"; lưu cạnh |
| Xếp hạng | `bol_rank@1`: một bảng một số đo, **không điểm tổng hợp** | bảng Sáng tạo / Tái sử dụng cho sợi |
| Portfolio, ghi công | hồ sơ nhận qua OAuth (`TOL_OAuth`) | `credits` của sợi là chữ tự do, chưa gắn mã số người |

Bộ `mockups/` nhắc trong đề bài (reuse graph, portfolio, points simulator, leaderboard) **không đi kèm** tệp tải lên. Giao diện GitRanks chưa được nghiên cứu.

## 2. Quyết định đề xuất

| # | Đề xuất | Trạng thái |
|---|---|---|
| 1 | Repo ngoài vào thư viện theo kiểu **kéo**: không tải tệp, không webhook, không tài khoản | chờ duyệt |
| 2 | Mặc định `sharing: repo`; chỉ công bố khi có đồng ý và giấy phép phù hợp | đang áp (thẻ và nội dung 8 sợi) |
| 3 | GitHub là nguồn; platform phát hành bản đã kiểm; plugin chỉ đọc, dựng lại được | đang áp |
| 4 | Mỗi sợi có trang; repo / người / tổ chức có portfolio; nhận hồ sơ là tuỳ chọn | trang sợi đã làm, portfolio chờ |
| 5 | Tính theo quan hệ và bằng chứng; điểm `S + 5R` **chỉ nghiên cứu** | chờ duyệt; không bật |
| 6 | Leaderboard, huy hiệu, đồ thị, lịch sử | chờ §5 cổng E, F |
| 7 | Nghiệm thu bằng 8 sợi open-ketoan và một repo ngoài độc lập | 8 thẻ có; `opensilk-pilot` đã đi hết đường; repo của người ngoài chưa có <!-- [2026-12-14 06:49 PM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 --> |

**Cần chủ quyết trước khi đi tiếp:**

1. ~~Phạm vi đồng ý.~~ **Đã quyết 14/12/2026:** chủ xác nhận người được ghi công đồng ý đăng cả nội dung 8 sợi; `CONSENT.md` có dòng `silk-scope: content` (lời chủ ghi lại, không phải chữ ký riêng). Thư viện thế hệ 25 phát nội dung.
2. **Chia điểm cho đồng tác giả** và công thức `S + 5R`: chưa đề xuất bật.
3. ~~Đồng ý của repo ngoài.~~ **Đã quyết 14/12/2026:** `.bizcity/open-agent.json` thêm `share.silk: "card" | "content"`; người có quyền ghi repo là người khai; không khai thì không đăng gì. <!-- [2026-12-14 05:37 PM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 -->

## 3. Kiến trúc

```
docs/silk/*.silk.md (repo nguồn, sharing: library + tệp đồng ý)
  └─ silk.mjs publish → library/_silk/<repo>.json   thẻ; thêm content khi đồng ý phạm vi nội dung
       └─ manifest ký (bizcity-platform)
            └─ tracking-open-library: đồng bộ, kiểm khuôn, dựng trang (không gọi LLM, không gọi GitHub lúc xem)
```

Không repo mới, không plugin mới, không core mới. `content` là trường tuỳ chọn của `bizcity_silk_library@1`, nên bên đọc cũ (`find`) không đổi.

Khuôn đóng, một mục sai thì bỏ cả tệp; chữ là chữ thuần, plugin thoát khi hiển thị; link chỉ là `github.com` ghim commit. Node và PHP dùng chung `schema/silk-library/silk-library.vectors.json`.

**Không suy diễn:** lưu đồ chỉ vẽ khi sợi có mục `## Luồng` / `## Flow` (danh sách đánh số, ghi mã quy tắc); bảng minh hoạ chỉ có khi sợi có `## Ví dụ minh hoạ` / `## Illustrative example`, và trang ghi rõ là giả định. Cả hai mục đều tuỳ chọn.

## 4. Giao diện và phần đã làm

- `/open-library/silks/`: thẻ sợi, tìm theo ý định hoặc từ khoá. `/open-library/silk/<owner>/<repo>/<id>/`: trang tài sản. Có bản `/vi/`.
- Thứ tự khối: ý định → **giới hạn đã biết** → sáu ô trạng thái → luồng → ví dụ giả định → quy tắc và nguồn → test, nghiệm thu, dùng lại → cách dùng lại → ghi công.
- Ô "Tái sử dụng đã xác minh" là `Unknown`, "Giá trị đo được" là `Not measured`. Không hiện điểm, hạng, huy hiệu.
- **Nền trắng, chữ đen, nhấn đỏ, không có chế độ tối** (chủ yêu cầu 14/12/2026: nền đen khó đọc); bảng cuộn ngang trên mobile; trạng thái luôn có chữ. <!-- [2026-12-14 05:37 PM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 -->

## 5. Lộ trình theo cổng

| Cổng | Việc | Trạng thái |
|---|---|---|
| A | Kiểm kê, quyết định, chọn pilot FEFO | tài liệu này; chờ §2 |
| B | 8 trang tài sản | đã triển khai (thế hệ 25) |
| B2 | FEFO thêm `## Luồng`, `## Ví dụ minh hoạ` | xong: FEFO 0.2.0 (open-ketoan #1718), manifest thế hệ 26, nháp chưa người nghiệp vụ duyệt <!-- [2026-12-14 04:47 PM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 --> |
| C | Portfolio repo / người | mã xong (plugin 0.13.0, manifest thế hệ 27; `contributors: [gh:…]` open-ketoan #1722), **đã triển khai** (đọc trên bizcity.vn: repo 8 sợi, 3 portfolio 6/4/3 sợi, người chưa xác nhận 404, trang cá nhân noindex) <!-- [2026-12-14 05:28 PM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 -->; tổ chức chưa làm; dùng tên đăng nhập, chưa dùng mã số GitHub <!-- [2026-12-14 05:17 PM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 --> |
| D | Đọc sợi của repo ngoài đã đồng ý | **đã chạy trên bizcity.vn** (thế hệ 28): `opensilk-pilot` khai `share.silk: card`, một thẻ có nhãn "chưa kiểm", noindex, không vào sitemap. Repo này cùng chủ với dự án, **chưa có repo của người khác** nào khai. Cập nhật bằng tay: `community-repos refresh --write` → `silk-community refresh --write` (cần `GITHUB_TOKEN`, không có thì GitHub chặn 403) → `publish-library --write` <!-- [2026-12-14 06:49 PM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 --> |
| E | Đồ thị tái sử dụng đã xác minh | cơ chế xong: `_reuse-*.json` (luật ở chuẩn Silk §"Đếm dùng lại"). **Chưa có lượt nào**: không sợi nào khai `derived_from`; pilot không dùng quy tắc của sợi "đề nghị điều chuyển" nên không khai <!-- [2026-12-14 07:17 PM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 --> |
| F | Bảng Sáng tạo / Tái sử dụng; huy hiệu sau khi duyệt | chưa làm |
| G | Quy mô, SEO, góc nhìn agent L0–L3 | sitemap trang sợi đã có; phần còn lại chưa |

Trang FEFO nêu rõ giới hạn lô hết hạn chưa bị loại (open-ketoan #1637) ngay đầu trang.

## 6. Tiêu chí nghiệm thu

| AC | Kết quả 14/12/2026 |
|---|---|
| 01 | đạt trên bizcity.vn: 8 trang, 45 quy tắc ghim `755ea661` |
| 02 | đạt trên bizcity.vn: R01–R05, giới hạn, `chưa kiểm`, `chưa ghi nghiệm thu` |
| 03 | đạt ở vector: không có mục luồng thì không có lưu đồ |
| 05 | một phần: thiếu `sharing: library` hoặc tệp đồng ý thì không phát; thẩm quyền người khai chưa kiểm được bằng máy |
| 06 | một phần: dựng lại y hệt (T18) |
| 12 | chưa kiểm: rút đồng ý ⇒ mất ở thế hệ kế; chưa có ca thử cache và sitemap |
| 14 | đạt từ trước (T6) |
| 15 | đạt phần khuôn đóng và thoát chữ (T18, vector); không thêm lượt tải mạng nào |
| 18 | một phần: ảnh desktop, mobile ở WordPress dùng một lần (`tracking-open-library/docs/evidence/q-silk-3/`), chưa phải staging; chế độ tối đã bỏ theo quyết định của chủ <!-- [2026-12-14 05:37 PM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 --> |
| 20 | đạt: vector chung Node và PHP |
| 04, 07–11, 13, 16, 17, 19, 21 | chưa làm |

## 7. Bằng chứng

| Lượt | Lệnh / nguồn | Kết quả |
|---|---|---|
| publish | `node tools/silk.mjs --self-test` | 67 ca đạt |
| plugin | `php tests/run.php` (PHP 8.1, 7.4) | T1–T18 đạt |
| chạy thật | WordPress PHP 8.2 dùng một lần, `wp tol sync` thế hệ 24, chữ ký `VERIFIED` | danh sách và trang FEFO 200, sợi không có 404 |
| dữ liệu | `library/_silk/open-ketoan.json`, `source_sha` `755ea661`, manifest thế hệ 25 đã ký | thật, kèm nội dung |

<!-- [2026-12-14 04:40 PM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 -->
| công khai | `https://bizcity.vn/open-library/silks/`, đọc 14/12/2026 sau khi chủ triển khai | danh sách và 8 trang 200, sợi không có 404, sitemap 16 đường; `canonical` từng trang đúng sau open-hub #37 |


Repo ngoài: `node tools/silk-community.mjs --self-test` đạt. Đọc bizcity.vn sau khi chủ đồng bộ: danh sách 200 có 9 sợi, trang sợi pilot 200 kèm nhãn "Bizcity chưa kiểm" và `noindex`, trang repo 200, sitemap không có pilot. <!-- [2026-12-14 06:49 PM Johnny Chu - Chu Hoàng Anh] Q-SILK-3 -->

GitHub Actions đang khoá: đây là bằng chứng trên máy. Rút lại: hoàn tác PR; không đổi schema cơ sở dữ liệu.
