# Sổ Cái 2 Chiều — Tin học 6 (Lớp 6A03)

> **Link Web GitHub Pages:** `https://tqakhome5.github.io/03-tin-hoc/`  
> **Kho GitHub (Public):** https://github.com/tqakhome5/03-tin-hoc

---

## DANH MỤC SẢN PHẨM ĐẦU RA (DELIVERABLES REGISTRY)

| STT | Chủ đề / Phân môn | Tên sản phẩm / Bài học | File nguồn | Trạng thái | Ghi chú |
| :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | Hạ tầng | Cổng Học Tập Tin học 6 | [index.html](index.html) | ✅ Đã xuất bản | Giao diện tối giản Lớp 6A03, lọc 6 Chủ đề (17 bài), nút vào Trung tâm Ôn thi |
| 2 | Tổng hợp | Trung tâm Tổng quan & Ôn thi 10 điểm Tin học 6 | [tin-hoc-tong-quan-on-thi.html](tin-hoc-tong-quan-on-thi.html) | ✅ Đã xuất bản | 5 Tab: Mind Map SVG + 4 Mô phỏng Tin học + Bẫy & 16 Flashcard + 9 Tự luận + Đề thi thử 25 câu |
| 3 | Chủ đề 6 | Bài giảng 5 phút: Bài 15, 16, 17 — Thuật toán, Sơ đồ khối & Chương trình máy tính | [tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html](tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html) | ✅ Đã xuất bản | 3 bước: Hiểu nhanh 2 phút + Phòng trực quan hoá 3 khung đồng bộ (Sơ đồ khối ↔ Scratch ↔ Sân khấu) + Mini-game ghép khối + 6 câu 6 sao |
| 4 | Hạ tầng | Thư viện dùng chung (Dark Mode + TTS + Share) | [assets/common.js](assets/common.js) | ✅ Sẵn sàng | Key `tin_hoc_6_theme`, TTS `< 170` ký tự, `#ttsBar` |
| 5 | Hạ tầng | Quy tắc Fast-Path & GitHub Issues | [GEMINI.md](GEMINI.md) | ✅ Sẵn sàng | 6 quy tắc tối ưu tốc độ & xuất bản |

### CODE MAP (Định vị mã nguồn cho các file HTML tổng hợp > 500 dòng)

| File HTML | Khu vực / Section | Khoảng dòng (`StartLine–EndLine`) | Ghi chú nhanh |
| :--- | :--- | :---: | :--- |
| `tin-hoc-tong-quan-on-thi.html` | Header & Thanh 5 Tab | `L48–L100` | Nút về `index.html`, Chia sẻ, Dark Mode, 5 Tab |
| `tin-hoc-tong-quan-on-thi.html` | Tab 1: Mind Map SVG 6 Chủ đề & 4 Nguyên lý gốc (HTML) | `L105–L233` | SVG click được `#mm-1`..`#mm-6` + `#mmDetailBox` |
| `tin-hoc-tong-quan-on-thi.html` | Tab 2: 4 Mô phỏng tương tác Tin học (HTML) | `L236–L495` | Pixel 8×8/Đơn vị (`L240`), Mạng/Email (`L293`), Word/Replace (`L391`), Sơ đồ khối/Scratch (`L448`) |
| `tin-hoc-tong-quan-on-thi.html` | Tab 3: 6 Bẫy hay ra thi & 16 Flashcard (HTML) | `L498–L562` | 6 cặp hay nhầm + lưới thẻ lật `#flashcardsGrid` |
| `tin-hoc-tong-quan-on-thi.html` | Tab 4: 9 Câu Tự luận ăn điểm 9–10 (HTML) | `L565–L573` | `#essayList` (render từ `ESSAYS`) |
| `tin-hoc-tong-quan-on-thi.html` | Tab 5: Đề Thi Thử 25 câu thang 10 (HTML) | `L576–L611` | `#examQuestionsContainer`, `#examResultBanner`, `#retryWrongBtn` |
| `tin-hoc-tong-quan-on-thi.html` | JS Tab 1 & 4 Mô phỏng (Pixel, Mạng, Word, Flowchart) | `L622–L1187` | `MINDMAP_DATA`, `PIXEL_PRESETS`, `NET_DEVICES`, Word Replace, `buildFlowSteps` |
| `tin-hoc-tong-quan-on-thi.html` | JS Tab 3, 4, 5 (Flashcard, Tự luận, Đề thi thử 25 câu) | `L1188–L1541` | `FLASHCARDS` (16), `ESSAYS` (9), `EXAM_QUESTIONS` (25), chấm điểm & làm lại câu sai |
| `tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html` | Hero & Bước 1: Hiểu nhanh 2 phút + 5 ký hiệu Sơ đồ khối SVG | `L76–L231` | 3 thẻ Bài 15–16–17 + Bảng giải mã 5 ký hiệu chuẩn SGK |
| `tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html` | Bước 2: Phòng Trực Quan Hoá 3 khung & Mini-game ghép khối | `L234–L348` | 4 kịch bản SGK (Hình 6.13, 6.14, 6.15, 6.10) + ghép khối Hình 6.4 |
| `tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html` | Bước 3: Thử thách 6 câu kiếm 6 sao (HTML) | `L351–L371` | `#quizContainer`, `#starScoreBadge` |
| `tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html` | JS: TTS, Engine chạy đồng bộ 3 khung, Mini-game & Quiz 6 sao | `L386–L984` | `selectScenario`, `buildScenarioSteps`, `renderStage`, `PUZZLE_CORRECT`, `QUIZ_DATA` |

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
