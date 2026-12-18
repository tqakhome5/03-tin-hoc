# Sổ Cái 2 Chiều — Tin học 6 (Lớp 6A03)

> **Link Web GitHub Pages:** `https://tqakhome5.github.io/03-tin-hoc/`  
> **Kho GitHub (Public):** https://github.com/tqakhome5/03-tin-hoc

---

## DANH MỤC SẢN PHẨM ĐẦU RA (DELIVERABLES REGISTRY)

| STT | Chủ đề / Phân môn | Tên sản phẩm / Bài học | File nguồn | Trạng thái | Ghi chú |
| :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | Hạ tầng | Cổng Học Tập Tin học 6 (Atlas v3.3.2) | [index.html](index.html) | ✅ Đã xuất bản | Masthead gọn, Tiến độ sống `SubjectProgress` + thẻ `▶️ Học tiếp`, Mindmap SVG 6 Chủ đề trong `.khtn-mindmap-stage` (ngang Desktop / dọc Mobile), lọc 6 Chủ đề (17 bài) |
| 2 | Tổng hợp | Trung tâm Tổng quan & Ôn thi 10 điểm Tin học 6 (Atlas v3.3.2) | [tin-hoc-tong-quan-on-thi.html](tin-hoc-tong-quan-on-thi.html) | ✅ Đã xuất bản | Điều hướng Cây dọc 6 khu vực: Mind Map SVG + 4 Nguyên lý gốc + 6 Lab Mô phỏng (Split-Workbench) + Đấu Phản xạ 60s (24 câu Combo Streak) + 6 Bẫy Che ô & 16 Flashcard + 9 Tự luận 2 chế độ + Đề thi thử 25 câu + Thanh Cấp bậc 4 hạng |
| 3 | Chuyên đề gốc | Chuyên đề: Vì sao 0 và 1 tạo nên cả Thế Giới Số? (v2 · 12 màn hình · 10 Lab · 10 Mini-Check) | [tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html](tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html) | ✅ Đã xuất bản | Bản đồ Tháp 5 Tầng SVG + 4 Phần gọn gàng (1 ý = 1 Lab phẳng = 1 Mini-Check): Công tắc 0V/5V · Bit/Byte · Dec/Bin/Hex · Toán `+−×÷` & Cổng Logic · Văn bản UTF-8 · Ảnh RGB & 1-bit · Âm thanh Web Audio · Video FPS · Game/CPU 3 bước · Gói tin Internet · Bảng Che ô, Phản xạ 60s (20 câu) & 10 Sao |
| 4 | Chủ đề 6 | Bài giảng 5 phút: Bài 15, 16, 17 — Thuật toán, Sơ đồ khối & Chương trình máy tính | [tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html](tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html) | ✅ Đã xuất bản | Nguyên lý gốc 1 câu + Hiểu nhanh 2 phút + Phòng trực quan hoá 3 khung đồng bộ (Sơ đồ khối ↔ Scratch ↔ Sân khấu) + Mini-game ghép khối Hình 6.4 + 6 câu 6 sao (`SubjectProgress`) |
| 5 | Hạ tầng | Hệ giao diện Warm Interactive Lab v3.3.2 | [assets/theme-warm-lab.css](assets/theme-warm-lab.css) | ✅ Sẵn sàng | Sidebar liền mạch `100vh` kéo giãn `256–390px`, Active Path Beacon đỏ trầm, `.khtn-mindmap-stage`, `.khtn-lab-split`, 3 Lớp Gây Hứng Thú & màu nhấn 6 Chủ đề Tin học 6 |
| 6 | Hạ tầng | Thư viện dùng chung (Dark Mode + TTS + Share + `SubjectProgress`) | [assets/common.js](assets/common.js) | ✅ Sẵn sàng | Key `tin_hoc_6_theme`, TTS `< 170` ký tự, `#ttsBar`, `SubjectProgress` v3.1+ |
| 7 | Hạ tầng | Cấu hình Cây Tri Thức & Chỉ mục 17 bài SGK | [assets/atlas-data.js](assets/atlas-data.js) | ✅ Sẵn sàng | `currentSlug: 'tin-hoc-6'`, `storagePrefix: 'tin6'`, 4 tầng Cây Tri Thức + nhánh Chuyên đề 0–1 (4 Phần `children` gọn) + `lessonsIndex` 17 bài + `legacyHashMap` v1→v2 |
| 8 | Hạ tầng | Động cơ Cây Tri Thức Atlas v3.3.2 dùng chung | [assets/atlas-nav.js](assets/atlas-nav.js) | ✅ Sẵn sàng | Resizable Sidebar `#atlasResizeHandle`, Breadcrumb 4 tầng, Bottom Pager, Mobile Node Bar, Smart Search `Ctrl+K` |
| 9 | Hạ tầng | Quy tắc Fast-Path, Atlas v3.3.2 & GitHub Issues | [GEMINI.md](GEMINI.md) | ✅ Sẵn sàng | 6 quy tắc tối ưu tốc độ, 9 Luật Thép & bảo vệ bản quyền |

