/**
 * assets/data/cd05-data.js — Kho Ôn Nhanh 5 Phút 5 Mảnh (Chủ đề 5: Bài 10–14 · SGK Tin học 6 KNTT)
 * Chuẩn sgk-to-web v4.2: 100% biến CSS cho SVG Light/Dark, 0 mã hex cứng.
 */
(function () {
  'use strict';
  window.TIN6_CHAPTER_LESSONS = window.TIN6_CHAPTER_LESSONS || {};
  window.CHAPTER_LESSONS = window.TIN6_CHAPTER_LESSONS;

  window.TIN6_CHAPTER_LESSONS.cd05 = [
    {
      num: 'Bài 10',
      name: 'Sơ đồ tư duy',
      pages: 'tr. 42–47',
      core: 'Sơ đồ tư duy (Tony Buzan sáng tạo) trình bày thông tin trực quan gồm Chủ đề chính ở giữa, Chủ đề nhánh toả ra xung quanh, dùng Từ khoá, Hình ảnh, Màu sắc và Đường nối; tạo nhanh trên MindMaple Lite (đuôi .emm).',
      example: 'Sơ đồ "Sổ lưu niệm lớp 6A" có chủ đề chính ở giữa và các nhánh: Giới thiệu thành viên, Cảm nghĩ, Hoạt động sự kiện, Giáo viên.',
      hook: '<strong>Sơ đồ tư duy</strong> giống một cái cây: gốc là <strong>Chủ đề chính</strong> ở giữa, cành là <strong>Chủ đề nhánh</strong>, lá là <strong>Từ khoá &amp; Hình ảnh</strong> có màu sắc kích thích não nhớ lâu.',
      whenUsed: 'Gặp câu hỏi về tác giả Tony Buzan, 4 bước vẽ sơ đồ tư duy, so sánh ưu điểm vẽ giấy vs dùng phần mềm (MindMaple Lite, FreeMind, iMindMap).',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="Sơ đồ tư duy với chủ đề chính ở giữa và 4 chủ đề nhánh"><rect x="10" y="12" width="340" height="166" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><path d="M180 95 C135 80, 125 54, 102 52" fill="none" stroke="var(--page-accent)" stroke-width="2.4"/><path d="M180 95 C135 110, 125 136, 102 138" fill="none" stroke="var(--active-beacon)" stroke-width="2.4"/><path d="M180 95 C225 80, 235 54, 258 52" fill="none" stroke="var(--ok)" stroke-width="2.4"/><path d="M180 95 C225 110, 235 136, 258 138" fill="none" stroke="var(--page-accent)" stroke-width="2.4"/><rect x="128" y="68" width="104" height="54" rx="27" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2.4"/><text x="180" y="92" text-anchor="middle" fill="var(--page-accent)" font-size="12" font-weight="800">CHỦ ĐỀ CHÍNH</text><text x="180" y="109" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Ở trung tâm</text><rect x="20" y="34" width="84" height="36" rx="9" fill="var(--surface)" stroke="var(--page-accent)"/><text x="62" y="56" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="800">Từ khoá</text><rect x="20" y="120" width="84" height="36" rx="9" fill="var(--surface)" stroke="var(--active-beacon)"/><text x="62" y="142" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="800">Hình ảnh</text><rect x="256" y="34" width="84" height="36" rx="9" fill="var(--surface)" stroke="var(--ok)"/><text x="298" y="56" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="800">Đường nối</text><rect x="256" y="120" width="84" height="36" rx="9" fill="var(--surface)" stroke="var(--page-accent)"/><text x="298" y="142" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="800">Màu sắc</text></svg>',
      tts: 'Bài 10 Sơ đồ tư duy. Sơ đồ tư duy do Tony Buzan sáng tạo, giúp trình bày thông tin trực quan bằng chủ đề chính ở giữa, các chủ đề nhánh, từ khoá, hình ảnh, màu sắc và đường nối. Vẽ tay trên giấy linh hoạt mọi nơi, còn phần mềm MindMaple Lite giúp tạo nhanh, dễ chỉnh sửa, lưu tệp đuôi emm và chia sẻ dễ dàng.',
      points: [
        { label: 'Khái niệm & Lợi ích (Tony Buzan)', body: 'Trình bày thông tin trực quan bằng <strong>văn bản (từ khoá), hình ảnh và đường nối</strong>. Giúp nhìn bức tranh tổng thể, ghi nhớ tốt hơn, sáng tạo hơn, tiết kiệm thời gian.' },
        { label: '4 bước tạo Sơ đồ tư duy', body: '① Viết <strong>Chủ đề chính</strong> ở giữa (bao khung hình elip/chữ nhật) · ② Vẽ các <strong>Chủ đề nhánh</strong> · ③ Phát triển ý chi tiết bằng <strong>từ khoá/hình ảnh</strong> · ④ Thêm nhánh con &amp; dùng <strong>màu sắc</strong> kích thích não.' },
        { label: 'Thủ công trên giấy vs Phần mềm', body: '<strong>Vẽ tay trên giấy:</strong> làm được ở mọi nơi chỉ cần giấy bút, mang phong cách riêng nhưng khó sửa, khó chia sẻ. <strong>Phần mềm</strong> (MindMaple Lite, FreeMind, iMindMap): tạo nhanh, dễ sửa đổi, chèn ảnh, in và gửi qua Internet.' },
        { label: 'Thao tác nhanh trên MindMaple Lite', body: 'Tạo mới: <strong>File → New → chọn mẫu → Create</strong>. Thêm nhánh: nháy chọn chủ đề cần nối → <strong>Insert → Subtopic</strong>. Lưu tệp: <strong>File → Save</strong> (đuôi <strong>.emm</strong>).' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Chọn đúng ưu điểm vẽ tay vs phần mềm (SGK tr. 45)',
          problem: 'Phân biệt ưu điểm nào thuộc "Vẽ thủ công trên giấy", ưu điểm nào thuộc "Phần mềm máy tính": (1) Thực hiện bất cứ đâu chỉ cần giấy bút; (2) Dễ sắp xếp, thêm bớt nội dung và gửi qua Email.',
          hint: 'Giấy bút thắng về sự tiện mang đi; phần mềm thắng về chỉnh sửa và chia sẻ số.',
          steps: [
            '<strong>(1) Thủ công trên giấy:</strong> Thực hiện mọi nơi không cần máy tính, thể hiện rõ phong cách vẽ riêng.',
            '<strong>(2) Phần mềm máy tính:</strong> Dễ chỉnh sửa/bố trí lại, không sợ bẩn giấy, dễ in và chia sẻ cho nhiều người qua Internet.'
          ]
        },
        {
          type: 'Dạng 2 · Sắp xếp thứ tự tạo nhánh trên MindMaple Lite',
          problem: 'Muốn tạo nhánh con "Họ tên" thuộc nhánh "Giới thiệu thành viên" trên MindMaple Lite, ta cần làm gì trước khi bấm Insert → Subtopic?',
          hint: 'Chú ý hộp lưu ý SGK tr. 46: phải chọn đúng nút cha trước!',
          steps: [
            '<strong>Bước 1:</strong> Nháy chuột chọn đúng ô <strong>Giới thiệu thành viên</strong> (nếu đang chọn Chủ đề chính thì nhánh mới sẽ bị gắn nhầm vào Chủ đề chính).',
            '<strong>Bước 2:</strong> Chọn <strong>Insert → Subtopic</strong> rồi gõ từ khoá "Họ tên".'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Viết cả đoạn văn dài dòng lên nhánh Sơ đồ tư duy',
          wrong: 'Chép nguyên cả đoạn văn 3–4 câu vào một nhánh của sơ đồ tư duy.',
          right: 'Sơ đồ tư duy chỉ nên dùng <strong>từ khoá ngắn gọn và hình ảnh gợi nhớ</strong> kèm màu sắc phân nhánh.'
        },
        {
          title: 'Quên chọn chủ đề cha trước khi bấm Insert → Subtopic',
          wrong: 'Đang để con trỏ ở Chủ đề chính rồi bấm tạo nhánh con khiến nhánh mọc sai vị trí.',
          right: 'Tạo nhánh cho chủ đề nào thì <strong>nháy chuột chọn đúng chủ đề đó trước</strong> rồi mới chọn Insert → Subtopic.'
        }
      ],
      quickCheck: [
        {
          q: 'Ưu điểm nổi bật của việc tạo sơ đồ tư duy THỦ CÔNG trên giấy là gì?',
          opts: ['Dễ gửi ngay qua thư điện tử', 'Có thể thực hiện ở bất cứ đâu chỉ cần giấy bút và thể hiện phong cách riêng', 'Tự động căn chỉnh đường nối', 'Dễ sao chép sang bài trình chiếu'],
          ans: 1,
          exp: 'SGK Bài 10 tr. 45: vẽ tay tiện thực hiện mọi nơi chỉ cần giấy bút và mang phong cách riêng.'
        },
        {
          q: 'Thành phần nào nằm ở vị trí TRUNG TÂM của một sơ đồ tư duy?',
          opts: ['Từ khoá chi tiết nhất', 'Chủ đề chính', 'Đường nối nét đứt', 'Tên người vẽ'],
          ans: 1,
          exp: 'Chủ đề chính luôn đặt ở trung tâm tờ giấy/màn hình để các nhánh toả ra xung quanh.'
        },
        {
          q: 'Phần mềm nào sau đây là phần mềm chuyên tạo sơ đồ tư duy được giới thiệu trong SGK?',
          opts: ['MindMaple Lite', 'Google Chrome', 'Microsoft Paint', 'Scratch'],
          ans: 0,
          exp: 'SGK hướng dẫn thực hành bằng MindMaple Lite (ngoài ra còn FreeMind, iMindMap, Mind Manager).'
        }
      ]
    },
    {
      num: 'Bài 11',
      name: 'Định dạng văn bản',
      pages: 'tr. 48–52',
      core: 'Định dạng đoạn dùng thẻ Home → Paragraph (căn trái, giữa, phải, đều hai lề, thụt lề, giãn dòng); định dạng trang dùng Page Layout → Page Setup (Orientation, Margins, Size); in dùng File → Print.',
      example: 'Tiêu đề căn giữa (Center), thân bài căn đều hai lề (Justify), khổ A4 hướng đứng (Portrait), lề Normal.',
      hook: 'Tách rõ 3 ngăn tủ trong Word: <strong>Đoạn văn → Home (Paragraph)</strong> · <strong>Trang giấy → Page Layout (Page Setup)</strong> · <strong>In ấn → File (Print)</strong>.',
      whenUsed: 'Gặp câu hỏi định vị thẻ/nhóm lệnh trong Word, chọn hướng trang Portrait/Landscape, đặt lề Margins và căn lề hợp lí cho đơn từ/bài thơ.',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="Sơ đồ 3 khu vực định dạng trong Word: Đoạn, Trang và In"><rect x="10" y="12" width="340" height="166" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><rect x="20" y="28" width="102" height="132" rx="10" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="2"/><text x="71" y="50" text-anchor="middle" fill="var(--page-accent)" font-size="11.5" font-weight="800">Home</text><text x="71" y="68" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="800">Paragraph</text><line x1="34" y1="84" x2="108" y2="84" stroke="var(--ink)" stroke-width="2.5"/><line x1="34" y1="98" x2="94" y2="98" stroke="var(--muted)" stroke-width="2"/><line x1="34" y1="112" x2="108" y2="112" stroke="var(--muted)" stroke-width="2"/><text x="71" y="138" text-anchor="middle" fill="var(--muted)" font-size="10.5">Căn lề · Giãn dòng</text><text x="71" y="152" text-anchor="middle" fill="var(--muted)" font-size="10.5">Thụt lề đoạn</text><rect x="130" y="28" width="104" height="132" rx="10" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="2"/><text x="182" y="50" text-anchor="middle" fill="var(--active-beacon)" font-size="11.5" font-weight="800">Page Layout</text><text x="182" y="68" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="800">Page Setup</text><rect x="156" y="78" width="52" height="44" rx="4" fill="var(--surface)" stroke="var(--active-beacon)" stroke-dasharray="3 2"/><text x="182" y="104" text-anchor="middle" fill="var(--active-beacon)" font-size="10.5" font-weight="800">A4</text><text x="182" y="138" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Orientation · Size</text><text x="182" y="152" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Margins (4 lề)</text><rect x="242" y="28" width="98" height="132" rx="10" fill="var(--surface)" stroke="var(--ok)" stroke-width="2"/><text x="291" y="50" text-anchor="middle" fill="var(--ok)" font-size="11.5" font-weight="800">File → Print</text><text x="291" y="68" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="800">In văn bản</text><rect x="264" y="82" width="54" height="36" rx="6" fill="var(--surface-soft)" stroke="var(--ok)"/><text x="291" y="105" text-anchor="middle" fill="var(--ok)" font-size="14" font-weight="800">🖨️</text><text x="291" y="138" text-anchor="middle" fill="var(--muted)" font-size="10.5">Chọn máy in</text><text x="291" y="152" text-anchor="middle" fill="var(--muted)" font-size="10.5">Pages · Preview</text></svg>',
      tts: 'Bài 11 Định dạng văn bản. Phần mềm soạn thảo có bốn chức năng cơ bản: tạo và định dạng, biên tập, lưu trữ và in. Định dạng đoạn nằm ở thẻ Home nhóm Paragraph gồm căn trái, giữa, phải, đều hai lề, thụt lề và giãn dòng. Định dạng trang nằm ở Page Layout nhóm Page Setup gồm hướng trang Portrait hoặc Landscape, lề Margins và khổ giấy Size. In văn bản chọn File rồi Print.',
      points: [
        { label: '4 chức năng cơ bản & nâng cao của Word', body: '<strong>Cơ bản:</strong> Tạo &amp; định dạng · Biên tập/chỉnh sửa · Lưu trữ · In. <strong>Nâng cao:</strong> Theo dõi thay đổi · Lưu đám mây đồng bộ · Làm việc cộng tác cùng lúc.' },
        { label: 'Định dạng đoạn (Home → Paragraph)', body: 'Nhấn <strong>Enter</strong> tạo dấu ngắt đoạn. 7 lệnh chuẩn (Hình 5.4): <strong>Align Left</strong> (trái), <strong>Center</strong> (giữa), <strong>Align Right</strong> (phải), <strong>Justify</strong> (đều hai lề), <strong>Decrease/Increase Indent</strong> (thụt lề), <strong>Line and Paragraph Spacing</strong> (giãn dòng/đoạn).' },
        { label: 'Định dạng trang (Page Layout → Page Setup)', body: '3 thông số cốt lõi: ① Hướng trang (<strong>Orientation</strong>: <strong>Portrait</strong> đứng / <strong>Landscape</strong> ngang) · ② Lề trang (<strong>Margins</strong>: Top, Bottom, Left, Right) · ③ Khổ giấy (<strong>Size</strong>: phổ biến là A4).' },
        { label: 'Chèn ảnh & In văn bản', body: 'Chèn ảnh: <strong>Insert → Picture</strong>. In: <strong>File → Print</strong> (chọn máy in Printer, số trang cần in Pages, xem trước Print Preview rồi bấm nút Print).' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Chọn hướng trang phù hợp (Luyện tập 1 SGK tr. 52)',
          problem: 'Chọn hướng trang đứng (Portrait) hay ngang (Landscape) cho: (a) Đơn xin nghỉ học; (b) Sách ảnh phong cảnh; (c) Báo cáo tổng kết.',
          hint: 'Văn bản hành chính/bài viết thường dùng trang đứng; ảnh rộng hoặc bảng nhiều cột dùng trang ngang.',
          steps: [
            '<strong>(a) Đơn xin nghỉ học &amp; (c) Báo cáo tổng kết:</strong> Chọn <strong>Trang đứng (Portrait)</strong> cho gọn gàng, chuẩn mẫu văn bản.',
            '<strong>(b) Sách ảnh phong cảnh (hoặc sổ lưu niệm nhiều ảnh ngang):</strong> Chọn <strong>Trang ngang (Landscape)</strong> để ảnh hiển thị rộng, đẹp mắt.'
          ]
        },
        {
          type: 'Dạng 2 · Chọn kiểu căn lề cho bài thơ lục bát (Luyện tập 2 SGK tr. 52)',
          problem: 'Khi trình bày bài thơ lục bát (câu 6 chữ xen câu 8 chữ) trong Word, em chọn kiểu căn lề nào và vì sao?',
          hint: 'Nếu căn đều hai lề (Justify) hay căn phải thì dòng thơ ngắn sẽ bị lệch xấu.',
          steps: [
            '<strong>Lựa chọn hợp lí:</strong> Chọn <strong>Căn giữa (Center)</strong> hoặc <strong>Căn lề trái (Align Left) kết hợp thụt lề (Increase Indent)</strong>.',
            '<strong>Giải thích:</strong> Giúp hai dòng 6–8 cân đối ở giữa trang giấy (hoặc thẳng hàng gọn gàng), dễ đọc nhịp thơ và không bị kéo giãn chữ bất thường.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm thẻ Home (Paragraph) với Page Layout (Page Setup)',
          wrong: 'Tìm lệnh đổi hướng trang Portrait/Landscape ở trong thẻ Home.',
          right: 'Căn lề/giãn dòng của <strong>Đoạn</strong> ở <strong>Home → Paragraph</strong>; còn hướng trang/lề trang/khổ giấy của <strong>Trang</strong> ở <strong>Page Layout → Page Setup</strong>.'
        },
        {
          title: 'Nhầm "Lề trang (Margins)" với "Căn lề đoạn (Alignment)"',
          wrong: 'Tưởng chọn Margins là để căn giữa tiêu đề văn bản.',
          right: '<strong>Margins</strong> là khoảng trắng 4 mép tờ giấy (Trên/Dưới/Trái/Phải); muốn căn giữa tiêu đề phải dùng nút <strong>Center</strong> ở nhóm Paragraph.'
        }
      ],
      quickCheck: [
        {
          q: 'Để chuyển trang văn bản sang hướng nằm ngang (Landscape), em vào thẻ và nhóm lệnh nào?',
          opts: ['Home → Paragraph → Orientation', 'Page Layout → Page Setup → Orientation', 'Insert → Tables → Landscape', 'File → Print → Portrait'],
          ans: 1,
          exp: 'Hướng trang (Orientation) nằm trong thẻ Page Layout → nhóm lệnh Page Setup.'
        },
        {
          q: 'Nút lệnh nào trong nhóm Paragraph giúp căn văn bản thẳng đều cả hai bên lề trái và phải?',
          opts: ['Align Text Left', 'Center', 'Align Text Right', 'Justify'],
          ans: 3,
          exp: 'Justify dùng để căn thẳng hai lề, thường áp dụng cho các đoạn thân bài.'
        },
        {
          q: 'Trong cửa sổ File → Print, ô "Pages:" dùng để làm gì?',
          opts: ['Chọn khổ giấy A4', 'Nhập các số trang cụ thể muốn in ra giấy', 'Đổi màu chữ sang đen trắng', 'Lưu tệp văn bản'],
          ans: 1,
          exp: 'Ô Pages cho phép nhập trang cần in (ví dụ 1-3 hoặc 2, 5) thay vì in toàn bộ văn bản.'
        }
      ]
    },
    {
      num: 'Bài 12',
      name: 'Trình bày thông tin ở dạng bảng',
      pages: 'tr. 53–57',
      core: 'Bảng trình bày dữ liệu cô đọng, dễ so sánh/thống kê; tạo bảng ở Insert → Table (lưới nhanh tối đa 10 cột × 8 hàng, lớn hơn dùng Insert Table) và chỉnh sửa/gộp ô ở Table Tools → Layout.',
      example: 'Nhập Number of columns: 4, Number of rows: 35 sẽ tạo bảng 4 cột, 35 hàng; gộp 4 ô GVCN dùng Table Tools → Layout → Merge Cells.',
      hook: '<strong>Tạo bảng</strong> vào <strong>Insert → Table</strong> (nhớ Columns = Cột, Rows = Hàng); <strong>Sửa bảng</strong> (chèn, xoá, gộp ô) đặt chuột trong bảng rồi vào <strong>Table Tools → Layout</strong>.',
      whenUsed: 'Gặp câu hỏi phân biệt Columns/Rows trong hộp thoại Insert Table, thứ tự tạo bảng, lệnh Delete Rows/Columns và gộp ô Merge Cells.',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="Minh hoạ bảng 4x4 đã gộp 4 ô góc trên trái bằng Merge Cells"><rect x="10" y="12" width="340" height="166" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><text x="180" y="34" text-anchor="middle" fill="var(--page-accent)" font-size="12" font-weight="800">Bảng 4 cột (Columns) × 4 hàng (Rows) · Hình 5.20</text><g transform="translate(56,44)"><rect x="0" y="0" width="124" height="58" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/><text x="62" y="27" text-anchor="middle" fill="var(--page-accent)" font-size="11.5" font-weight="800">Ô đã gộp (2×2)</text><text x="62" y="44" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Merge Cells</text><rect x="124" y="0" width="62" height="29" fill="var(--surface)" stroke="var(--border-strong)"/><rect x="186" y="0" width="62" height="29" fill="var(--surface)" stroke="var(--border-strong)"/><rect x="124" y="29" width="62" height="29" fill="var(--surface)" stroke="var(--border-strong)"/><rect x="186" y="29" width="62" height="29" fill="var(--surface)" stroke="var(--border-strong)"/><rect x="0" y="58" width="62" height="29" fill="var(--surface)" stroke="var(--border-strong)"/><rect x="62" y="58" width="62" height="29" fill="var(--surface)" stroke="var(--border-strong)"/><rect x="124" y="58" width="62" height="29" fill="var(--surface)" stroke="var(--border-strong)"/><rect x="186" y="58" width="62" height="29" fill="var(--surface)" stroke="var(--border-strong)"/><rect x="0" y="87" width="62" height="29" fill="var(--surface)" stroke="var(--border-strong)"/><rect x="62" y="87" width="62" height="29" fill="var(--surface)" stroke="var(--border-strong)"/><rect x="124" y="87" width="62" height="29" fill="var(--surface)" stroke="var(--border-strong)"/><rect x="186" y="87" width="62" height="29" fill="var(--surface)" stroke="var(--border-strong)"/></g><text x="180" y="172" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">Tạo: Insert → Table | Gộp/Xoá/Chèn: Table Tools → Layout</text></svg>',
      tts: 'Bài 12 Trình bày thông tin ở dạng bảng. Bảng giúp trình bày thông tin cô đọng, dễ tìm kiếm, so sánh và tổng hợp, mỗi ô chứa được cả chữ lẫn hình ảnh. Tạo bảng chọn Insert rồi Table; lưới kéo thả tối đa 10 cột 8 hàng, nhiều hơn chọn Insert Table. Để chèn, xoá hàng cột hoặc gộp ô Merge Cells, đặt chuột trong bảng rồi chọn Table Tools, thẻ Layout.',
      points: [
        { label: 'Ưu điểm của Bảng dữ liệu', body: 'Trình bày thông tin <strong>cô đọng, khoa học</strong>; thuận tiện ghi số liệu thống kê, khảo sát; <strong>dễ tìm kiếm, so sánh, tổng hợp</strong>. Mỗi ô bảng chứa được cả chữ lẫn hình ảnh.' },
        { label: '2 cách tạo bảng (Insert → Table)', body: '<strong>Cách 1 (Kéo lưới):</strong> Insert → Table → kéo chuột chọn (tối đa <strong>10 cột × 8 hàng</strong>). <strong>Cách 2 (Bảng lớn):</strong> Insert → Table → <strong>Insert Table...</strong> → nhập <strong>Number of columns</strong> (cột) và <strong>Number of rows</strong> (hàng).' },
        { label: '5 nhóm lệnh chỉnh sửa (Table Tools → Layout)', body: 'Đặt con trỏ trong bảng để hiện <strong>Table Tools → Layout</strong>: <strong>Rows &amp; Columns</strong> (Delete; Insert Above/Below/Left/Right) · <strong>Merge</strong> (<strong>Merge Cells</strong> gộp ô, Split Cells tách ô) · <strong>Cell Size</strong> · <strong>Alignment</strong>.' },
        { label: 'Chỉnh độ rộng cột / cao hàng bằng chuột', body: 'Đưa chuột lên đường biên cột/hàng đến khi con trỏ thành <strong>mũi tên hai chiều</strong> rồi kéo thả để nới rộng hoặc thu hẹp.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Đọc hộp thoại Insert Table (Câu hỏi 2 SGK tr. 55)',
          problem: 'Bạn An nhập Number of columns: 4 và Number of rows: 35. Bảng tạo ra có bao nhiêu cột và bao nhiêu hàng? Tại sao An không kéo thả lưới ngoài?',
          hint: 'Column = cột (đứng), Row = hàng (ngang); lưới kéo thả ngoài chỉ tới 8 hàng.',
          steps: [
            '<strong>Bước 1:</strong> Bảng được tạo có <strong>4 cột và 35 hàng</strong> (vừa đủ danh sách 35 bạn trong lớp).',
            '<strong>Bước 2:</strong> An phải dùng lệnh <strong>Insert Table...</strong> vì kéo thả lưới nhanh chỉ tạo được tối đa <strong>10 cột × 8 hàng</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Quy trình gộp 4 ô cho ảnh Thầy chủ nhiệm (Hình 5.18–5.20)',
          problem: 'Nêu 3 bước để gộp 4 ô ở góc trên bên trái của bảng 4×4 thành 1 ô lớn duy nhất.',
          hint: 'Chọn ô → mở thẻ Layout của Table Tools → chọn lệnh trong nhóm Merge.',
          steps: [
            '<strong>Bước 1:</strong> Kéo thả chuột bôi đen chọn đúng <strong>4 ô</strong> (2 hàng đầu × 2 cột đầu).',
            '<strong>Bước 2:</strong> Trong nhóm thẻ <strong>Table Tools</strong>, nháy chọn thẻ <strong>Layout</strong>.',
            '<strong>Bước 3:</strong> Trong nhóm lệnh <strong>Merge</strong>, nháy chọn <strong>Merge Cells</strong>.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Đảo ngược Columns (Cột) với Rows (Hàng)',
          wrong: 'Đọc "Number of columns: 4, Number of rows: 35" thành "35 cột, 4 hàng".',
          right: 'Nhớ mẹo: <strong>Column = Cột</strong> (chữ C đứng đầu giống nhau), <strong>Row = Hàng</strong> → 4 cột, 35 hàng.'
        },
        {
          title: 'Chọn nhầm Delete Table khi chỉ muốn xoá vài hàng',
          wrong: 'Bôi đen 2 hàng thừa rồi bấm Delete Table làm bay sạch cả bảng.',
          right: 'Xoá hàng chọn <strong>Delete Rows</strong>; xoá cột chọn <strong>Delete Columns</strong>; Delete Table xoá toàn bộ bảng.'
        }
      ],
      quickCheck: [
        {
          q: 'Khi kéo thả chuột trên lưới nhanh ở Insert → Table, kích thước bảng tối đa tạo được là bao nhiêu?',
          opts: ['5 cột × 5 hàng', '8 cột × 10 hàng', '10 cột × 8 hàng', '20 cột × 20 hàng'],
          ans: 2,
          exp: 'SGK tr. 55: kéo thả lưới nhanh chỉ tạo được tối đa 10 cột, 8 hàng.'
        },
        {
          q: 'Muốn xoá một số HÀNG đang được chọn trong bảng, em dùng lệnh nào ở Table Tools → Layout?',
          opts: ['Delete Cells', 'Delete Columns', 'Delete Rows', 'Delete Table'],
          ans: 2,
          exp: 'Row là hàng → chọn Delete Rows để xoá các hàng đang chọn.'
        },
        {
          q: 'Để gộp nhiều ô kề nhau thành 1 ô lớn trong bảng Word, em dùng lệnh nào?',
          opts: ['Split Cells', 'Merge Cells', 'Insert Above', 'AutoFit'],
          ans: 1,
          exp: 'Merge Cells (trong Table Tools → Layout → Merge) dùng để gộp các ô đã chọn thành 1 ô.'
        }
      ]
    },
    {
      num: 'Bài 13',
      name: 'Thực hành: Tìm kiếm và thay thế',
      pages: 'tr. 58–60',
      core: 'Công cụ Find và Replace nằm ở thẻ Home → nhóm Editing giúp tìm nhanh, thay thế chính xác không bỏ sót; phân biệt nút Replace (thay từng từ một) với Replace All (thay toàn bộ văn bản).',
      example: 'Đổi công thức kem sữa chua dưa hấu sang kem xoài: Find what: "dưa hấu", Replace with: "xoài" → bấm Replace All đổi cả 4 chỗ trong tích tắc.',
      hook: 'Mọi lệnh Tìm &amp; Thay đều nằm ở <strong>Home → Editing</strong>: <strong>Find</strong> để soi vị trí, <strong>Replace</strong> để đổi từng từ, còn <strong>Replace All</strong> để đổi đồng loạt toàn văn bản.',
      whenUsed: 'Gặp câu hỏi sắp xếp thứ tự các bước Tìm kiếm / Thay thế, phân biệt ô Find what vs Replace with và nút Replace vs Replace All.',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="Hộp thoại Find and Replace đổi dưa hấu thành xoài"><rect x="10" y="12" width="340" height="166" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><rect x="26" y="24" width="308" height="142" rx="11" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="1.8"/><text x="42" y="45" fill="var(--page-accent)" font-size="12" font-weight="800">Home → Editing → Find and Replace</text><text x="42" y="74" fill="var(--muted)" font-size="11.5" font-weight="700">Find what:</text><rect x="132" y="56" width="186" height="26" rx="6" fill="var(--surface-soft)" stroke="var(--active-beacon)"/><text x="142" y="73" fill="var(--active-beacon)" font-size="12" font-weight="800">dưa hấu (4 vị trí)</text><text x="42" y="108" fill="var(--muted)" font-size="11.5" font-weight="700">Replace with:</text><rect x="132" y="90" width="186" height="26" rx="6" fill="var(--page-accent-soft)" stroke="var(--ok)"/><text x="142" y="107" fill="var(--ok)" font-size="12" font-weight="800">xoài</text><rect x="42" y="128" width="124" height="26" rx="7" fill="var(--surface-soft)" stroke="var(--border-strong)"/><text x="104" y="145" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="800">Replace (từng từ)</text><rect x="176" y="128" width="142" height="26" rx="7" fill="var(--page-accent)"/><text x="247" y="145" text-anchor="middle" fill="var(--surface)" font-size="11" font-weight="800">Replace All (tất cả)</text></svg>',
      tts: 'Bài 13 Thực hành Tìm kiếm và thay thế. Trong văn bản dài, công cụ Tìm kiếm và Thay thế ở thẻ Home nhóm Editing giúp tìm nhanh, chính xác và không bỏ sót từ nào. Khi thay thế, nhập cụm từ cần tìm vào ô Find what, nhập cụm từ mới vào ô Replace with, bấm Replace để thay từng chỗ hoặc Replace All để thay tất cả cùng lúc.',
      points: [
        { label: 'Tác dụng của Tìm kiếm & Thay thế', body: 'Đặc biệt hữu ích với văn bản dài hàng trăm trang: tìm và đổi từ/cụm từ <strong>nhanh chóng, chính xác, tiết kiệm thời gian và không bỏ sót</strong> từ nào.' },
        { label: '3 bước Tìm kiếm (Find)', body: '① Nháy thẻ <strong>Home</strong> · ② Trong nhóm <strong>Editing</strong>, chọn <strong>Find</strong> (hoặc Ctrl + F) · ③ Gõ từ cần tìm vào ngăn <strong>Navigation</strong> rồi nhấn Enter (các từ tìm thấy được tô sáng và liệt kê thành danh sách liên kết).' },
        { label: '4 bước Thay thế (Replace)', body: '① Vào <strong>Home → Editing → Replace</strong> (hoặc Ctrl + H) · ② Gõ từ cần tìm ở ô <strong>Find what</strong> · ③ Gõ từ thay thế ở ô <strong>Replace with</strong> · ④ Chọn <strong>Replace</strong> (từng chỗ) hoặc <strong>Replace All</strong> (toàn bộ).' },
        { label: 'So sánh Replace vs Replace All', body: '<strong>Replace:</strong> kiểm tra và thay thế lần lượt từng vị trí (an toàn khi có chỗ không muốn đổi). <strong>Replace All:</strong> thay đồng loạt tất cả vị trí xuất hiện trong 1 cú nháy.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Sắp xếp thứ tự 5 bước thay thế (Luyện tập 2 SGK tr. 60)',
          problem: 'Sắp xếp 5 bước sau theo đúng trình tự: (a) Gõ từ thay thế; (b) Nháy thẻ Home; (c) Chọn Replace trong nhóm Editing; (d) Gõ từ cần tìm; (e) Nháy nút Replace.',
          hint: 'Mở thẻ → mở hộp thoại → gõ cái cũ (Find what) → gõ cái mới (Replace with) → bấm thực hiện.',
          steps: [
            '<strong>Thứ tự chuẩn:</strong> <strong>(b) → (c) → (d) → (a) → (e)</strong>.',
            '<strong>Diễn giải:</strong> Nháy thẻ Home → Editing chọn Replace → gõ từ cần tìm vào Find what → gõ từ thay thế vào Replace with → bấm Replace (hoặc Replace All).'
          ]
        },
        {
          type: 'Dạng 2 · Xem lần lượt các kết quả tìm thấy (Luyện tập 1 SGK tr. 60)',
          problem: 'An tìm cụm từ "nhóm bạn thân" trong tệp dài nhiều trang. An bấm vào đâu để nhảy lần lượt tới từng đoạn chứa cụm từ đó?',
          hint: 'Nhìn ngăn Navigation bên trái ở Hình 5.23 SGK.',
          steps: [
            '<strong>Cách 1:</strong> Trong ngăn <strong>Navigation</strong> bên trái, nháy chuột lần lượt vào từng dòng kết quả (liên kết) tìm thấy.',
            '<strong>Cách 2:</strong> Nháy vào nút mũi tên lên/xuống (▲ / ▼) ngay dưới ô tìm kiếm để di chuyển tới kết quả trước/sau.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Gõ ngược ô Find what và Replace with',
          wrong: 'Muốn đổi "dưa hấu" thành "xoài" lại gõ "xoài" vào Find what.',
          right: '<strong>Find what</strong> = cái CŨ đang có trong bài ("dưa hấu"); <strong>Replace with</strong> = cái MỚI muốn đổi sang ("xoài").'
        },
        {
          title: 'Dùng Replace All bừa bãi khi chỉ muốn sửa 1 đoạn',
          wrong: 'Bấm Replace All làm đổi luôn cả những chỗ tiêu đề hoặc tên riêng không nên đổi.',
          right: 'Nếu chỉ đổi một vài chỗ chọn lọc, hãy dùng <strong>Find Next + Replace</strong> thay từng vị trí.'
        }
      ],
      quickCheck: [
        {
          q: 'Lệnh Find và Replace trong Microsoft Word nằm ở thẻ và nhóm lệnh nào?',
          opts: ['Insert → Text', 'Home → Editing', 'Page Layout → Page Setup', 'Table Tools → Layout'],
          ans: 1,
          exp: 'Cả Find và Replace đều nằm trong thẻ Home, nhóm lệnh Editing.'
        },
        {
          q: 'Muốn thay thế TẤT CẢ các cụm từ "dưa hấu" thành "xoài" trong toàn văn bản chỉ bằng 1 lần nháy chuột, em bấm nút nào?',
          opts: ['Find Next', 'Replace', 'Replace All', 'Cancel'],
          ans: 2,
          exp: 'Nút Replace All thay thế đồng loạt toàn bộ các vị trí tìm thấy trong văn bản.'
        },
        {
          q: 'Trong hộp thoại Find and Replace, ô "Replace with:" dùng để nhập nội dung gì?',
          opts: ['Từ hoặc cụm từ cũ cần tìm', 'Từ hoặc cụm từ mới dùng để thay thế', 'Tên tệp văn bản cần lưu', 'Số trang muốn in'],
          ans: 1,
          exp: 'Find what là từ cũ cần tìm; Replace with là từ mới thay thế vào.'
        }
      ]
    },
    {
      num: 'Bài 14',
      name: 'Thực hành tổng hợp: Hoàn thiện sổ lưu niệm',
      pages: 'tr. 61–62',
      core: 'Quy trình 4 bước hoàn thiện sản phẩm văn bản lớn: ① Tập hợp tệp (Insert → Text → Object → Text from File) · ② Bổ sung & định dạng theo Sơ đồ tư duy · ③ Tạo trang bìa (Insert → Pages → Cover Page) · ④ Rà soát chia sẻ.',
      example: 'Ghép bài cảm nghĩ và bảng danh sách thành viên lớp 6A vào chung 1 tệp Soluuniem.docx rồi chèn trang bìa mẫu Motion.',
      hook: 'Hoàn thiện một cuốn sách/sổ lưu niệm gồm <strong>2 lệnh tổng hợp cực lợi hại ở thẻ Insert</strong>: <strong>Object → Text from File</strong> (gộp nhiều tệp) và <strong>Pages → Cover Page</strong> (tạo trang bìa đẹp).',
      whenUsed: 'Gặp câu hỏi về cách ghép nội dung từ nhiều tệp Word vào 1 tệp chung và cách chèn trang bìa Cover Page.',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="Quy trình 4 bước hoàn thiện sổ lưu niệm lớp 6A"><rect x="10" y="12" width="340" height="166" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><rect x="20" y="34" width="72" height="104" rx="10" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="1.8"/><text x="56" y="58" text-anchor="middle" fill="var(--page-accent)" font-size="11.5" font-weight="800">Bước 1</text><text x="56" y="82" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Gộp tệp</text><text x="56" y="100" text-anchor="middle" fill="var(--muted)" font-size="10">Text from</text><text x="56" y="114" text-anchor="middle" fill="var(--muted)" font-size="10">File...</text><rect x="102" y="34" width="72" height="104" rx="10" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="1.8"/><text x="138" y="58" text-anchor="middle" fill="var(--page-accent)" font-size="11.5" font-weight="800">Bước 2</text><text x="138" y="82" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Bổ sung</text><text x="138" y="100" text-anchor="middle" fill="var(--muted)" font-size="10">Định dạng</text><text x="138" y="114" text-anchor="middle" fill="var(--muted)" font-size="10">&amp; Sửa lỗi</text><rect x="184" y="34" width="72" height="104" rx="10" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="2"/><text x="220" y="58" text-anchor="middle" fill="var(--active-beacon)" font-size="11.5" font-weight="800">Bước 3</text><text x="220" y="82" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Trang bìa</text><text x="220" y="100" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="700">Insert →</text><text x="220" y="114" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="700">Cover Page</text><rect x="266" y="34" width="74" height="104" rx="10" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.8"/><text x="303" y="58" text-anchor="middle" fill="var(--ok)" font-size="11.5" font-weight="800">Bước 4</text><text x="303" y="82" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Xem lại</text><text x="303" y="100" text-anchor="middle" fill="var(--muted)" font-size="10">Chia sẻ</text><text x="303" y="114" text-anchor="middle" fill="var(--muted)" font-size="10">cả lớp</text><text x="180" y="164" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">Tổng hợp trọn vẹn kĩ năng Bài 10 → 13 thành Soluuniem.docx</text></svg>',
      tts: 'Bài 14 Thực hành tổng hợp Hoàn thiện sổ lưu niệm gồm 4 bước. Bước 1 tập hợp các tệp văn bản vào chung một tệp bằng thẻ Insert, nhóm Text, chọn Object rồi chọn Text from File. Bước 2 đối chiếu sơ đồ tư duy để bổ sung nội dung, định dạng, chèn bảng và rà lỗi bằng Find Replace. Bước 3 tạo trang bìa đẹp ở Insert, nhóm Pages, chọn Cover Page. Bước 4 xem lại và chia sẻ sản phẩm.',
      points: [
        { label: 'Bước 1 — Tập hợp nhiều tệp vào 1 tệp', body: 'Không cần mở từng tệp copy thủ công: vào thẻ <strong>Insert → nhóm Text → Object → Text from File...</strong> để ghép nội dung các tệp vào Soluuniem.docx.' },
        { label: 'Bước 2 — Đối chiếu Sơ đồ tư duy & Hoàn thiện', body: 'Xem lại sơ đồ tư duy Bài 10 để rà nội dung thiếu (thầy cô, thể thao, văn nghệ), áp dụng đủ định dạng chữ/đoạn/trang, chèn ảnh, chèn bảng và <strong>Tìm kiếm – Thay thế</strong> sửa lỗi chính tả.' },
        { label: 'Bước 3 — Tạo Trang bìa (Cover Page)', body: 'Vào thẻ <strong>Insert → nhóm Pages → Cover Page</strong> → chọn 1 mẫu trang bìa đẹp (như <em>Motion</em>) → sửa năm, tiêu đề "Sổ lưu niệm lớp 6A" và thay ảnh bìa.' },
        { label: 'Bước 4 — Xem lại & Chia sẻ', body: 'Tự kiểm tra bố cục tổng thể, trình bày trước lớp để góp ý và hoàn thiện sản phẩm chung đẹp nhất.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Ghép nhanh 3 tệp bài viết của các bạn trong nhóm',
          problem: 'An, Minh và Khoa mỗi bạn làm 1 tệp Word riêng. Làm thế nào để gộp cả 3 tệp vào chung 1 tệp Soluuniem.docx nhanh và giữ nguyên định dạng?',
          hint: 'Dùng lệnh chèn văn bản từ tệp trong thẻ Insert.',
          steps: [
            '<strong>Bước 1:</strong> Tạo tệp mới Soluuniem.docx và đặt con trỏ tại vị trí cần chèn.',
            '<strong>Bước 2:</strong> Chọn thẻ <strong>Insert → nhóm lệnh Text → Object → Text from File...</strong>',
            '<strong>Bước 3:</strong> Chọn các tệp bài viết của các bạn rồi nhấn Insert để ghép tự động.'
          ]
        },
        {
          type: 'Dạng 2 · Tạo trang bìa chuyên nghiệp cho cuốn sổ',
          problem: 'Nêu 4 bước tạo trang bìa cho cuốn sổ lưu niệm lớp 6A trong Word (Hình 5.26 SGK).',
          hint: 'Đi từ thẻ Insert → nhóm Pages → chọn mẫu → sửa nội dung.',
          steps: [
            '<strong>Bước 1:</strong> Nháy chuột vào thẻ <strong>Insert</strong>.',
            '<strong>Bước 2:</strong> Trong nhóm lệnh <strong>Pages</strong>, chọn <strong>Cover Page</strong>.',
            '<strong>Bước 3:</strong> Chọn một mẫu trang bìa ưng ý (ví dụ mẫu Motion).',
            '<strong>Bước 4:</strong> Sửa năm, tiêu đề "Sổ lưu niệm lớp 6A" và thay hình ảnh bìa phù hợp.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm lệnh chèn Trang bìa ở thẻ Page Layout',
          wrong: 'Đi tìm nút Cover Page ở trong thẻ Page Layout.',
          right: 'Trang bìa (<strong>Cover Page</strong>) là đối tượng chèn thêm vào nên nằm ở thẻ <strong>Insert → nhóm Pages</strong>.'
        },
        {
          title: 'Gõ lại toàn bộ bài của bạn thay vì dùng Text from File',
          wrong: 'Mất công gõ lại từ đầu hoặc copy thiếu ảnh từ từng tệp lẻ.',
          right: 'Dùng <strong>Insert → Text → Object → Text from File...</strong> giúp gộp nhiều tệp Word cực nhanh và trọn vẹn.'
        }
      ],
      quickCheck: [
        {
          q: 'Để gộp nội dung của các tệp văn bản khác vào tệp hiện tại, em chọn lệnh nào trong Microsoft Word?',
          opts: ['Home → Editing → Replace', 'Insert → Text → Object → Text from File...', 'Page Layout → Page Setup → Margins', 'File → Print'],
          ans: 1,
          exp: 'Hình 5.25 SGK: Insert → nhóm Text → Object → Text from File...'
        },
        {
          q: 'Lệnh tạo trang bìa có sẵn mẫu đẹp (Cover Page) nằm ở thẻ và nhóm lệnh nào?',
          opts: ['Insert → Pages → Cover Page', 'Home → Paragraph → Cover Page', 'Insert → Tables → Cover Page', 'Page Layout → Orientation'],
          ans: 0,
          exp: 'Hình 5.26 SGK: chọn thẻ Insert → nhóm lệnh Pages → Cover Page.'
        },
        {
          q: 'Ở Bước 2 hoàn thiện sổ lưu niệm, em dựa vào sản phẩm nào đã làm ở Bài 10 để kiểm tra xem nội dung đã đủ chưa?',
          opts: ['Tệp công thức làm kem', 'Sơ đồ tư duy nội dung sổ lưu niệm của lớp', 'Bảng lượng mưa', 'Sơ đồ mạng máy tính'],
          ans: 1,
          exp: 'Xem lại sơ đồ tư duy đã lập ở Bài 10 để rà soát mọi nhánh nội dung cho cuốn sổ lưu niệm.'
        }
      ]
    }
  ];
})();
