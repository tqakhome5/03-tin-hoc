/**
 * assets/data/cd01-data.js — Kho Ôn Nhanh 5 Phút 5 Mảnh (Chủ đề 1: Bài 1–3 · SGK Tin học 6 KNTT)
 * Chuẩn sgk-to-web v4.2: 100% biến CSS cho SVG Light/Dark, 0 mã hex cứng.
 */
(function () {
  'use strict';
  window.TIN6_CHAPTER_LESSONS = window.TIN6_CHAPTER_LESSONS || {};
  window.CHAPTER_LESSONS = window.TIN6_CHAPTER_LESSONS;

  window.TIN6_CHAPTER_LESSONS.cd01 = [
    {
      num: 'Bài 1',
      name: 'Thông tin và dữ liệu',
      pages: 'tr. 5–7',
      core: 'Thông tin là hiểu biết con người thu được; ghi thông tin lên Vật mang tin (giấy, thẻ nhớ, tấm bảng) thì thành Dữ liệu (số, chữ, ảnh, âm thanh).',
      example: 'Tấm bảng gỗ là vật mang tin; dòng chữ "40 000đ, 35 phút" là dữ liệu; biết vé đi Đảo Cò tốn 40 nghìn đồng là thông tin.',
      hook: 'Cứ tách 3 lớp thật gọn: <strong>Thứ em nhìn/nghe thấy</strong> là Dữ liệu, <strong>vật chứa nó</strong> là Vật mang tin, còn <strong>điều não em hiểu ra</strong> mới là Thông tin.',
      whenUsed: 'Gặp câu hỏi phân biệt Thông tin, Dữ liệu và Vật mang tin từ tình huống thực tế (đèn giao thông, bảng lượng mưa, tin dự báo thời tiết).',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="Sơ đồ 3 lớp Vật mang tin, Dữ liệu và Thông tin"><rect x="12" y="14" width="336" height="162" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><rect x="24" y="42" width="94" height="88" rx="12" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="2"/><text x="71" y="68" text-anchor="middle" fill="var(--page-accent)" font-size="13" font-weight="800">Vật mang tin</text><text x="71" y="90" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="600">Đèn tín hiệu</text><text x="71" y="109" text-anchor="middle" fill="var(--muted)" font-size="11.5">Giấy, bảng, USB</text><path d="M122 86 L138 86" stroke="var(--page-accent)" stroke-width="2.5" stroke-linecap="round"/><polygon points="138,81 146,86 138,91" fill="var(--page-accent)"/><rect x="148" y="42" width="90" height="88" rx="12" fill="var(--surface)" stroke="var(--active-beacon)" stroke-width="2"/><text x="193" y="68" text-anchor="middle" fill="var(--active-beacon)" font-size="13" font-weight="800">Dữ liệu</text><text x="193" y="90" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="600">Ánh sáng xanh</text><text x="193" y="109" text-anchor="middle" fill="var(--muted)" font-size="11.5">Số, chữ, ảnh, âm</text><path d="M242 86 L256 86" stroke="var(--ok)" stroke-width="2.5" stroke-linecap="round"/><polygon points="256,81 264,86 256,91" fill="var(--ok)"/><rect x="266" y="42" width="72" height="88" rx="12" fill="var(--page-accent-soft)" stroke="var(--ok)" stroke-width="2"/><text x="302" y="68" text-anchor="middle" fill="var(--ok)" font-size="13" font-weight="800">Thông tin</text><text x="302" y="90" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">Qua đường</text><text x="302" y="109" text-anchor="middle" fill="var(--ink)" font-size="11.5">an toàn!</text><text x="180" y="158" text-anchor="middle" fill="var(--muted)" font-size="12" font-weight="700">Não hiểu dữ liệu → Tạo thông tin → Quyết định đúng</text></svg>',
      tts: 'Bài 1 Thông tin và dữ liệu. Hãy nhớ ba lớp: vật chứa dữ liệu là vật mang tin, con số chữ viết hình ảnh âm thanh ghi trên đó là dữ liệu, còn hiểu biết nảy ra trong đầu con người là thông tin. Thông tin phụ thuộc vào người tiếp nhận và giúp ta đưa ra lựa chọn tốt hơn.',
      points: [
        { label: 'Thông tin là gì?', body: 'Là <strong>những gì đem lại hiểu biết</strong> cho con người về thế giới xung quanh và về chính bản thân mình.' },
        { label: 'Dữ liệu và 4 dạng thể hiện', body: 'Thông tin ghi lên vật mang tin trở thành <strong>dữ liệu</strong>, thể hiện qua: <strong>con số, văn bản, hình ảnh, âm thanh</strong>.' },
        { label: 'Vật mang tin', body: 'Là phương tiện lưu trữ và truyền tải thông tin: <strong>giấy viết, tấm bảng, đĩa CD, thẻ nhớ, ổ cứng, đèn giao thông</strong>...' },
        { label: 'Tầm quan trọng của thông tin', body: 'Đem lại hiểu biết và <strong>có thể làm thay đổi hành động</strong>. Thông tin đúng giúp ta đưa ra lựa chọn tốt, hoạt động hiệu quả (cùng một dữ liệu nhưng em bé 5 tuổi chưa biết đọc sẽ không thu được thông tin).' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tách Thông tin, Dữ liệu và Vật mang tin',
          problem: 'Tấm bảng gỗ ở bến đò viết "Đảo Cò, xuồng máy, 40 000đ, 35 phút". Hãy chỉ rõ đâu là vật mang tin, dữ liệu và thông tin.',
          hint: 'Hỏi 3 câu: Cái gì cầm/sờ được để chứa chữ? Trên đó viết gì? Khách du lịch đọc xong hiểu ra điều gì?',
          steps: [
            '<strong>Bước 1 (Vật mang tin):</strong> Tấm bảng gỗ (và tờ giấy ghim trên bảng) là vật mang tin vì nó lưu giữ chữ và số.',
            '<strong>Bước 2 (Dữ liệu):</strong> Các chữ và số rời "Đảo Cò, xuồng máy, 40 000đ, 35 phút" là dữ liệu dạng văn bản và số.',
            '<strong>Bước 3 (Thông tin):</strong> Hiểu biết "Đi ra Đảo Cò bằng xuồng máy mất 35 phút, giá vé 40 000 đồng" là thông tin.'
          ]
        },
        {
          type: 'Dạng 2 · Đọc Bảng 1.1 lượng mưa (SGK tr. 7)',
          problem: 'Trong Bảng 1.1 lượng mưa, các con số "134,2; 92,2; 200,7" và câu kết luận "Tháng 6, Đà Nẵng ít mưa nhất" cái nào là dữ liệu, cái nào là thông tin?',
          hint: 'Con số thô trong bảng chưa so sánh khác với câu nhận xét đã rút ra hiểu biết.',
          steps: [
            '<strong>Bước 1:</strong> Các con số ghi trong ô bảng là <strong>dữ liệu</strong> (dạng số).',
            '<strong>Bước 2:</strong> Câu phát biểu "Tháng 6, Đà Nẵng ít mưa nhất so với Hà Nội và Huế" là <strong>thông tin</strong> vì đem lại hiểu biết sau khi so sánh.',
            '<strong>Bước 3:</strong> Thông tin Huế ít mưa nhất tháng 3 (34,1 mm) giúp gia đình chọn thời điểm du lịch Huế khô ráo.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm Dữ liệu rời với Thông tin hoàn chỉnh',
          wrong: 'Thấy dãy số "16:00" và "0123456789" đứng trơ trọi liền gọi đó là thông tin.',
          right: 'Các số đứng rời là <strong>dữ liệu</strong>; chỉ khi hiểu thành "Hãy gọi cho tôi lúc 16 giờ theo số 0123456789" mới trở thành <strong>thông tin</strong>.'
        },
        {
          title: 'Tưởng cứ có Dữ liệu là ai cũng có Thông tin',
          wrong: 'Cho rằng mọi người nhìn cùng một bản tin chữ đều thu được thông tin như nhau.',
          right: 'Thông tin <strong>phụ thuộc vào người tiếp nhận</strong>: em bé 5 tuổi chưa biết đọc sẽ không hiểu dữ liệu bản tin thời tiết.'
        }
      ],
      quickCheck: [
        {
          q: 'Trong tình huống Minh thấy đèn giao thông bật xanh và biết mình được qua đường an toàn, chiếc đèn giao thông là gì?',
          opts: ['Thông tin', 'Dữ liệu', 'Vật mang tin', 'Bộ xử lí'],
          ans: 2,
          exp: 'Đèn giao thông chứa và phát ra tín hiệu ánh sáng xanh nên nó là Vật mang tin.'
        },
        {
          q: 'Mẹ nói "Trời sắp mưa" khiến An quay vào lấy chiếc ô. Tình huống này minh hoạ rõ nhất điều gì?',
          opts: ['Dữ liệu chỉ có dạng âm thanh', 'Thông tin có khả năng làm thay đổi hành động con người', 'Chiếc ô là vật mang tin', 'Mọi thông tin đều ghi trên giấy'],
          ans: 1,
          exp: 'Thông tin "trời sắp mưa" làm An thay đổi hành động từ đi tay không sang cầm theo ô.'
        },
        {
          q: 'Phương án nào sau đây là DỮ LIỆU chứ chưa đủ thành câu thông tin trọn vẹn?',
          opts: ['Hãy gọi cho tôi lúc 16 giờ theo số 0123456789', 'Tháng 3 ở Huế ít mưa nhất trong năm', '16:00 · 0123456789', 'Hôm nay trời nắng nên An mặc áo cộc tay'],
          ans: 2,
          exp: 'Con số "16:00" và "0123456789" đứng rời chưa gắn ngữ cảnh hiểu biết là dữ liệu.'
        }
      ]
    },
    {
      num: 'Bài 2',
      name: 'Xử lí thông tin',
      pages: 'tr. 8–11',
      core: 'Xử lí thông tin gồm 4 hoạt động: Thu nhận → Lưu trữ → Xử lí → Truyền; máy tính thực hiện đủ cả 4 bước qua Thiết bị vào, Bộ nhớ, CPU và Thiết bị ra.',
      example: 'Chép bài vào vở là Lưu trữ; làm tính nhẩm là Xử lí; thuyết trình trước lớp là Truyền thông tin.',
      hook: 'Dù là <strong>bộ não người</strong> hay <strong>chiếc máy tính</strong>, chu trình thông tin luôn xoay quanh đúng <strong>4 bước: Thu nhận · Lưu trữ · Xử lí · Truyền</strong>.',
      whenUsed: 'Gặp câu hỏi phân loại hành động vào 4 bước xử lí thông tin, hoặc ghép 4 bộ phận phần cứng máy tính với chức năng tương ứng.',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="Sơ đồ 4 hoạt động xử lí thông tin trong máy tính"><rect x="10" y="12" width="340" height="166" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><rect x="20" y="34" width="84" height="58" rx="10" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="2"/><text x="62" y="58" text-anchor="middle" fill="var(--page-accent)" font-size="12" font-weight="800">Thiết bị vào</text><text x="62" y="76" text-anchor="middle" fill="var(--muted)" font-size="11">Thu nhận</text><path d="M106 63 L128 63" stroke="var(--page-accent)" stroke-width="2.2"/><polygon points="128,58 136,63 128,68" fill="var(--page-accent)"/><rect x="138" y="34" width="84" height="58" rx="10" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="2.2"/><text x="180" y="58" text-anchor="middle" fill="var(--active-beacon)" font-size="12.5" font-weight="800">Bộ xử lí</text><text x="180" y="76" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">CPU · Xử lí</text><path d="M224 63 L246 63" stroke="var(--ok)" stroke-width="2.2"/><polygon points="246,58 254,63 246,68" fill="var(--ok)"/><rect x="256" y="34" width="84" height="58" rx="10" fill="var(--surface)" stroke="var(--ok)" stroke-width="2"/><text x="298" y="58" text-anchor="middle" fill="var(--ok)" font-size="12" font-weight="800">Thiết bị ra</text><text x="298" y="76" text-anchor="middle" fill="var(--muted)" font-size="11">Truyền / Chia sẻ</text><path d="M172 95 L172 114 M188 114 L188 95" stroke="var(--page-accent)" stroke-width="2"/><polygon points="168,112 172,119 176,112" fill="var(--page-accent)"/><polygon points="184,97 188,90 192,97" fill="var(--page-accent)"/><rect x="116" y="121" width="128" height="44" rx="10" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="2"/><text x="180" y="141" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="800">Bộ nhớ (Lưu trữ)</text><text x="180" y="157" text-anchor="middle" fill="var(--muted)" font-size="11">Thẻ nhớ · Ổ cứng · Đĩa</text></svg>',
      tts: 'Bài 2 Xử lí thông tin. Quá trình xử lí thông tin gồm 4 hoạt động: thu nhận, lưu trữ, xử lí và truyền thông tin. Máy tính có đủ 4 thành phần tương ứng là thiết bị vào, bộ nhớ, bộ xử lí CPU và thiết bị ra. Máy tính tính toán nhanh, chính xác, lưu trữ lớn và làm việc bền bỉ.',
      points: [
        { label: '4 hoạt động xử lí thông tin', body: '<strong>Thu nhận</strong> (giác quan tiếp nhận) · <strong>Lưu trữ</strong> (ghi nhớ trong não hoặc ghi chép lên vật mang tin) · <strong>Xử lí</strong> (so sánh, tính toán, suy luận tạo thông tin mới) · <strong>Truyền</strong> (chia sẻ hoặc điều khiển hành vi).' },
        { label: '4 thành phần của máy tính (Hình 1.2)', body: '<strong>Thiết bị vào</strong> (bàn phím, chuột, máy quét) → <strong>Bộ xử lí CPU</strong> (chạy chương trình) ↔ <strong>Bộ nhớ</strong> (đĩa quang, đĩa từ, thẻ nhớ) → <strong>Thiết bị ra</strong> (màn hình, máy in, loa).' },
        { label: 'Bộ nhớ cũng là vật mang tin', body: 'Vật mang tin xuất hiện trong hoạt động <strong>lưu trữ</strong> và <strong>truyền</strong> thông tin; bộ nhớ máy tính chính là một loại vật mang tin hiện đại.' },
        { label: '5 ưu thế vượt trội của máy tính', body: 'Thu nhận đa dạng · Tính toán <strong>nhanh</strong> (hàng trăm tỉ phép tính/giây) · <strong>Chính xác</strong> · Lưu trữ <strong>dung lượng lớn</strong> · Làm việc <strong>bền bỉ</strong> suốt ngày đêm.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân loại hành động vào 4 bước (SGK tr. 9 & 11)',
          problem: 'Phân loại 4 việc sau: (a) Nghe nhạc trên đài; (b) Chép bài trên bảng vào vở; (c) Làm phép tính nhẩm; (d) Thuyết trình trước lớp.',
          hint: 'Xem thông tin đang đi vào, được cất giữ, được biến đổi thành cái mới, hay đang phát ra cho người khác.',
          steps: [
            '<strong>(a) Nghe nhạc trên đài:</strong> <strong>Thu nhận thông tin</strong> (tai nghe tiếp nhận âm thanh).',
            '<strong>(b) Chép bài vào vở:</strong> <strong>Lưu trữ thông tin</strong> (ghi lên vật mang tin là vở để dùng sau).',
            '<strong>(c) Làm phép tính nhẩm:</strong> <strong>Xử lí thông tin</strong> (não biến đổi các số ban đầu thành kết quả mới).',
            '<strong>(d) Thuyết trình trước lớp:</strong> <strong>Truyền thông tin</strong> (chia sẻ hiểu biết cho cả lớp).'
          ]
        },
        {
          type: 'Dạng 2 · Ghép thiết bị phần cứng với 4 chức năng',
          problem: 'Cho các thiết bị: bàn phím, máy quét, thẻ nhớ, CPU, máy in, màn hình. Xếp vào 4 nhóm của máy tính.',
          hint: 'Vào = đưa dữ liệu vào máy; Ra = đưa kết quả ra cho người dùng.',
          steps: [
            '<strong>Thiết bị vào (Thu nhận):</strong> Bàn phím, máy quét (và chuột, micro).',
            '<strong>Bộ nhớ (Lưu trữ):</strong> Thẻ nhớ (và ổ cứng, đĩa CD/DVD, RAM).',
            '<strong>Bộ xử lí (Xử lí):</strong> CPU (thực hiện lệnh chương trình).',
            '<strong>Thiết bị ra (Truyền/Chia sẻ):</strong> Màn hình, máy in (và loa).'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm máy quét (Scanner) là Thiết bị ra',
          wrong: 'Thấy máy quét nằm cạnh máy in nên xếp máy quét vào Thiết bị ra.',
          right: 'Máy quét chụp tài liệu giấy đưa hình ảnh <strong>vào</strong> máy tính nên là <strong>Thiết bị vào</strong>; máy in mới là Thiết bị ra.'
        },
        {
          title: 'Quên rằng ghi chép vào vở là Lưu trữ',
          wrong: 'Nghĩ lưu trữ chỉ xảy ra trong bộ nhớ não hoặc USB.',
          right: 'Chép bài vào vở hoặc ghi nhật kí chuyến tham quan chính là <strong>Lưu trữ thông tin</strong> lên vật mang tin.'
        }
      ],
      quickCheck: [
        {
          q: 'Chức năng chính của bộ nhớ máy tính (ổ cứng, thẻ nhớ, đĩa quang) là gì?',
          opts: ['Thu nhận thông tin', 'Lưu trữ thông tin', 'Hiển thị thông tin', 'Tạo ra âm thanh'],
          ans: 1,
          exp: 'Bộ nhớ có nhiệm vụ Lưu trữ thông tin và trao đổi hai chiều với CPU.'
        },
        {
          q: 'Hoạt động "Chuyển thể một bài văn xuôi thành văn vần" thuộc bước nào trong quá trình xử lí thông tin?',
          opts: ['Thu nhận thông tin', 'Lưu trữ thông tin', 'Xử lí thông tin', 'Truyền thông tin'],
          ans: 2,
          exp: 'Biến đổi văn xuôi thành văn vần là biến đổi thông tin ban đầu thành thông tin mới → Xử lí thông tin.'
        },
        {
          q: 'Nhóm thiết bị nào sau đây ĐỀU là thiết bị vào của máy tính?',
          opts: ['Bàn phím, chuột, máy quét', 'Màn hình, máy in, chuột', 'CPU, bàn phím, loa', 'Thẻ nhớ, máy in, màn hình'],
          ans: 0,
          exp: 'Bàn phím, chuột và máy quét đều dùng để đưa dữ liệu vào máy tính (thu nhận thông tin).'
        }
      ]
    },
    {
      num: 'Bài 3',
      name: 'Thông tin trong máy tính',
      pages: 'tr. 12–15',
      core: 'Mọi số, văn bản, ảnh (pixel), âm thanh trong máy tính đều mã hoá thành dãy bit 0–1; 1 Byte = 8 bit và các bội số KB, MB, GB, TB gấp nhau đúng 1024 lần.',
      example: 'Ảnh 8×8 ô đen (1) trắng (0) tốn 64 bit = 8 Byte; thẻ nhớ 16 GB chứa được khoảng 1365 ảnh 12 MB.',
      hook: 'Máy tính chỉ biết <strong>0 và 1 (bit)</strong> — ghép <strong>8 bit thành 1 Byte</strong> rồi cứ nhân <strong>1024</strong> để lên KB → MB → GB → TB.',
      whenUsed: 'Gặp bài mã hoá số 0–7 bằng chia đôi (trái=0, phải=1), đổi ảnh lưới 8×8 thành dãy bit, hoặc tính số tệp chứa vừa trong thẻ nhớ/USB.',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="Sơ đồ 8 bit ghép thành 1 Byte và thang đo KB MB GB TB"><rect x="10" y="12" width="340" height="166" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><text x="180" y="34" text-anchor="middle" fill="var(--page-accent)" font-size="12.5" font-weight="800">8 bit liên tục = 1 Byte (Kí tự "A")</text><g transform="translate(28,44)"><rect x="0" y="0" width="36" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="18" y="22" text-anchor="middle" fill="var(--muted)" font-size="14" font-weight="800">0</text><rect x="38" y="0" width="36" height="34" rx="6" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.6"/><text x="56" y="22" text-anchor="middle" fill="var(--page-accent)" font-size="14" font-weight="800">1</text><rect x="76" y="0" width="36" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="94" y="22" text-anchor="middle" fill="var(--muted)" font-size="14" font-weight="800">0</text><rect x="114" y="0" width="36" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="132" y="22" text-anchor="middle" fill="var(--muted)" font-size="14" font-weight="800">0</text><rect x="152" y="0" width="36" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="170" y="22" text-anchor="middle" fill="var(--muted)" font-size="14" font-weight="800">0</text><rect x="190" y="0" width="36" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="208" y="22" text-anchor="middle" fill="var(--muted)" font-size="14" font-weight="800">0</text><rect x="228" y="0" width="36" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="246" y="22" text-anchor="middle" fill="var(--muted)" font-size="14" font-weight="800">0</text><rect x="266" y="0" width="36" height="34" rx="6" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.6"/><text x="284" y="22" text-anchor="middle" fill="var(--page-accent)" font-size="14" font-weight="800">1</text></g><text x="180" y="106" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="800">Thang đơn vị dung lượng (mỗi bậc × 1024)</text><rect x="22" y="118" width="54" height="36" rx="8" fill="var(--surface)" stroke="var(--page-accent)"/><text x="49" y="141" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="800">B</text><rect x="88" y="118" width="56" height="36" rx="8" fill="var(--surface)" stroke="var(--page-accent)"/><text x="116" y="141" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="800">KB</text><rect x="156" y="118" width="56" height="36" rx="8" fill="var(--surface)" stroke="var(--page-accent)"/><text x="184" y="141" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="800">MB</text><rect x="224" y="118" width="56" height="36" rx="8" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="1.8"/><text x="252" y="141" text-anchor="middle" fill="var(--active-beacon)" font-size="13" font-weight="800">GB</text><rect x="292" y="118" width="48" height="36" rx="8" fill="var(--surface)" stroke="var(--ok)"/><text x="316" y="141" text-anchor="middle" fill="var(--ok)" font-size="13" font-weight="800">TB</text><text x="82" y="140" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">→</text><text x="150" y="140" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">→</text><text x="218" y="140" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">→</text><text x="286" y="140" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">→</text><text x="180" y="170" text-anchor="middle" fill="var(--muted)" font-size="11">KB ≈ nghìn · MB ≈ triệu · GB ≈ tỉ · TB ≈ nghìn tỉ byte</text></svg>',
      tts: 'Bài 3 Thông tin trong máy tính. Mọi thông tin gồm số, văn bản, hình ảnh pixel và âm thanh đều biểu diễn bằng dãy bit gồm 0 và 1. Bit là đơn vị nhỏ nhất. Một byte bằng 8 bit. Các đơn vị kilobyte, megabyte, gigabyte và terabyte gấp nhau đúng 1024 lần.',
      points: [
        { label: 'Bit và Dãy bit (Binary digIT)', body: '<strong>Bit</strong> (0 hoặc 1) là <strong>đơn vị nhỏ nhất</strong> trong lưu trữ thông tin. Số 0–7 cần 3 bit (000 → 111); số 0–15 cần 4 bit.' },
        { label: 'Mã hoá văn bản, ảnh & âm thanh', body: '<strong>Văn bản:</strong> tra bảng mã từng kí tự (CAFE → 4 byte). <strong>Ảnh đen trắng:</strong> lưới điểm ảnh (pixel), đen = 1, trắng = 0. <strong>Âm thanh:</strong> ghi tốc độ rung (nốt La = 440 lần/giây → 110111000).' },
        { label: 'Bảng đơn vị B → KB → MB → GB → TB', body: '<strong>1 Byte = 8 bit</strong>; 1 KB = 1024 B (≈ 1 nghìn B); 1 MB = 1024 KB (≈ 1 triệu B); 1 GB = 1024 MB (≈ 1 tỉ B); 1 TB = 1024 GB (≈ 1 nghìn tỉ B).' },
        { label: 'Ước lượng bộ nhớ thông dụng (SGK tr. 15)', body: 'Bộ nhớ trong PC: <strong>2–16 GB</strong>; đĩa CD ≈ <strong>700 MB</strong>; đĩa DVD: <strong>4,7–17 GB</strong>; ổ cứng: vài trăm GB đến vài TB; thẻ nhớ: hàng trăm GB.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Mã hoá số bằng chia đôi (Hoạt động 1 SGK tr. 12)',
          problem: 'Mã hoá số 6 trong dãy 0..7 thành dãy 3 bit với quy ước: nửa trái = 0, nửa phải = 1.',
          hint: 'Chia đôi 3 lần liên tiếp và ghi lại nửa nào chứa số 6.',
          steps: [
            '<strong>Lần 1:</strong> Chia [0,1,2,3] | [4,5,6,7] → số 6 ở nửa <strong>phải (1)</strong>.',
            '<strong>Lần 2:</strong> Chia [4,5] | [6,7] → số 6 ở nửa <strong>phải (1)</strong>.',
            '<strong>Lần 3:</strong> Chia [6] | [7] → số 6 ở nửa <strong>trái (0)</strong>. Kết quả: <strong>6 → 110</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Ước lượng số ảnh chứa trong thẻ nhớ (SGK tr. 15)',
          problem: 'Mỗi bức ảnh nặng 12 MB. Hỏi thẻ nhớ 16 GB chứa được tối đa khoảng bao nhiêu bức ảnh như vậy?',
          hint: 'Đổi 16 GB sang MB trước bằng cách nhân 1024, rồi chia cho 12 và lấy phần nguyên.',
          steps: [
            '<strong>Bước 1 (Đổi đơn vị):</strong> 16 GB = 16 × 1024 MB = <strong>16 384 MB</strong>.',
            '<strong>Bước 2 (Chia lấy phần nguyên):</strong> 16 384 : 12 = 1365,33...',
            '<strong>Kết luận:</strong> Thẻ nhớ 16 GB chứa được tối đa khoảng <strong>1 365 bức ảnh</strong> (không làm tròn lên 1366).'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm 1 Byte = 10 bit hoặc 1 KB = 1000 Byte',
          wrong: 'Tính 1 GB = 1000 MB hoặc tưởng 1 Byte = 10 bit.',
          right: 'Chuẩn Tin học: <strong>1 Byte = 8 bit</strong> và mỗi bậc B → KB → MB → GB → TB gấp nhau đúng <strong>1024 lần</strong> (chỉ dùng 1 nghìn / 1 tỉ khi hỏi "xấp xỉ").'
        },
        {
          title: 'Nhầm Bit với Byte khi hỏi đơn vị nhỏ nhất',
          wrong: 'Chọn Byte là đơn vị nhỏ nhất đo dung lượng thông tin.',
          right: '<strong>Bit</strong> mới là đơn vị nhỏ nhất; Byte là đơn vị thường dùng thực tế (bằng 8 bit).'
        }
      ],
      quickCheck: [
        {
          q: 'Một GB (gigabyte) xấp xỉ bằng bao nhiêu byte?',
          opts: ['Một nghìn byte', 'Một triệu byte', 'Một tỉ byte', 'Một nghìn tỉ byte'],
          ans: 2,
          exp: 'KB ≈ nghìn, MB ≈ triệu, GB ≈ 1 tỉ byte, TB ≈ nghìn tỉ byte.'
        },
        {
          q: 'Trong lưới ảnh đen trắng 8 × 8 (mỗi pixel là 1 bit), cả bức ảnh chiếm đúng bao nhiêu Byte?',
          opts: ['8 Byte', '16 Byte', '64 Byte', '512 Byte'],
          ans: 0,
          exp: '8 × 8 = 64 bit. Vì 1 Byte = 8 bit nên 64 : 8 = 8 Byte.'
        },
        {
          q: 'Theo quy ước chia đôi dãy 0..7 (trái = 0, phải = 1), số 3 được mã hoá thành dãy bit nào?',
          opts: ['010', '011', '100', '101'],
          ans: 1,
          exp: 'Số 3 nằm nửa trái [0..3] (0) → nửa phải [2,3] (1) → nửa phải [3] (1) → 011.'
        }
      ]
    }
  ];
})();