### CODE MAP (Định vị mã nguồn cho các file HTML tổng hợp > 500 dòng)

| File HTML | Khu vực / Section | Khoảng dòng (`StartLine–EndLine`) | Ghi chú nhanh |
| :--- | :--- | :---: | :--- |
| `tin-hoc-tong-quan-on-thi.html` | Header Atlas 1 dòng & Masthead + Thanh Cấp bậc 4 hạng | `L105–L165` | `#rankBadge`, `#rankFill`, `#rankTiers` (0%–100%) |
| `tin-hoc-tong-quan-on-thi.html` | Panel 1: Mind Map SVG (`.khtn-mindmap-stage`) & 4 Nguyên lý gốc | `L167–L258` | `#panel-mindmap`, `#mm-1`..`#mm-6`, `#mmDetailBox`, `#principlesGrid` |
| `tin-hoc-tong-quan-on-thi.html` | Panel 2: 6 Phòng Mô phỏng Tin học (Split-Workbench) | `L260–L594` | `#sim-pixel` (`L264`), `#sim-net` (`L322`), `#sim-url-folder` (`L404`), `#sim-password` (`L465`), `#sim-word` (`L497`), `#sim-flow` (`L554`) |
| `tin-hoc-tong-quan-on-thi.html` | Panel 3: Đấu Phản xạ 60s Combo Streak 🔥 | `L596–L634` | `#panel-blitz`, `#blitzTimer`, `#blitzScore`, `#blitzStreak`, `#blitzSummary` |
| `tin-hoc-tong-quan-on-thi.html` | Panel 4: 6 Bẫy (Che ô tự kiểm tra) & 16 Flashcard | `L636–L712` | `#trapCompareTable` (`.khtn-mask-cell`), `#flashcardsGrid` |
| `tin-hoc-tong-quan-on-thi.html` | Panel 5: 9 Tự luận 9–10 điểm (Danh sách ↔ Flashcard) | `L714–L734` | `#essayList`, `#essayFlashcardPane` |
| `tin-hoc-tong-quan-on-thi.html` | Panel 6: Đề Thi Thử 25 câu thang 10 | `L736–L768` | `#examQuestionsContainer`, `#examResultBanner`, `#retryWrongBtn` |
| `tin-hoc-tong-quan-on-thi.html` | JS Route Atlas, Cấp bậc, MindMap & 6 Lab Mô phỏng | `L782–L1608` | `onAtlasRoute`, `updateRankBar`, `MINDMAP_DATA`, Pixel, Mạng, Cây thư mục/URL/Email, Mật khẩu, Word, Flowchart |
| `tin-hoc-tong-quan-on-thi.html` | JS Đấu Phản xạ 60s (24 câu), Flashcard (16), Tự luận (9) & Đề 25 câu | `L1609–L2250` | `BLITZ_BANK` (24), Web Audio, `FLASHCARDS` (16), `ESSAYS` (9), `EXAM_QUESTIONS` (25) + `SubjectProgress` |
| `tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html` | Header Atlas, Masthead, Hộp Nguyên lý gốc 1 câu & Bước 1 | `L67–L206` | Nguyên lý gốc + 3 thẻ Bài 15–16–17 + Bảng giải mã 5 ký hiệu SVG |
| `tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html` | Bước 2: Phòng Trực Quan Hoá 3 khung & Mini-game ghép khối | `L208–L316` | 4 kịch bản SGK (Hình 6.13, 6.14, 6.15, 6.10) + ghép khối Hình 6.4 |
| `tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html` | Bước 3: Thử thách 6 câu kiếm 6 sao (`SubjectProgress`) | `L318–L337` | `#quizContainer`, `#starScoreBadge` |
| `tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html` | JS: TTS, Engine chạy đồng bộ 3 khung, Mini-game, Quiz & Route | `L351–L955` | `selectScenario`, `buildScenarioSteps`, `renderStage`, `PUZZLE_CORRECT`, `QUIZ_DATA`, `onAtlasRoute` |
| `tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html` | Header Atlas, Masthead (chỉ hiện ở `#tong-quan`) & Màn hình 0: Tháp 5 Tầng SVG | `L82–L219` | `#heroMasthead`, `#binRankBadge`, `#binRankFill`, `#panel-tong-quan`, `.khtn-mindmap-stage` |
| `tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html` | Phần I · Ngôn ngữ của Điện (Bài 1–4: Nhị phân, Bit/Byte, 3 Hệ đếm, Toán & Logic) | `L221–L511` | `#panel-bai-1-nhi-phan` (`L221`), `#panel-bai-2-bit-byte` (`L284`), `#panel-bai-3-he-dem` (`L343`), `#panel-bai-4-toan-logic` (`L433`) |
| `tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html` | Phần II · Hoá thân Đời sống (Bài 5–8: Văn bản, Hình ảnh, Âm thanh, Video) | `L513–L743` | `#panel-bai-5-van-ban` (`L513`), `#panel-bai-6-hinh-anh` (`L567`), `#panel-bai-7-am-thanh` (`L644`), `#panel-bai-8-video` (`L694`) |
| `tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html` | Phần III & Tổng kết (Bài 9: Game/CPU, Bài 10: Internet, Bài 11: Luyện tập 3 khu) | `L745–L949` | `#panel-bai-9-phan-mem-game` (`L745`), `#panel-bai-10-internet` (`L794`), `#panel-bai-11-luyen-tap` (`L843`) |
| `tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html` | JS: Route 12 màn hình, 10 Mini-Check, 10 Lab tương tác, Che ô, Phản xạ 60s & 10 Sao | `L951–L1964` | `showStage`, `LEGACY_STAGE_MAP`, `initMiniChecks`, `updateRankBar`, 10 Labs, `BIN_BLITZ_BANK` (20), `BIN_QUIZ` (10) + `SubjectProgress` |

