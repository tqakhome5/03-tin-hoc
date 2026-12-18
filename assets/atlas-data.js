/**
 * assets/atlas-data.js — Cấu Hình Cây Tri Thức & Chỉ Mục 17 Bài Học SGK (Tin học 6 · 6A03)
 * Chuẩn Atlas v3.3.2 Data-Driven (tương tự sidebars.js của Meta Docusaurus):
 * Tách sạch dữ liệu riêng của môn Tin học 6 khỏi động cơ dùng chung assets/atlas-nav.js.
 */
window.SUBJECT_ATLAS_CONFIG = {
  subjectTitle: 'Tin học 6',
  subjectShort: 'Tin học 6',
  subjectClass: 'Lớp 6A03',
  currentSlug: 'tin-hoc-6',
  storagePrefix: 'tin6',
  homeLabel: '🏠 Bản đồ tổng Tin học 6',
  sectionLabel: '6 Chủ đề Tin học 6',
  searchPlaceholder: 'Tìm chủ đề, bài học...',
  searchModalPlaceholder: 'Gõ tên chủ đề, số bài (VD: bai 15, bit, email, scratch)...',
  searchFootHint: 'Cây Tri Thức & 17 Bài SGK Tin học 6',
  searchFilters: [
    { key: 'all', label: 'Tất cả' },
    { key: 'core-on-thi', label: '🏆 Ôn thi 10đ' },
    { key: 'core-nhi-phan', label: '⚡ Chuyên đề 0–1' },
    { key: 'interactive', label: '🎮 Mô phỏng & Quiz' },
    { key: 'cd-6', label: '🧩 Thuật toán' }
  ],
  branchShortTitles: {
    'core-on-thi': '🏆 Trọng tâm & Ôn thi',
    'core-nhi-phan': '⚡ Chuyên đề 0–1 & Thế Giới Số',
    'cd-1': '🖥️ CĐ 1 · Máy tính',
    'cd-2': '🌐 CĐ 2 · Mạng & Internet',
    'cd-3': '🔎 CĐ 3 · Web & Email',
    'cd-4': '🛡️ CĐ 4 · An toàn số',
    'cd-5': '📝 CĐ 5 · Ứng dụng Tin học',
    'cd-6': '🧩 CĐ 6 · Thuật toán'
  },
  flattenPagerFiles: ['tin-hoc-tong-quan-on-thi.html', 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html'],

  /* Cây Tri Thức 4 Tầng (section: 'core' mở sẵn trên index.html; 'subjects' thu gọn mặc định) */
  atlas: [
    {
      key: 'core-on-thi',
      section: 'core',
      title: 'Trung tâm Tổng quan & Ôn thi',
      icon: '🏆',
      accent: 'var(--accent)',
      items: [
        {
          key: 'tq-mindmap',
          title: '🗺️ Mind Map & 4 Nguyên lý gốc',
          href: 'tin-hoc-tong-quan-on-thi.html#tab-mindmap',
          trackKey: 'tin_tab_mindmap',
          keywords: 'mindmap so do tu duy nguyen ly goc tong quan 6 chu de'
        },
        {
          key: 'tq-sim',
          title: '🎮 Phòng Mô phỏng Tin học (6 Lab)',
          href: 'tin-hoc-tong-quan-on-thi.html#tab-sim',
          trackKey: 'tin_tab_sim',
          kind: 'lab',
          keywords: 'mo phong pixel bit byte cay thu muc mang url email mat khau word replace so do khoi scratch'
        },
        {
          key: 'tq-blitz',
          title: '⚡ Đấu Phản xạ 60s (Combo Streak)',
          href: 'tin-hoc-tong-quan-on-thi.html#tab-blitz',
          trackKey: 'tin_tab_blitz',
          kind: 'quiz',
          keywords: 'dau phan xa 60 giay combo streak toc do on nhanh phim tat'
        },
        {
          key: 'tq-traps',
          title: '🃏 6 Bẫy thi & 16 Flashcard',
          href: 'tin-hoc-tong-quan-on-thi.html#tab-traps',
          trackKey: 'tin_tab_traps',
          keywords: 'bay thi hay nham bang so sanh che o flashcard the lat thuat ngu'
        },
        {
          key: 'tq-essay',
          title: '✍️ 9 Tự luận ăn điểm 9–10',
          href: 'tin-hoc-tong-quan-on-thi.html#tab-essay',
          trackKey: 'tin_tab_essay',
          keywords: 'tu luan barem cham y flashcard active recall'
        },
        {
          key: 'tq-exam',
          title: '📝 Đề thi thử 25 câu (Thang 10)',
          href: 'tin-hoc-tong-quan-on-thi.html#tab-exam',
          trackKey: 'tin_tab_exam',
          progType: 'exam-tin6_tonghop',
          kind: 'quiz',
          keywords: 'de thi thu 25 cau thang diem 10 lam lai cau sai'
        }
      ]
    },
    {
      key: 'core-nhi-phan',
      section: 'core',
      title: 'Chuyên đề: 0 & 1 → Thế Giới Số',
      icon: '⚡',
      accent: 'var(--sub-cd2)',
      items: [
        {
          key: 'np-tong-quan',
          title: '🗺️ Bản đồ Toàn cảnh (Tháp 5 Tầng)',
          href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#tong-quan',
          trackKey: 'tin_np_tq',
          keywords: 'toan canh thap 5 tang buc tranh tong the 0 va 1 the gioi so'
        },
        {
          key: 'np-phan-1',
          title: '⚡ Phần I · Ngôn ngữ của Điện',
          href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-1-nhi-phan',
          keywords: 'phan 1 dien transistor bit byte he dem hex cong tru nhan chia logic',
          children: [
            {
              key: 'np-b1',
              title: '1. Vì sao chỉ dùng 0 và 1?',
              href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-1-nhi-phan',
              trackKey: 'tin_np_b1',
              kind: 'lab',
              keywords: 'nhi phan cong tac dien transistor chong nhieu 0v 5v'
            },
            {
              key: 'np-b2',
              title: '2. Từ Bit → Byte → KB..TB',
              href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-2-bit-byte',
              trackKey: 'tin_np_b2',
              kind: 'lab',
              keywords: 'bit byte 8 bit 256 quy luat nhan doi kb mb gb tb 1024'
            },
            {
              key: 'np-b3',
              title: '3. Hệ 10 · Hệ 2 · Hệ 16 (Hex)',
              href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-3-he-dem',
              trackKey: 'tin_np_b3',
              kind: 'lab',
              keywords: 'he dem thap phan nhi phan thap luc phan hex 4 bit'
            },
            {
              key: 'np-b4',
              title: '4. Toán + − × ÷ & Cổng Logic',
              href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-4-toan-logic',
              trackKey: 'tin_np_b4',
              kind: 'lab',
              keywords: 'cong tru nhan chia nhi phan cong logic xor and'
            }
          ]
        },
        {
          key: 'np-phan-2',
          title: '🎨 Phần II · Hoá thân Đời sống',
          href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-5-van-ban',
          keywords: 'phan 2 chu cai so emoji hinh anh rgb am nhac loi noi video fps',
          children: [
            {
              key: 'np-b5',
              title: '5. Văn bản, Chữ số & Emoji',
              href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-5-van-ban',
              trackKey: 'tin_np_b5',
              kind: 'lab',
              keywords: 'van ban chu cai chu so ascii unicode utf8 tieng viet emoji cafe'
            },
            {
              key: 'np-b6',
              title: '6. Hình ảnh (Pixel & RGB)',
              href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-6-hinh-anh',
              trackKey: 'tin_np_b6',
              kind: 'lab',
              keywords: 'hinh anh pixel den trang 1 bit mau rgb 24 bit 16 trieu mau'
            },
            {
              key: 'np-b7',
              title: '7. Âm nhạc & Lời nói',
              href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-7-am-thanh',
              trackKey: 'tin_np_b7',
              kind: 'lab',
              keywords: 'am nhac loi noi song rung lay mau 44100 hz not la 440'
            },
            {
              key: 'np-b8',
              title: '8. Video & Phim ảnh (FPS)',
              href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-8-video',
              trackKey: 'tin_np_b8',
              kind: 'lab',
              keywords: 'video phim anh flipbook fps khung hinh nen video'
            }
          ]
        },
        {
          key: 'np-phan-3',
          title: '🚀 Phần III · Suy nghĩ & Kết nối',
          href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-9-phan-mem-game',
          keywords: 'phan 3 phan mem lap trinh game cpu internet goi tin cap quang wifi',
          children: [
            {
              key: 'np-b9',
              title: '9. Phần mềm, Lập trình & Game',
              href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-9-phan-mem-game',
              trackKey: 'tin_np_b9',
              kind: 'lab',
              keywords: 'phan mem lap trinh scratch python ma may cpu game'
            },
            {
              key: 'np-b10',
              title: '10. Internet gửi 0–1 đi xa',
              href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-10-internet',
              trackKey: 'tin_np_b10',
              kind: 'lab',
              keywords: 'internet goi tin packet ip cap quang wifi router'
            }
          ]
        },
        {
          key: 'np-b11',
          title: '🏆 11. Tổng kết & Phản xạ 60s',
          href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-11-luyen-tap',
          trackKey: 'tin_np_b11',
          lessonId: 'tin6_cd_nhi_phan',
          kind: 'quiz',
          keywords: 'tong ket che o dau phan xa 60s thu thach 10 sao'
        }
      ]
    },
    {
      key: 'cd-1',
      section: 'subjects',
      title: 'CĐ 1. Máy tính & cộng đồng',
      icon: '🖥️',
      accent: 'var(--sub-cd1)',
      items: [
        {
          key: 'cd1-tong',
          title: '📌 Trọng tâm CĐ 1 (Bài 1–3)',
          href: 'tin-hoc-tong-quan-on-thi.html#topic-1',
          trackKey: 'tin_cd1_tong',
          keywords: 'chu de 1 may tinh cong dong thong tin du lieu vat mang tin xu li bit byte'
        },
        {
          key: 'cd1-lab',
          title: '🎨 Lab Pixel 8×8 & Đổi Bit/Byte',
          href: 'tin-hoc-tong-quan-on-thi.html#sim-pixel',
          trackKey: 'tin_lab_pixel',
          kind: 'lab',
          keywords: 'pixel 8x8 day bit 0 1 doi don vi byte kb mb gb tb 1024'
        }
      ]
    },
    {
      key: 'cd-2',
      section: 'subjects',
      title: 'CĐ 2. Mạng & Internet',
      icon: '🌐',
      accent: 'var(--sub-cd2)',
      items: [
        {
          key: 'cd2-tong',
          title: '📌 Trọng tâm CĐ 2 (Bài 4–5)',
          href: 'tin-hoc-tong-quan-on-thi.html#topic-2',
          trackKey: 'tin_cd2_tong',
          keywords: 'chu de 2 mang may tinh internet 3 thanh phan 4 dac diem wifi switch router'
        },
        {
          key: 'cd2-lab',
          title: '📡 Lab Sơ đồ Mạng Hình 2.1',
          href: 'tin-hoc-tong-quan-on-thi.html#sim-net',
          trackKey: 'tin_lab_net',
          kind: 'lab',
          keywords: 'so do mang hinh 2.1 switch wireless router thiet bi dau cuoi ket noi'
        }
      ]
    },
    {
      key: 'cd-3',
      section: 'subjects',
      title: 'CĐ 3. Lưu trữ, Tìm kiếm & Email',
      icon: '🔎',
      accent: 'var(--sub-cd3)',
      items: [
        {
          key: 'cd3-tong',
          title: '📌 Trọng tâm CĐ 3 (Bài 6–8)',
          href: 'tin-hoc-tong-quan-on-thi.html#topic-3',
          trackKey: 'tin_cd3_tong',
          keywords: 'chu de 3 luu tru tim kiem www trang web website trinh duyen may tim kiem thu dien tu email'
        },
        {
          key: 'cd3-lab',
          title: '📂 Lab Cây thư mục, URL & Email',
          href: 'tin-hoc-tong-quan-on-thi.html#sim-url-folder',
          trackKey: 'tin_lab_url_folder',
          kind: 'lab',
          keywords: 'cay thu muc tep tin folder file giai phau url dia chi email hop le'
        }
      ]
    },
    {
      key: 'cd-4',
      section: 'subjects',
      title: 'CĐ 4. Đạo đức & An toàn số',
      icon: '🛡️',
      accent: 'var(--sub-cd4)',
      items: [
        {
          key: 'cd4-tong',
          title: '📌 Trọng tâm CĐ 4 (Bài 9)',
          href: 'tin-hoc-tong-quan-on-thi.html#topic-4',
          trackKey: 'tin_cd4_tong',
          keywords: 'chu de 4 dao duc phap luat an toan internet 5 quy tac vang bat nat lua dao'
        },
        {
          key: 'cd4-lab',
          title: '🔐 Lab Kiểm tra Mật khẩu An toàn',
          href: 'tin-hoc-tong-quan-on-thi.html#sim-password',
          trackKey: 'tin_lab_password',
          kind: 'lab',
          keywords: 'kiem tra mat khau manh bao mat tai khoan 5 quy tac an toan mang'
        }
      ]
    },
    {
      key: 'cd-5',
      section: 'subjects',
      title: 'CĐ 5. Ứng dụng Tin học & Word',
      icon: '📝',
      accent: 'var(--sub-cd5)',
      items: [
        {
          key: 'cd5-tong',
          title: '📌 Trọng tâm CĐ 5 (Bài 10–14)',
          href: 'tin-hoc-tong-quan-on-thi.html#topic-5',
          trackKey: 'tin_cd5_tong',
          keywords: 'chu de 5 ung dung tin hoc so do tu duy word dinh dang doan trang bang find replace so luu niem'
        },
        {
          key: 'cd5-lab',
          title: '📄 Lab Soạn thảo Word & Replace',
          href: 'tin-hoc-tong-quan-on-thi.html#sim-word',
          trackKey: 'tin_lab_word',
          kind: 'lab',
          keywords: 'word paragraph page setup orientation find replace kem dua hau kem xoai'
        }
      ]
    },
    {
      key: 'cd-6',
      section: 'subjects',
      title: 'CĐ 6. Thuật toán & Sơ đồ khối',
      icon: '🧩',
      accent: 'var(--sub-cd6)',
      items: [
        {
          key: 'cd6-bai-15-17',
          title: '🚀 Bài 15–16–17 (Bài giảng 5 phút)',
          href: 'tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html',
          trackKey: 'tin_bai_15_16_17',
          lessonId: 'tin6_bai_15_16_17',
          kind: 'lab',
          keywords: 'bai 15 bai 16 bai 17 thuat toan so do khoi 3 cau truc dieu khien chuong trinh scratch',
          children: [
            {
              key: 'cd6-step1',
              title: '💡 Bước 1: Nguyên lý & 5 ký hiệu',
              href: 'tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html#step-1-learn',
              trackKey: 'tin_b1517_s1',
              keywords: 'nguyen ly goc 5 ky hieu so do khoi oval binh hanh chu nhat hinh thoi mui ten'
            },
            {
              key: 'cd6-step2',
              title: '🎮 Bước 2: Phòng chạy 3 khung & Ghép khối',
              href: 'tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html#step-2-lab',
              trackKey: 'tin_b1517_s2',
              kind: 'lab',
              keywords: 'mo phong 3 khung so do khoi scratch san khau ghep khoi hinh 6.4'
            },
            {
              key: 'cd6-step3',
              title: '⭐ Bước 3: Thử thách 6 câu kiếm 6 sao',
              href: 'tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html#step-3-quiz',
              trackKey: 'tin_b1517_s3',
              lessonId: 'tin6_bai_15_16_17',
              kind: 'quiz',
              keywords: 'thu thach 6 cau 6 sao quiz bai 15 16 17'
            }
          ]
        },
        {
          key: 'cd6-tong',
          title: '📌 Trọng tâm CĐ 6 trên Mind Map',
          href: 'tin-hoc-tong-quan-on-thi.html#topic-6',
          trackKey: 'tin_cd6_tong',
          keywords: 'tong quan chu de 6 thuat toan tuan tu re nhanh lap'
        },
        {
          key: 'cd6-lab-flow',
          title: '🔀 Lab Chạy từng bước Sơ đồ khối',
          href: 'tin-hoc-tong-quan-on-thi.html#sim-flow',
          trackKey: 'tin_lab_flow',
          kind: 'lab',
          keywords: 'mo phong so do khoi flowchart tuan tu re nhanh lap scratch'
        }
      ]
    }
  ],

  /* Chỉ mục sâu toàn bộ 17 bài học SGK Tin học 6 (Kết nối tri thức) */
  lessonsIndex: [
    { title: 'Bài 1. Thông tin và dữ liệu', path: 'CĐ 1 · Máy tính & cộng đồng (SGK tr. 5–7)', href: 'tin-hoc-tong-quan-on-thi.html#topic-1', cat: 'cd-1', kw: 'thong tin du lieu vat mang tin bai 1' },
    { title: 'Bài 2. Xử lí thông tin', path: 'CĐ 1 · Máy tính & cộng đồng (SGK tr. 8–11)', href: 'tin-hoc-tong-quan-on-thi.html#topic-1', cat: 'cd-1', kw: 'thu nhan luu tru xu li truyen thong tin bo nho cpu thiet bi vao ra bai 2' },
    { title: 'Bài 3. Thông tin trong máy tính', path: 'CĐ 1 · Máy tính & cộng đồng (SGK tr. 12–15)', href: 'tin-hoc-tong-quan-on-thi.html#sim-pixel', cat: 'cd-1', kw: 'bit byte day bit 0 1 pixel kb mb gb tb 1024 the nho 16gb bai 3' },
    { title: 'Bài 4. Mạng máy tính', path: 'CĐ 2 · Mạng máy tính & Internet (SGK tr. 16–19)', href: 'tin-hoc-tong-quan-on-thi.html#sim-net', cat: 'cd-2', kw: 'mang may tinh 3 thanh phan dau cuoi ket noi phan mem switch router wifi bai 4' },
    { title: 'Bài 5. Internet', path: 'CĐ 2 · Mạng máy tính & Internet (SGK tr. 20–22)', href: 'tin-hoc-tong-quan-on-thi.html#topic-2', cat: 'cd-2', kw: 'internet 4 dac diem toan cau tuong tac de tiep can khong chu so huu bai 5' },
    { title: 'Bài 6. Mạng thông tin toàn cầu', path: 'CĐ 3 · Lưu trữ, tìm kiếm & Email (SGK tr. 23–27)', href: 'tin-hoc-tong-quan-on-thi.html#sim-url-folder', cat: 'cd-3', kw: 'sieu van ban hypertext trang web website trang chu homepage www trinh duyet url bai 6' },
    { title: 'Bài 7. Tìm kiếm thông tin trên Internet', path: 'CĐ 3 · Lưu trữ, tìm kiếm & Email (SGK tr. 28–31)', href: 'tin-hoc-tong-quan-on-thi.html#topic-3', cat: 'cd-3', kw: 'may tim kiem google bing tu khoa ngoac kep bai 7' },
    { title: 'Bài 8. Thư điện tử', path: 'CĐ 3 · Lưu trữ, tìm kiếm & Email (SGK tr. 32–36)', href: 'tin-hoc-tong-quan-on-thi.html#sim-url-folder', cat: 'cd-3', kw: 'thu dien tu email ten dang nhap a cong may chu gmail bai 8' },
    { title: 'Bài 9. An toàn thông tin trên Internet', path: 'CĐ 4 · Đạo đức & An toàn số (SGK tr. 37–41)', href: 'tin-hoc-tong-quan-on-thi.html#sim-password', cat: 'cd-4', kw: '5 quy tac vang an toan internet mat khau manh virus bat nat lua dao bai 9' },
    { title: 'Bài 10. Sơ đồ tư duy', path: 'CĐ 5 · Ứng dụng tin học (SGK tr. 42–47)', href: 'tin-hoc-tong-quan-on-thi.html#topic-5', cat: 'cd-5', kw: 'so do tu duy mindmap tony buzan mindmaple lite chu de chinh nhanh bai 10' },
    { title: 'Bài 11. Định dạng văn bản', path: 'CĐ 5 · Ứng dụng tin học (SGK tr. 48–52)', href: 'tin-hoc-tong-quan-on-thi.html#sim-word', cat: 'cd-5', kw: 'dinh dang doan paragraph trang page setup margins orientation size print word bai 11' },
    { title: 'Bài 12. Trình bày thông tin ở dạng bảng', path: 'CĐ 5 · Ứng dụng tin học (SGK tr. 53–57)', href: 'tin-hoc-tong-quan-on-thi.html#topic-5', cat: 'cd-5', kw: 'tao bang insert table chen xoa hang cot gop o merge cells bai 12' },
    { title: 'Bài 13. Thực hành: Tìm kiếm và thay thế', path: 'CĐ 5 · Ứng dụng tin học (SGK tr. 58–60)', href: 'tin-hoc-tong-quan-on-thi.html#sim-word', cat: 'cd-5', kw: 'tim kiem thay the find replace replace all kem dua hau kem xoai bai 13' },
    { title: 'Bài 14. Thực hành tổng hợp: Hoàn thiện sổ lưu niệm', path: 'CĐ 5 · Ứng dụng tin học (SGK tr. 61–62)', href: 'tin-hoc-tong-quan-on-thi.html#topic-5', cat: 'cd-5', kw: 'so luu niem trang bia thuc hanh tong hop bai 14' },
    { title: 'Bài 15. Thuật toán', path: 'CĐ 6 · Thuật toán & Sơ đồ khối (SGK tr. 63–66)', href: 'tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html#step-1-learn', cat: 'cd-6', kw: 'thuat toan dau vao dau ra liet ke so do khoi 5 ky hieu hinh 6.4 bai 15' },
    { title: 'Bài 16. Các cấu trúc điều khiển', path: 'CĐ 6 · Thuật toán & Sơ đồ khối (SGK tr. 67–70)', href: 'tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html#step-2-lab', cat: 'cd-6', kw: 'tuan tu re nhanh thieu du lap dieu kien dung hinh 6.10 bai 16' },
    { title: 'Bài 17. Chương trình máy tính', path: 'CĐ 6 · Thuật toán & Sơ đồ khối (SGK tr. 71–74)', href: 'tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html#step-2-lab', cat: 'cd-6', kw: 'chuong trinh may tinh ngon ngu lap trinh scratch python hinh 6.13 6.14 6.15 bai 17' },
    { title: 'Chuyên đề sâu: Vì sao 0 và 1 tạo nên cả Thế Giới Số?', path: 'Chuyên đề Nguyên lý gốc · 12 màn hình · 10 Lab tương tác', href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#tong-quan', cat: 'core-nhi-phan', kind: 'lab', kw: 'nhi phan bit byte hex thap luc phan cong tru nhan chia cong logic xor and utf8 rgb am thanh video fps game lap trinh cpu internet goi tin' }
  ],

  /* Cầu nối liên kết giữa bài giảng và Trung tâm Ôn thi */
  crossLinks: {
    'tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html': {
      label: '🏆 Mở Trung tâm Tổng quan & Ôn thi 10 điểm (6 Chủ đề · 25 câu)',
      href: 'tin-hoc-tong-quan-on-thi.html#tab-exam'
    },
    'tin-hoc-tong-quan-on-thi.html': {
      label: '⚡ Khám phá chuyên đề sâu: Vì sao 0 và 1 tạo nên cả Thế Giới Số? (12 bài · 10 Lab)',
      href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#tong-quan'
    },
    'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html': {
      label: '🏆 Quay lại Trung tâm Tổng quan & Ôn thi 10 điểm Tin học 6',
      href: 'tin-hoc-tong-quan-on-thi.html'
    }
  },

  autoCollapsePages: [],

  /* Ánh xạ hash mặc định & tương thích ngược */
  legacyHashMap: {
    'tin-hoc-tong-quan-on-thi.html': {
      '': '#tab-mindmap',
      '#mindmap': '#tab-mindmap',
      '#sim': '#tab-sim',
      '#blitz': '#tab-blitz',
      '#traps': '#tab-traps',
      '#essay': '#tab-essay',
      '#exam': '#tab-exam'
    },
    'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html': {
      '': '#tong-quan',
      '#start': '#tong-quan',
      '#ch-1-ban-chat': '#bai-1-nhi-phan',
      '#ch-2-bit-byte': '#bai-2-bit-byte',
      '#ch-3-he-dem': '#bai-3-he-dem',
      '#ch-4-van-ban': '#bai-5-van-ban',
      '#ch-5-anh-am-thanh': '#bai-6-hinh-anh',
      '#ch-6-video-game': '#bai-8-video',
      '#ch-7-internet-tong-the': '#bai-10-internet',
      '#ch-8-luyen-tap': '#bai-11-luyen-tap'
    }
  }
};
