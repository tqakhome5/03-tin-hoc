# GEMINI.md — Quy Tắc Fast-Path Dự Án Tin học 6 (Lớp 6A03 · Chuẩn Vàng v4.2)

Dự án xây dựng học liệu tương tác môn **Tin học 6 (Kết nối tri thức với cuộc sống)** cho **Lớp 6A03 (Khải · 11 tuổi · Trường Ngôi Sao Hoàng Mai)** chuẩn **sgk-to-web v4.2 · Atlas v4.2 · ChapterEngine v4.2**. Mọi agent làm việc trên workspace này **BẮT BUỘC** tuân thủ 6 quy tắc tối ưu tốc độ & nghiệm thu sau:

---

## Quy tắc 1: CẤM Quét Thư Mục Mù & CẤM Đọc File PDF Gốc
- **CẤM** chạy `Get-ChildItem -Recurse` (hoặc tương đương) vào thư mục ảnh `pages/`.
- **CẤM** mở hoặc đọc trực tiếp file PDF gốc SGK (`08-sgk-Tin-Học-6.pdf`).

## Quy tắc 2: Định Tuyến Đầu Vào (SGK) Trong 1 Bước Qua `INDEX.md`
- Mọi tra cứu nội dung SGK phải đi từ [INDEX.md](INDEX.md) → mở thẳng file `.md` tương ứng trong `00-mo-dau/`, `chu-de-01/`..`chu-de-06/`, hoặc `phu-luc/`.
- Bản đồ bóc tách 5 tầng toàn sách nằm tại `00-mo-dau/CURRICULUM-MAP.md`.

## Quy tắc 3: Định Tuyến Đầu Ra Qua Sổ Cái Trong `INDEX.md`
- Trước khi sửa hoặc mở rộng sản phẩm HTML/JS, luôn tra bảng **DANH MỤC SẢN PHẨM ĐẦU RA & CODE MAP** ngay đầu [INDEX.md](INDEX.md).
- Dữ liệu Ôn nhanh 5 phút từng bài nằm gọn trong `assets/data/cd01-data.js` → `assets/data/cd06-data.js` (`window.TIN6_CHAPTER_LESSONS`).

## Quy tắc 4: CẤM Đọc Tuần Tự File HTML Lớn (>500 Dòng)
- Với 3 file tổng hợp/chuyên đề dài (`tin-hoc-tong-quan-on-thi.html`, `tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html`, `tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html`), **CẤM** đọc từ đầu đến cuối — tra **Code Map** trong `INDEX.md` hoặc dùng `Select-String` rồi gọi `read_file(StartLine, EndLine)`.

## Quy tắc 5: Chuẩn Hoá Sản Phẩm Với `sgk-to-web` v4.2, `ChapterEngine` v4.2 & 9 Luật Thép
- Bắt buộc áp dụng Global Skill `sgk-to-web` v4.2 (`C:\Users\home\.gemini\config\skills\sgk-to-web\SKILL.md`) và `gemini-frontend-design` với đủ **9 Luật Thép Nghiệm Thu**:
  - **Luật #0 (Atlas v4.2 · 3 Nhánh Sống):** Sidebar liền mạch `100vh` kéo giãn `256–390px` + nút dùng chung **`⚡ Chọn nhanh 17 Bài`** (`openLessonPicker()`) + 3 Nhánh Sống (*Nhánh B: Trung tâm Ôn thi 10đ · Nhánh A: 6 Chủ đề SGK 4 lá bất biến · Nhánh C: 2 Chuyên đề mở rộng*).
  - **Không gian Ôn 5 Phút 5 Mảnh (`ChapterEngine` v4.2):** Mỗi trang Chủ đề (`chu-de-01` → `chu-de-06`, `< 280` dòng/trang) chạy chung `assets/chapter-engine.js` với 4 chặng bất biến (`#ly-thuyet` Progressive Disclosure `?bai=N`, `#lab` Split-Workbench SVG thật, `#tu-luan`, `#quiz` 5 sao) và lưu bền vững qua `SubjectProgress` (`tin_hoc_6_theme`).
  - **Luật #1–#8:** Nguyên lý gốc 1 câu đầu trang; Typography `16px` thân bài & sàn `≥ 14px` ở cả HTML tĩnh lẫn JS động (`0` `text-xs`, `0` `font-mono`, `0` backtick trong `<main>`, `0` LaTeX thô, `0` Base64, `0` `transition-all`, `0` sticky nav ngang), SVG dùng 100% biến CSS Light/Dark AA.
- Bắt buộc vượt đủ 3 Cổng Nghiệm Thu (`audit_pedagogy.ps1` PASS 100% + kiểm thử trình duyệt thật Desktop/Mobile Light/Dark + xuất bản GitHub Pages sạch bản quyền).

## Quy tắc 6: Quy Trình GitHub Pages & GitHub Issues (Bắt Buộc)
- **Kho GitHub (Public):** `tqakhome5/03-tin-hoc` (https://github.com/tqakhome5/03-tin-hoc)
- **Link Web GitHub Pages:** `https://tqakhome5.github.io/03-tin-hoc/`
- **BẢO VỆ BẢN QUYỀN & QUYỀN RIÊNG TƯ:** Tuyệt đối không đẩy `.pdf`, `pages/`, kho `.md` trích xuất SGK (`00-mo-dau/`, `chu-de-*/`, `phu-luc/`), kho đề cương (`*-on-tap-de-cuong/`), hay `.agent-state/` lên kho Public.
- Quy trình 4 bước: Tạo GitHub Issue → Triển khai & cập nhật `index.html`, `assets/atlas-data.js`, `INDEX.md` → Kiểm `git status --short`, commit `(closes #<số>)` & `git push` → Chờ GitHub Pages `built` & bình luận link nghiệm thu vào Issue.