---

## Thông tin đầu vào — SGK Tin học 6 (Kết nối tri thức với cuộc sống)

- **Bộ sách:** Kết nối tri thức với cuộc sống *(Tái bản lần thứ năm)*
- **Nhà xuất bản:** Nhà xuất bản Giáo dục Việt Nam (ISBN `978-604-0-25148-0`)
- **Tác giả:** Nguyễn Chí Công (Tổng Chủ biên), Hà Đặng Cao Tùng (Chủ biên), Đinh Thị Hạnh Mai – Hoàng Thị Mai
- **File PDF gốc:** `08-sgk-Tin-Học-6.pdf` (78 trang)
- **Thư mục ảnh trang gốc:** `pages/page-001.jpg` → `pages/page-078.jpg`
- **Quy luật quy đổi số trang:** `Trang PDF = Trang SGK + 1` *(đồng nhất toàn sách: SGK 2 = PDF 3; SGK 5 = PDF 6; SGK 75 = PDF 76)*

---

## Hướng dẫn tra cứu nhanh

1. **Tìm theo Chủ đề / Chương / Bài:** Nhấp vào link file `.md` tương ứng trong bảng Mục lục bên dưới.
2. **Đối chiếu trang gốc:** Mỗi trang trong file `.md` bắt đầu bằng mốc `<!-- page: PDF XXX | SGK YY | img: ../pages/page-XXX.jpg -->`.
3. **Tìm kiếm nhanh bằng từ khoá:** Dùng tìm kiếm toàn văn trong toàn bộ kho Markdown.

---

## Mục lục toàn bộ sách

