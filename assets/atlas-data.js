/**
 * assets/atlas-data.js — Cấu Hình Cây Tri Thức 3 Nhánh Sống & Chỉ Mục 17 Bài SGK (Tin học 6 · 6A03)
 * Chuẩn Atlas v4.2 (sgk-to-web v4.2):
 * - Nhánh B (section: 'core'): Cổng môn học + Nút tự sinh "⚡ Chọn nhanh 17 Bài" + 🏆 Trung tâm Ôn thi 10 điểm
 * - Nhánh A (section: 'subjects'): 6 Chủ đề SGK 1 Tập (mỗi Chủ đề đúng 4 lá bất biến: Ôn 5p · Lab · Bẫy & Tự luận · 5 sao)
 * - Nhánh C (cuối 'subjects', thu gọn): 💡 Chuyên đề Mở rộng & Giải đáp (0 & 1 Thế Giới Số + Phòng 3 khung Scratch)
 */
window.SUBJECT_ATLAS_CONFIG = {
  subjectTitle: 'Tin học 6',
  subjectShort: 'Tin học 6',
  subjectClass: 'Lớp 6A03',
  currentSlug: 'tin-hoc-6',
  storagePrefix: 'tin6',
  homeLabel: '🏠 Bản đồ tổng Tin học 6',
  sectionLabel: '6 Chủ đề SGK Tin học 6',
  searchPlaceholder: 'Tìm chủ đề, bài học...',
  searchModalPlaceholder: 'Gõ tên chủ đề, số bài (VD: bai 15, bit, email, scratch)...',
  searchFootHint: 'Cây Tri Thức & 17 Bài SGK Tin học 6',
  searchFilters: [
    { key: 'all', label: 'Tất cả' },
    { key: 'core-on-thi', label: '🏆 Ôn thi 10đ' },
    { key: 'interactive', label: '🧪 Lab & Quiz' },
    { key: 'cd-5', label: '📝 Word' },
    { key: 'cd-6', label: '🧩 Thuật toán' }
  ],
  branchShortTitles: {
    'core-on-thi': '🏆 Ôn thi 10 điểm',
    'cd-1': '🖥️ CĐ 1 · Máy tính',
    'cd-2': '🌐 CĐ 2 · Mạng & Internet',
    'cd-3': '🔎 CĐ 3 · Web & Email',
    'cd-4': '🛡️ CĐ 4 · An toàn số',
    'cd-5': '📝 CĐ 5 · Ứng dụng Tin học',
    'cd-6': '🧩 CĐ 6 · Thuật toán',
    'chuyen-de-mo-rong': '💡 Chuyên đề Mở rộng'
  },
  flattenPagerFiles: ['tin-hoc-tong-quan-on-thi.html', 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html'],

  atlas: [
    /* NHÁNH B: TRUNG TÂM ÔN THI 10 ĐIỂM (GIỮ NGUYÊN 100%) */
    {
      key: 'core-on-thi',
      section: 'core',
      title: 'Trung tâm Ôn thi 10 điểm',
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

    /* NHÁNH A: KHUNG SÁCH CỐ ĐỊNH — 6 CHỦ ĐỀ (4 LÁ BẤT BIẾN / CHỦ ĐỀ) */
    {
      key: 'cd-1',
      section: 'subjects',
      title: 'CĐ 1. Máy tính & cộng đồng',
      icon: '🖥️',
      accent: 'var(--sub-cd1)',
      items: [
        {
          key: 'cd1-ly-thuyet',
          title: '⚡ Ôn 5p từng bài (Bài 1–3)',
          href: 'chu-de-01-may-tinh-va-cong-dong.html#ly-thuyet',
          trackKey: 'tin_cd1_lt',
          keywords: 'chu de 1 bai 1 bai 2 bai 3 thong tin du lieu vat mang tin xu li bit byte kb mb gb tb'
        },
        {
          key: 'cd1-lab',
          title: '🧪 Lab Bit/Byte & Pixel 8×8',
          href: 'chu-de-01-may-tinh-va-cong-dong.html#lab',
          trackKey: 'tin_cd1_lab',
          kind: 'lab',
          keywords: 'mo phong pixel 8x8 bit byte doi don vi the nho 16gb'
        },
        {
          key: 'cd1-tu-luan',
          title: '✍️ Bẫy & Tự luận CĐ 1',
          href: 'chu-de-01-may-tinh-va-cong-dong.html#tu-luan',
          trackKey: 'tin_cd1_tl',
          keywords: 'bay thi tu luan doi don vi 1024'
        },
        {
          key: 'cd1-quiz',
          title: '⭐ Thử thách 5 sao CĐ 1',
          href: 'chu-de-01-may-tinh-va-cong-dong.html#quiz',
          trackKey: 'tin_cd1_qz',
          lessonId: 'cd01',
          kind: 'quiz',
          keywords: 'quiz thu thach 5 sao chu de 1'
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
          key: 'cd2-ly-thuyet',
          title: '⚡ Ôn 5p từng bài (Bài 4–5)',
          href: 'chu-de-02-mang-va-internet.html#ly-thuyet',
          trackKey: 'tin_cd2_lt',
          keywords: 'chu de 2 bai 4 bai 5 mang may tinh 3 thanh phan internet isp 4 dac diem'
        },
        {
          key: 'cd2-lab',
          title: '🧪 Lab Mạng LAN & Internet',
          href: 'chu-de-02-mang-va-internet.html#lab',
          trackKey: 'tin_cd2_lab',
          kind: 'lab',
          keywords: 'mo phong so do mang hinh 2.1 switch wireless router wifi isp'
        },
        {
          key: 'cd2-tu-luan',
          title: '✍️ Bẫy & Tự luận CĐ 2',
          href: 'chu-de-02-mang-va-internet.html#tu-luan',
          trackKey: 'tin_cd2_tl',
          keywords: 'bay thi tu luan dau cuoi ket noi khong chu so huu'
        },
        {
          key: 'cd2-quiz',
          title: '⭐ Thử thách 5 sao CĐ 2',
          href: 'chu-de-02-mang-va-internet.html#quiz',
          trackKey: 'tin_cd2_qz',
          lessonId: 'cd02',
          kind: 'quiz',
          keywords: 'quiz thu thach 5 sao chu de 2'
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
          key: 'cd3-ly-thuyet',
          title: '⚡ Ôn 5p từng bài (Bài 6–8)',
          href: 'chu-de-03-luu-tru-tim-kiem.html#ly-thuyet',
          trackKey: 'tin_cd3_lt',
          keywords: 'chu de 3 bai 6 bai 7 bai 8 www trang web website trinh duyet tu khoa email'
        },
        {
          key: 'cd3-lab',
          title: '🧪 Lab URL, Từ khoá & Email',
          href: 'chu-de-03-luu-tru-tim-kiem.html#lab',
          trackKey: 'tin_cd3_lab',
          kind: 'lab',
          keywords: 'giai phau url ngoac kep tim kiem google kiem tra email'
        },
        {
          key: 'cd3-tu-luan',
          title: '✍️ Bẫy & Tự luận CĐ 3',
          href: 'chu-de-03-luu-tru-tim-kiem.html#tu-luan',
          trackKey: 'tin_cd3_tl',
          keywords: 'bay thi tu luan trinh duyet may tim kiem thu rac'
        },
        {
          key: 'cd3-quiz',
          title: '⭐ Thử thách 5 sao CĐ 3',
          href: 'chu-de-03-luu-tru-tim-kiem.html#quiz',
          trackKey: 'tin_cd3_qz',
          lessonId: 'cd03',
          kind: 'quiz',
          keywords: 'quiz thu thach 5 sao chu de 3'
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
          key: 'cd4-ly-thuyet',
          title: '⚡ Ôn 5p từng bài (Bài 9)',
          href: 'chu-de-04-an-toan-thong-tin.html#ly-thuyet',
          trackKey: 'tin_cd4_lt',
          keywords: 'chu de 4 bai 9 an toan internet 5 quy tac vang virus bat nat lua dao'
        },
        {
          key: 'cd4-lab',
          title: '🧪 Lab Mật khẩu & 5 Quy tắc',
          href: 'chu-de-04-an-toan-thong-tin.html#lab',
          trackKey: 'tin_cd4_lab',
          kind: 'lab',
          keywords: 'kiem tra mat khau manh khien 5 quy tac vang an toan mang'
        },
        {
          key: 'cd4-tu-luan',
          title: '✍️ Bẫy & Tự luận CĐ 4',
          href: 'chu-de-04-an-toan-thong-tin.html#tu-luan',
          trackKey: 'tin_cd4_tl',
          keywords: 'bay thi tu luan dang xuat bao ve tai khoan'
        },
        {
          key: 'cd4-quiz',
          title: '⭐ Thử thách 5 sao CĐ 4',
          href: 'chu-de-04-an-toan-thong-tin.html#quiz',
          trackKey: 'tin_cd4_qz',
          lessonId: 'cd04',
          kind: 'quiz',
          keywords: 'quiz thu thach 5 sao chu de 4'
        }
      ]
    },
    {
      key: 'cd-5',
      section: 'subjects',
      title: 'CĐ 5. Ứng dụng Tin học',
      icon: '📝',
      accent: 'var(--sub-cd5)',
      items: [
        {
          key: 'cd5-ly-thuyet',
          title: '⚡ Ôn 5p từng bài (Bài 10–14)',
          href: 'chu-de-05-ung-dung-tin-hoc.html#ly-thuyet',
          trackKey: 'tin_cd5_lt',
          keywords: 'chu de 5 bai 10 bai 11 bai 12 bai 13 bai 14 so do tu duy word paragraph page setup table replace so luu niem'
        },
        {
          key: 'cd5-lab',
          title: '🧪 Lab Word, Bảng & Replace',
          href: 'chu-de-05-ung-dung-tin-hoc.html#lab',
          trackKey: 'tin_cd5_lab',
          kind: 'lab',
          keywords: 'mo phong word can le orientation merge cells replace all dua hau xoai'
        },
        {
          key: 'cd5-tu-luan',
          title: '✍️ Bẫy & Tự luận CĐ 5',
          href: 'chu-de-05-ung-dung-tin-hoc.html#tu-luan',
          trackKey: 'tin_cd5_tl',
          keywords: 'bay thi tu luan columns rows cover page text from file'
        },
        {
          key: 'cd5-quiz',
          title: '⭐ Thử thách 5 sao CĐ 5',
          href: 'chu-de-05-ung-dung-tin-hoc.html#quiz',
          trackKey: 'tin_cd5_qz',
          lessonId: 'cd05',
          kind: 'quiz',
          keywords: 'quiz thu thach 5 sao chu de 5'
        }
      ]
    },
    {
      key: 'cd-6',
      section: 'subjects',
      title: 'CĐ 6. Thuật toán & Chương trình',
      icon: '🧩',
      accent: 'var(--sub-cd6)',
      items: [
        {
          key: 'cd6-ly-thuyet',
          title: '⚡ Ôn 5p từng bài (Bài 15–17)',
          href: 'chu-de-06-thuat-toan-chuong-trinh.html#ly-thuyet',
          trackKey: 'tin_cd6_lt',
          keywords: 'chu de 6 bai 15 bai 16 bai 17 thuat toan so do khoi tuan tu re nhanh lap chuong trinh scratch'
        },
        {
          key: 'cd6-lab',
          title: '🧪 Lab Sơ đồ khối ↔ Scratch',
          href: 'chu-de-06-thuat-toan-chuong-trinh.html#lab',
          trackKey: 'tin_cd6_lab',
          kind: 'lab',
          keywords: 'chay tung buoc so do khoi flowchart scratch hinh 6.10 6.13 6.14'
        },
        {
          key: 'cd6-tu-luan',
          title: '✍️ Bẫy & Tự luận CĐ 6',
          href: 'chu-de-06-thuat-toan-chuong-trinh.html#tu-luan',
          trackKey: 'tin_cd6_tl',
          keywords: 'bay thi tu luan hinh 6.4 6.11 6.12 diem trung binh'
        },
        {
          key: 'cd6-quiz',
          title: '⭐ Thử thách 5 sao CĐ 6',
          href: 'chu-de-06-thuat-toan-chuong-trinh.html#quiz',
          trackKey: 'tin_cd6_qz',
          lessonId: 'cd06',
          kind: 'quiz',
          keywords: 'quiz thu thach 5 sao chu de 6'
        }
      ]
    },

    /* NHÁNH C: CHUYÊN ĐỀ MỞ RỘNG & GIẢI ĐÁP (GIỮ NGUYÊN 2 TRANG XỊN ĐÃ CÓ) */
    {
      key: 'chuyen-de-mo-rong',
      section: 'subjects',
      title: 'Chuyên đề Mở rộng & Giải đáp',
      icon: '💡',
      accent: 'var(--sub-cd2)',
      items: [
        {
          key: 'cd-nhi-phan',
          title: '⚡ Vì sao 0 & 1 tạo Thế Giới Số?',
          href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#tong-quan',
          trackKey: 'tin_np_tq',
          lessonId: 'tin6_cd_nhi_phan',
          kind: 'lab',
          keywords: 'nhi phan bit byte hex thap luc phan cong logic utf8 rgb am thanh video fps game cpu internet',
          children: [
            { key: 'np-tq', title: '🗺️ Tháp 5 Tầng Toàn cảnh', href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#tong-quan', trackKey: 'tin_np_tq' },
            { key: 'np-b1', title: '1. Công tắc 0V/5V & Nhị phân', href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-1-nhi-phan', trackKey: 'tin_np_b1', kind: 'lab' },
            { key: 'np-b2', title: '2. Từ Bit → Byte → KB..TB', href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-2-bit-byte', trackKey: 'tin_np_b2', kind: 'lab' },
            { key: 'np-b3', title: '3. Hệ 10 · Hệ 2 · Hệ 16 (Hex)', href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-3-he-dem', trackKey: 'tin_np_b3', kind: 'lab' },
            { key: 'np-b4', title: '4. Toán + − × ÷ & Cổng Logic', href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-4-toan-logic', trackKey: 'tin_np_b4', kind: 'lab' },
            { key: 'np-b5', title: '5. Văn bản, Chữ số & Emoji', href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-5-van-ban', trackKey: 'tin_np_b5', kind: 'lab' },
            { key: 'np-b6', title: '6. Hình ảnh (Pixel & RGB)', href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-6-hinh-anh', trackKey: 'tin_np_b6', kind: 'lab' },
            { key: 'np-b7', title: '7. Âm nhạc & Lời nói', href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-7-am-thanh', trackKey: 'tin_np_b7', kind: 'lab' },
            { key: 'np-b8', title: '8. Video & Phim ảnh (FPS)', href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-8-video', trackKey: 'tin_np_b8', kind: 'lab' },
            { key: 'np-b9', title: '9. Phần mềm, Lập trình & Game', href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-9-phan-mem-game', trackKey: 'tin_np_b9', kind: 'lab' },
            { key: 'np-b10', title: '10. Internet gửi 0–1 đi xa', href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-10-internet', trackKey: 'tin_np_b10', kind: 'lab' },
            { key: 'np-b11', title: '🏆 11. Tổng kết & 10 Sao', href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#bai-11-luyen-tap', trackKey: 'tin_np_b11', lessonId: 'tin6_cd_nhi_phan', kind: 'quiz' }
          ]
        },
        {
          key: 'cd-bai-15-17',
          title: '🚀 Phòng 3 khung: Sơ đồ khối ↔ Scratch',
          href: 'tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html#step-1-learn',
          trackKey: 'tin_bai_15_16_17',
          lessonId: 'tin6_bai_15_16_17',
          kind: 'lab',
          keywords: 'bai 15 16 17 phong 3 khung dong bo so do khoi scratch san khau ghep khoi hinh 6.4',
          children: [
            { key: 'b1517-s1', title: '💡 Bước 1: Nguyên lý & 5 ký hiệu', href: 'tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html#step-1-learn', trackKey: 'tin_b1517_s1' },
            { key: 'b1517-s2', title: '🎮 Bước 2: Chạy 3 khung & Ghép khối', href: 'tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html#step-2-lab', trackKey: 'tin_b1517_s2', kind: 'lab' },
            { key: 'b1517-s3', title: '⭐ Bước 3: Thử thách 6 sao', href: 'tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html#step-3-quiz', trackKey: 'tin_b1517_s3', lessonId: 'tin6_bai_15_16_17', kind: 'quiz' }
          ]
        }
      ]
    }
  ],

  /* Chỉ mục 17/17 Bài SGK Tin học 6 trỏ thẳng ?bai=N#ly-thuyet -> tự kích hoạt nút "⚡ Chọn nhanh 17 Bài" trên Sidebar */
  lessonsIndex: [
    { title: 'Bài 1. Thông tin và dữ liệu', path: 'CĐ 1 · Máy tính & cộng đồng (SGK tr. 5–7)', href: 'chu-de-01-may-tinh-va-cong-dong.html?bai=1#ly-thuyet', cat: 'cd-1', kw: 'thong tin du lieu vat mang tin bai 1' },
    { title: 'Bài 2. Xử lí thông tin', path: 'CĐ 1 · Máy tính & cộng đồng (SGK tr. 8–11)', href: 'chu-de-01-may-tinh-va-cong-dong.html?bai=2#ly-thuyet', cat: 'cd-1', kw: 'thu nhan luu tru xu li truyen thong tin bo nho cpu thiet bi vao ra bai 2' },
    { title: 'Bài 3. Thông tin trong máy tính', path: 'CĐ 1 · Máy tính & cộng đồng (SGK tr. 12–15)', href: 'chu-de-01-may-tinh-va-cong-dong.html?bai=3#ly-thuyet', cat: 'cd-1', kw: 'bit byte day bit 0 1 pixel kb mb gb tb 1024 the nho 16gb bai 3' },
    { title: 'Bài 4. Mạng máy tính', path: 'CĐ 2 · Mạng & Internet (SGK tr. 16–19)', href: 'chu-de-02-mang-va-internet.html?bai=4#ly-thuyet', cat: 'cd-2', kw: 'mang may tinh 3 thanh phan dau cuoi ket noi phan mem switch router wifi bai 4' },
    { title: 'Bài 5. Internet', path: 'CĐ 2 · Mạng & Internet (SGK tr. 20–22)', href: 'chu-de-02-mang-va-internet.html?bai=5#ly-thuyet', cat: 'cd-2', kw: 'internet isp 4 dac diem toan cau tuong tac de tiep can khong chu so huu bai 5' },
    { title: 'Bài 6. Mạng thông tin toàn cầu', path: 'CĐ 3 · Lưu trữ, Tìm kiếm & Email (SGK tr. 23–27)', href: 'chu-de-03-luu-tru-tim-kiem.html?bai=6#ly-thuyet', cat: 'cd-3', kw: 'sieu van ban hypertext trang web website trang chu homepage www trinh duyet url bai 6' },
    { title: 'Bài 7. Tìm kiếm thông tin trên Internet', path: 'CĐ 3 · Lưu trữ, Tìm kiếm & Email (SGK tr. 28–31)', href: 'chu-de-03-luu-tru-tim-kiem.html?bai=7#ly-thuyet', cat: 'cd-3', kw: 'may tim kiem google bing tu khoa ngoac kep bai 7' },
    { title: 'Bài 8. Thư điện tử', path: 'CĐ 3 · Lưu trữ, Tìm kiếm & Email (SGK tr. 32–36)', href: 'chu-de-03-luu-tru-tim-kiem.html?bai=8#ly-thuyet', cat: 'cd-3', kw: 'thu dien tu email ten dang nhap a cong may chu gmail bai 8' },
    { title: 'Bài 9. An toàn thông tin trên Internet', path: 'CĐ 4 · Đạo đức & An toàn số (SGK tr. 37–41)', href: 'chu-de-04-an-toan-thong-tin.html?bai=9#ly-thuyet', cat: 'cd-4', kw: '5 quy tac vang an toan internet mat khau manh virus bat nat lua dao bai 9' },
    { title: 'Bài 10. Sơ đồ tư duy', path: 'CĐ 5 · Ứng dụng Tin học (SGK tr. 42–47)', href: 'chu-de-05-ung-dung-tin-hoc.html?bai=10#ly-thuyet', cat: 'cd-5', kw: 'so do tu duy mindmap tony buzan mindmaple lite chu de chinh nhanh bai 10' },
    { title: 'Bài 11. Định dạng văn bản', path: 'CĐ 5 · Ứng dụng Tin học (SGK tr. 48–52)', href: 'chu-de-05-ung-dung-tin-hoc.html?bai=11#ly-thuyet', cat: 'cd-5', kw: 'dinh dang doan paragraph trang page setup margins orientation size print word bai 11' },
    { title: 'Bài 12. Trình bày thông tin ở dạng bảng', path: 'CĐ 5 · Ứng dụng Tin học (SGK tr. 53–57)', href: 'chu-de-05-ung-dung-tin-hoc.html?bai=12#ly-thuyet', cat: 'cd-5', kw: 'tao bang insert table chen xoa hang cot gop o merge cells bai 12' },
    { title: 'Bài 13. Thực hành: Tìm kiếm và thay thế', path: 'CĐ 5 · Ứng dụng Tin học (SGK tr. 58–60)', href: 'chu-de-05-ung-dung-tin-hoc.html?bai=13#ly-thuyet', cat: 'cd-5', kw: 'tim kiem thay the find replace replace all kem dua hau kem xoai bai 13' },
    { title: 'Bài 14. Thực hành tổng hợp: Hoàn thiện sổ lưu niệm', path: 'CĐ 5 · Ứng dụng Tin học (SGK tr. 61–62)', href: 'chu-de-05-ung-dung-tin-hoc.html?bai=14#ly-thuyet', cat: 'cd-5', kw: 'so luu niem trang bia cover page text from file bai 14' },
    { title: 'Bài 15. Thuật toán', path: 'CĐ 6 · Thuật toán & Chương trình (SGK tr. 63–66)', href: 'chu-de-06-thuat-toan-chuong-trinh.html?bai=15#ly-thuyet', cat: 'cd-6', kw: 'thuat toan dau vao dau ra liet ke so do khoi 5 ky hieu hinh 6.4 bai 15' },
    { title: 'Bài 16. Các cấu trúc điều khiển', path: 'CĐ 6 · Thuật toán & Chương trình (SGK tr. 67–70)', href: 'chu-de-06-thuat-toan-chuong-trinh.html?bai=16#ly-thuyet', cat: 'cd-6', kw: 'tuan tu re nhanh thieu du lap dieu kien dung hinh 6.10 6.11 6.12 bai 16' },
    { title: 'Bài 17. Chương trình máy tính', path: 'CĐ 6 · Thuật toán & Chương trình (SGK tr. 71–74)', href: 'chu-de-06-thuat-toan-chuong-trinh.html?bai=17#ly-thuyet', cat: 'cd-6', kw: 'chuong trinh may tinh ngon ngu lap trinh scratch python hinh 6.13 6.14 6.15 6.16 bai 17' }
  ],

  crossLinks: {
    'chu-de-01-may-tinh-va-cong-dong.html': {
      label: '⚡ Mở rộng: Vì sao 0 & 1 tạo nên Thế Giới Số? (10 Lab tương tác)',
      href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#tong-quan'
    },
    'chu-de-06-thuat-toan-chuong-trinh.html': {
      label: '🚀 Mở Phòng 3 khung đồng bộ Sơ đồ khối ↔ Scratch ↔ Sân khấu',
      href: 'tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html#step-2-lab'
    },
    'tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html': {
      label: '🏆 Mở Trung tâm Tổng quan & Ôn thi 10 điểm (6 Chủ đề · 25 câu)',
      href: 'tin-hoc-tong-quan-on-thi.html#tab-exam'
    },
    'tin-hoc-tong-quan-on-thi.html': {
      label: '⚡ Khám phá chuyên đề sâu: Vì sao 0 & 1 tạo Thế Giới Số? (12 màn hình)',
      href: 'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html#tong-quan'
    },
    'tin-hoc-chuyen-de-nhi-phan-the-gioi-so.html': {
      label: '🖥️ Quay về Chủ đề 1: Máy tính và cộng đồng (Bài 1–3)',
      href: 'chu-de-01-may-tinh-va-cong-dong.html'
    }
  },

  autoCollapsePages: [],

  legacyHashMap: {
    'chu-de-01-may-tinh-va-cong-dong.html': { '': '#ly-thuyet' },
    'chu-de-02-mang-va-internet.html': { '': '#ly-thuyet' },
    'chu-de-03-luu-tru-tim-kiem.html': { '': '#ly-thuyet' },
    'chu-de-04-an-toan-thong-tin.html': { '': '#ly-thuyet' },
    'chu-de-05-ung-dung-tin-hoc.html': { '': '#ly-thuyet' },
    'chu-de-06-thuat-toan-chuong-trinh.html': { '': '#ly-thuyet' },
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
    },
    'tin-hoc-bai-15-16-17-thuat-toan-chuong-trinh.html': {
      '': '#step-1-learn'
    }
  }
};
