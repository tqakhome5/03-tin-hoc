# GEMINI.md — Quy Tắc Fast-Path Dự Án Tin học 6 (Lớp 6A03)

Dự án xây dựng học liệu tương tác môn **Tin học 6 (Kết nối tri thức với cuộc sống)** cho **Lớp 6A03 (Khải · 11 tuổi · Trường Ngôi Sao Hoàng Mai)** chuẩn **Atlas v3.3.2**. Mọi agent làm việc trên workspace này **BẮT BUỘC** tuân thủ 6 quy tắc tối ưu tốc độ & nghiệm thu sau:

---

## Quy tắc 1: CẤM Quét Thư Mục Mù & CẤM Đọc File PDF Gốc
- **CẤM** chạy `Get-ChildItem -Recurse` (hoặc tương đương) vào thư mục ảnh `pages/`.
- **CẤM** mở hoặc đọc trực tiếp file PDF gốc SGK (sau khi đã tách ảnh sang `pages/`).

## Quy tắc 2: Định Tuyến Đầu Vào (SGK) Trong 1 Bước Qua `INDEX.md`
- Mọi tra cứu nội dung SGK phải đi từ [INDEX.md](INDEX.md) → mở thẳng file `.md` tương ứng của bài học trong `00-mo-dau/`, `chu-de-*/`, hoặc `phu-luc/`.
- Chỉ mở ảnh trang gốc (`pages/page-XXX.jpg`) khi **thật sự cần** quan sát chi tiết hình vẽ/thí nghiệm/sơ đồ để mô phỏng lại bằng SVG.

## Quy tắc 3: Định Tuyến Đầu Ra Qua Sổ Cái Trong `INDEX.md`
- Trước khi sửa hoặc mở rộng sản phẩm HTML/JS, luôn tra bảng **DANH MỤC SẢN PHẨM ĐẦU RA & CODE MAP** ngay đầu [INDEX.md](INDEX.md) để đi thẳng tới file và đúng vùng dòng cần sửa.

## Quy tắc 4: CẤM Đọc Tuần Tự File HTML Lớn (>500 Dòng)
- Với các file `.html` dài hơn 500 dòng, **CẤM** đọc từ đầu đến cuối.
- Bắt buộc tra **Code Map** trong `INDEX.md` hoặc dùng `Select-String` tìm số dòng chính xác rồi gọi `read_file(StartLine, EndLine)`.

## Quy tắc 5: Chuẩn Hoá Sản Phẩm Với Global Skill `sgk-to-web` v3.3.2, `Adaptive Dual-Axis` & 9 Luật Thép
- Bắt buộc áp dụng Global Skill `sgk-to-web` v3.3 (`C:\Users\home\.gemini\config\skills\sgk-to-web\SKILL.md`) và `gemini-frontend-design` với đủ **9 Luật Thép Nghiệm Thu**:
  - **Luật #0 (Atlas v3.3.2):** Điều hướng Vĩ mô 1 trục duy nhất dọc bên trái (Sidebar liền mạch `100vh`, tay kéo giãn `#atlasResizeHandle` `256–390px` mặc định `280px` nhớ `localStorage`, dây dẫn dọc mảnh `1px` thuần khiết không gạch ngang `├─`, Active Path Beacon đỏ trầm `#C83E2B`/`#F87171`) + Sân khấu Nội dung `Adaptive Dual-Axis` (Đọc hiểu/Tự luận = Dọc `≤ 65ch`; Phòng mô phỏng Tin học = Ngang 2 cột Split-Workbench `.khtn-lab-split` trên Desktop; Mindmap = `.khtn-mindmap-stage`; **CẤM** thanh tab ngang trùng lặp).
  - **Luật #1–#8:** Nguyên lý gốc 1 câu đầu trang; Typography `16px` thân bài đọc chính & sàn `≥ 14px` ở cả HTML tĩnh lẫn JS động (`0` `text-xs`, `0` `text-[<13px]`); `≤ 45 chữ/thẻ`; 1 màn hình = 1 nhiệm vụ; 3 Lớp Gây Hứng Thú tuổi 11 (Thanh Cấp bậc 4 hạng · Đấu Phản xạ 60s Combo Streak ≥ 20 câu · Che ô bảng so sánh & Flashcard Tự luận song song Danh sách barem) giữ 100% chi tiết; `SubjectProgress` v3.1+ xuyên trang; `0` `font-mono` (dùng `khtn-nums font-bold tracking-wider`), `0` backtick Markdown thô trong `<main>`, `0` LaTeX thô, `0` Base64, `0` `transition-all`, giọng đồng hành lớp 6.
- Bắt buộc nhúng `<link rel="stylesheet" href="assets/theme-warm-lab.css" />`, `<script src="assets/common.js"></script>`, `<script src="assets/atlas-data.js"></script>`, `<script src="assets/atlas-nav.js"></script>` cùng `<meta name="subject-theme-key" content="tin_hoc_6_theme" />` cho mọi trang HTML mới.
- **CẤM** viết lặp lại logic Dark Mode, TTS (`#ttsBar`), `copyShareLink`, `SubjectProgress` hay Cây Tri Thức trong từng file HTML.
- Chỉ coi là "Hoàn thành" sau khi chạy kiểm định tự động `audit_pedagogy.ps1` đạt **100% PASS (`EXIT=0`)** và kiểm thử trực quan trình duyệt Desktop (`1280×800`) & Mobile (`390×844`) ở cả Light & Dark Mode.
- Sau mỗi thay đổi, **LUÔN** cập nhật đồng bộ `INDEX.md`, `assets/atlas-data.js` và `index.html`.

## Quy tắc 6: Quy Trình GitHub Pages & GitHub Issues (Bắt Buộc)
- **Kho GitHub (Public):** `tqakhome5/03-tin-hoc` (https://github.com/tqakhome5/03-tin-hoc)
- **Link Web GitHub Pages:** `https://tqakhome5.github.io/03-tin-hoc/`
- **BẢO VỆ BẢN QUYỀN & QUYỀN RIÊNG TƯ:** Không bao giờ bỏ qua `.gitignore` hay đẩy file `.pdf`, thư mục `pages/`, kho `.md` trích xuất SGK (`00-mo-dau/`, `chuong-*/`, `chu-de-*/`, `unit-*/`, `phu-luc/`), kho đề cương & vở viết tay cá nhân (`*-on-tap-de-cuong/`), hay `.agent-state/` lên kho Public.
- Khi nhận nhiệm vụ mới, thực hiện trọn gói 4 bước:
  1. **Tạo Issue:** `gh issue create --repo tqakhome5/03-tin-hoc --title "<Tiêu đề>" --body "<Mô tả>"`
  2. **Thực hiện công việc**, đồng thời cập nhật `index.html`, `assets/atlas-data.js` và `INDEX.md`.
  3. **Kiểm tra bản quyền (`git status --short`), Commit & đẩy lên GitHub:** `git add .` → `git commit -m "<Mô tả> (closes #<số>)"` → `git push`.
  4. **Bình luận link web đầu ra** (`https://tqakhome5.github.io/03-tin-hoc/<file>.html`) vào Issue bằng `gh issue comment` và gửi link đó cho người dùng.