| Mục | Tên bài / Phần | Trang SGK | Trang PDF | File Markdown | Trạng thái |
| :--- | :--- | :---: | :---: | :--- | :---: |
| Mở đầu | Bìa, Hướng dẫn sử dụng, Lời nói đầu, Mục lục, Bản quyền | 1–4, 76 | 1–5, 77–78 | [00-thong-tin-sach.md](00-mo-dau/00-thong-tin-sach.md) | ✅ Xong |
| **Chủ đề 1** | **Máy tính và cộng đồng** | **5–15** | **6–16** | `chu-de-01/` | ✅ Xong |
| Bài 1 | Thông tin và dữ liệu | 5–7 | 6–8 | [bai-01-thong-tin-va-du-lieu.md](chu-de-01/bai-01-thong-tin-va-du-lieu.md) | ✅ Xong |
| Bài 2 | Xử lí thông tin | 8–11 | 9–12 | [bai-02-xu-li-thong-tin.md](chu-de-01/bai-02-xu-li-thong-tin.md) | ✅ Xong |
| Bài 3 | Thông tin trong máy tính | 12–15 | 13–16 | [bai-03-thong-tin-trong-may-tinh.md](chu-de-01/bai-03-thong-tin-trong-may-tinh.md) | ✅ Xong |
| **Chủ đề 2** | **Mạng máy tính và Internet** | **16–22** | **17–23** | `chu-de-02/` | ✅ Xong |
| Bài 4 | Mạng máy tính | 16–19 | 17–20 | [bai-04-mang-may-tinh.md](chu-de-02/bai-04-mang-may-tinh.md) | ✅ Xong |
| Bài 5 | Internet | 20–22 | 21–23 | [bai-05-internet.md](chu-de-02/bai-05-internet.md) | ✅ Xong |
| **Chủ đề 3** | **Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin** | **23–36** | **24–37** | `chu-de-03/` | ✅ Xong |
| Bài 6 | Mạng thông tin toàn cầu | 23–27 | 24–28 | [bai-06-mang-thong-tin-toan-cau.md](chu-de-03/bai-06-mang-thong-tin-toan-cau.md) | ✅ Xong |
| Bài 7 | Tìm kiếm thông tin trên Internet | 28–31 | 29–32 | [bai-07-tim-kiem-thong-tin-tren-internet.md](chu-de-03/bai-07-tim-kiem-thong-tin-tren-internet.md) | ✅ Xong |
| Bài 8 | Thư điện tử | 32–36 | 33–37 | [bai-08-thu-dien-tu.md](chu-de-03/bai-08-thu-dien-tu.md) | ✅ Xong |
| **Chủ đề 4** | **Đạo đức, pháp luật và văn hoá trong môi trường số** | **37–41** | **38–42** | `chu-de-04/` | ✅ Xong |
| Bài 9 | An toàn thông tin trên Internet | 37–41 | 38–42 | [bai-09-an-toan-thong-tin-tren-internet.md](chu-de-04/bai-09-an-toan-thong-tin-tren-internet.md) | ✅ Xong |
| **Chủ đề 5** | **Ứng dụng tin học** | **42–62** | **43–63** | `chu-de-05/` | ✅ Xong |
| Bài 10 | Sơ đồ tư duy | 42–47 | 43–48 | [bai-10-so-do-tu-duy.md](chu-de-05/bai-10-so-do-tu-duy.md) | ✅ Xong |
| Bài 11 | Định dạng văn bản | 48–52 | 49–53 | [bai-11-dinh-dang-van-ban.md](chu-de-05/bai-11-dinh-dang-van-ban.md) | ✅ Xong |
| Bài 12 | Trình bày thông tin ở dạng bảng | 53–57 | 54–58 | [bai-12-trinh-bay-thong-tin-o-dang-bang.md](chu-de-05/bai-12-trinh-bay-thong-tin-o-dang-bang.md) | ✅ Xong |
| Bài 13 | Thực hành: Tìm kiếm và thay thế | 58–60 | 59–61 | [bai-13-thuc-hanh-tim-kiem-va-thay-the.md](chu-de-05/bai-13-thuc-hanh-tim-kiem-va-thay-the.md) | ✅ Xong |
| Bài 14 | Thực hành tổng hợp: Hoàn thiện sổ lưu niệm | 61–62 | 62–63 | [bai-14-thuc-hanh-tong-hop-hoan-thien-so-luu-niem.md](chu-de-05/bai-14-thuc-hanh-tong-hop-hoan-thien-so-luu-niem.md) | ✅ Xong |
| **Chủ đề 6** | **Giải quyết vấn đề với sự trợ giúp của máy tính** | **63–74** | **64–75** | `chu-de-06/` | ✅ Xong |
| Bài 15 | Thuật toán | 63–66 | 64–67 | [bai-15-thuat-toan.md](chu-de-06/bai-15-thuat-toan.md) | ✅ Xong |
| Bài 16 | Các cấu trúc điều khiển | 67–70 | 68–71 | [bai-16-cac-cau-truc-dieu-khien.md](chu-de-06/bai-16-cac-cau-truc-dieu-khien.md) | ✅ Xong |
| Bài 17 | Chương trình máy tính | 71–74 | 72–75 | [bai-17-chuong-trinh-may-tinh.md](chu-de-06/bai-17-chuong-trinh-may-tinh.md) | ✅ Xong |
| Phụ lục | Bảng giải thích thuật ngữ | 75 | 76 | [bang-giai-thich-thuat-ngu.md](phu-luc/bang-giai-thich-thuat-ngu.md) | ✅ Xong |
