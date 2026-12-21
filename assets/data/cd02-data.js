/**
 * assets/data/cd02-data.js — Kho Ôn Nhanh 5 Phút 5 Mảnh (Chủ đề 2: Bài 4–5 · SGK Tin học 6 KNTT)
 * Chuẩn sgk-to-web v4.2: 100% biến CSS cho SVG Light/Dark, 0 mã hex cứng.
 */
(function () {
  'use strict';
  window.TIN6_CHAPTER_LESSONS = window.TIN6_CHAPTER_LESSONS || {};
  window.CHAPTER_LESSONS = window.TIN6_CHAPTER_LESSONS;

  window.TIN6_CHAPTER_LESSONS.cd02 = [
    {
      num: 'Bài 4',
      name: 'Mạng máy tính',
      pages: 'tr. 16–19',
      core: 'Từ 2 máy tính trở lên nối với nhau để trao đổi dữ liệu và dùng chung thiết bị là mạng máy tính, gồm 3 thành phần: Thiết bị đầu cuối, Thiết bị kết nối và Phần mềm mạng.',
      example: 'Ở Hình 2.1: Máy tính, điện thoại, máy in là thiết bị đầu cuối; Switch, dây mạng, bộ định tuyến không dây là thiết bị kết nối.',
      hook: 'Muốn tạo một <strong>Mạng máy tính</strong> luôn cần đủ <strong>kiềng 3 chân</strong>: <strong>Thiết bị đầu cuối</strong> (người gửi/nhận) + <strong>Thiết bị kết nối</strong> (đường &amp; trạm trung chuyển) + <strong>Phần mềm mạng</strong> (luật giao thông).',
      whenUsed: 'Gặp câu hỏi phân loại thiết bị đầu cuối vs thiết bị kết nối trên sơ đồ Hình 2.1 / 2.2, hoặc giải thích ưu điểm kết nối không dây.',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="Sơ đồ 3 thành phần của mạng máy tính"><rect x="10" y="12" width="340" height="166" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><line x1="88" y1="60" x2="152" y2="90" stroke="var(--page-accent)" stroke-width="2.2"/><line x1="88" y1="132" x2="152" y2="100" stroke="var(--page-accent)" stroke-width="2.2"/><line x1="208" y1="95" x2="256" y2="95" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="5 4"/><rect x="20" y="36" width="76" height="44" rx="9" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="1.8"/><text x="58" y="56" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="800">Máy tính</text><text x="58" y="71" text-anchor="middle" fill="var(--muted)" font-size="10.5">Đầu cuối</text><rect x="20" y="110" width="76" height="44" rx="9" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="1.8"/><text x="58" y="130" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="800">Máy in</text><text x="58" y="145" text-anchor="middle" fill="var(--muted)" font-size="10.5">Đầu cuối</text><rect x="136" y="66" width="88" height="58" rx="11" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="2"/><text x="180" y="91" text-anchor="middle" fill="var(--active-beacon)" font-size="12" font-weight="800">Switch /</text><text x="180" y="109" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Router Wi-Fi</text><rect x="256" y="66" width="84" height="58" rx="11" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.8"/><text x="298" y="91" text-anchor="middle" fill="var(--ok)" font-size="11.5" font-weight="800">Điện thoại</text><text x="298" y="109" text-anchor="middle" fill="var(--muted)" font-size="10.5">Sóng Wi-Fi</text><text x="180" y="166" text-anchor="middle" fill="var(--muted)" font-size="11.5" font-weight="700">1. Đầu cuối · 2. Kết nối (có/không dây) · 3. Phần mềm mạng</text></svg>',
      tts: 'Bài 4 Mạng máy tính. Hai hay nhiều máy tính và thiết bị nối với nhau tạo thành mạng máy tính để trao đổi dữ liệu và dùng chung thiết bị. Mạng gồm ba thành phần: thiết bị đầu cuối, thiết bị kết nối như Switch và Router, cùng phần mềm mạng. Kết nối không dây linh hoạt, dễ lắp đặt và phủ sóng rộng.',
      points: [
        { label: 'Khái niệm & 2 lợi ích chính', body: 'Từ <strong>2 máy tính trở lên</strong> nối với nhau tạo thành mạng máy tính để: ① <strong>Trao đổi dữ liệu</strong> (gửi ảnh, tài liệu) và ② <strong>Chia sẻ thiết bị</strong> (nhiều máy dùng chung 1 máy in).' },
        { label: '3 thành phần của mạng máy tính', body: '① <strong>Thiết bị đầu cuối</strong> (PC, laptop, điện thoại, máy in, máy quét, máy chủ) · ② <strong>Thiết bị kết nối</strong> (đường truyền, Hub, Switch, Router, Wireless Router, Access Point) · ③ <strong>Phần mềm mạng</strong>.' },
        { label: 'Đường truyền có dây vs không dây', body: '<strong>Có dây:</strong> dây cáp mạng nhìn thấy được. <strong>Không dây:</strong> sóng vô tuyến (Wi-Fi, Bluetooth...) không nhìn thấy.' },
        { label: '5 ưu điểm của mạng không dây', body: 'Tiện cho thiết bị di động · Linh hoạt di chuyển vẫn giữ mạng · Dễ lắp đặt không đục tường · Tránh đứt dây do mưa bão/chuột cắn · Phủ sóng rộng nơi công cộng.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Đọc sơ đồ Hình 2.1 & 2.2 (SGK tr. 18–19)',
          problem: 'Trong nhà bạn An có 2 điện thoại của bố mẹ và 1 laptop cùng bắt Wi-Fi từ cục phát ở phòng khách. Chúng có tạo thành mạng máy tính không? Chỉ rõ các thiết bị.',
          hint: 'Điện thoại thông minh cũng xử lí thông tin như máy tính thu nhỏ; kiểm tra xem chúng có chung thiết bị kết nối không.',
          steps: [
            '<strong>Bước 1 (Kết luận):</strong> <strong>Có</strong>, vì có từ 2 thiết bị xử lí thông tin trở lên cùng kết nối với nhau qua sóng Wi-Fi.',
            '<strong>Bước 2 (Thiết bị đầu cuối):</strong> 2 điện thoại di động và 1 máy tính xách tay.',
            '<strong>Bước 3 (Thiết bị kết nối):</strong> Bộ định tuyến không dây (Wireless Router) và đường truyền sóng Wi-Fi.'
          ]
        },
        {
          type: 'Dạng 2 · Nêu tình huống không dây tiện hơn có dây',
          problem: 'Hãy nêu 2 tình huống cụ thể trong đời sống mà kết nối không dây vượt trội hơn kết nối có dây.',
          hint: 'Nghĩ tới lúc đang di chuyển hoặc nơi đông người nhiều điện thoại.',
          steps: [
            '<strong>Tình huống 1:</strong> Hành khách ngồi trên xe khách hoặc tàu hoả vẫn dùng điện thoại tra bản đồ, xem tin tức qua sóng di động/Wi-Fi.',
            '<strong>Tình huống 2:</strong> Tại sân bay, trường học hay quán sách, hàng chục học sinh mở laptop/điện thoại học trực tuyến mà không cần kéo hàng chục sợi dây mạng vướng víu.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Xếp Máy in hoặc Máy quét vào Thiết bị kết nối',
          wrong: 'Thấy máy in nối vào Switch nên tưởng máy in là thiết bị kết nối.',
          right: 'Máy in, máy quét, máy ảnh, điện thoại đều là <strong>Thiết bị đầu cuối</strong> (điểm gửi/nhận). Thiết bị kết nối chỉ gồm dây, sóng, Hub, Switch, Router, Access Point.'
        },
        {
          title: 'Quên thành phần thứ 3 là Phần mềm mạng',
          wrong: 'Chỉ kể 2 thành phần phần cứng (đầu cuối và kết nối) là đủ chạy mạng.',
          right: 'Thiếu <strong>Phần mềm mạng</strong> (ứng dụng truyền thông + phần mềm điều khiển truyền dữ liệu) thì các thiết bị không hiểu luật để truyền tin cho nhau.'
        }
      ],
      quickCheck: [
        {
          q: 'Nhóm nào sau đây ĐỀU là thiết bị kết nối mạng?',
          opts: ['Switch, Wireless Router, dây cáp mạng', 'Máy in, Switch, điện thoại', 'Máy chủ, laptop, máy quét', 'Điện thoại, Access Point, máy ảnh'],
          ans: 0,
          exp: 'Switch (bộ chuyển mạch), Wireless Router (bộ định tuyến không dây) và cáp mạng là thiết bị kết nối.'
        },
        {
          q: 'Trong sơ đồ Hình 2.2 SGK, những thiết bị nào kết nối KHÔNG DÂY tới bộ định tuyến không dây?',
          opts: ['Máy tính để bàn và Bộ chuyển mạch', 'Máy tính xách tay và Điện thoại di động', 'Bộ định tuyến và Máy in', 'Chỉ có Máy tính để bàn'],
          ans: 1,
          exp: 'Laptop và điện thoại di động kết nối bằng sóng không dây (Wi-Fi) với bộ định tuyến không dây.'
        },
        {
          q: 'Lợi ích cốt lõi nhất khi kết nối các máy tính thành mạng máy tính là gì?',
          opts: ['Tiết kiệm điện năng tiêu thụ', 'Dễ tháo lắp sửa chữa phần cứng', 'Trao đổi dữ liệu và chia sẻ thiết bị dùng chung', 'Làm máy tính tự động tăng dung lượng ổ cứng'],
          ans: 2,
          exp: 'Mạng máy tính giúp người dùng trao đổi thông tin, chia sẻ dữ liệu và dùng chung thiết bị (như máy in).'
        }
      ]
    },
    {
      num: 'Bài 5',
      name: 'Internet',
      pages: 'tr. 20–22',
      core: 'Internet là mạng của các mạng máy tính toàn cầu, truy cập qua nhà cung cấp dịch vụ ISP và có 4 đặc điểm chính: Toàn cầu, Tương tác, Dễ tiếp cận, Không chủ sở hữu.',
      example: 'Nhờ Internet, mẹ bạn An đặt vé máy bay trực tuyến mà không cần ra phòng vé; học sinh học ngoại ngữ trực tuyến từ xa.',
      hook: '<strong>Internet = Mạng của các mạng toàn cầu</strong>, không của riêng ai — nhớ câu thần chú 4 đặc điểm: <strong>Toàn cầu · Tương tác · Dễ tiếp cận · Không chủ sở hữu</strong>.',
      whenUsed: 'Gặp câu hỏi trắc nghiệm chọn đúng 4 đặc điểm chính (tránh lẫn đặc điểm phụ), cách kết nối qua ISP và lợi ích thực tế của Internet.',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="Sơ đồ Internet kết nối các mạng qua ISP và 4 đặc điểm chính"><rect x="10" y="12" width="340" height="166" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><circle cx="180" cy="95" r="42" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2.4"/><text x="180" y="92" text-anchor="middle" fill="var(--page-accent)" font-size="14" font-weight="800">INTERNET</text><text x="180" y="109" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700">Qua ISP</text><line x1="114" y1="54" x2="144" y2="74" stroke="var(--page-accent)" stroke-width="1.8"/><line x1="246" y1="54" x2="216" y2="74" stroke="var(--page-accent)" stroke-width="1.8"/><line x1="114" y1="136" x2="144" y2="116" stroke="var(--ok)" stroke-width="1.8"/><line x1="246" y1="136" x2="216" y2="116" stroke="var(--active-beacon)" stroke-width="1.8"/><rect x="18" y="26" width="104" height="36" rx="9" fill="var(--surface)" stroke="var(--page-accent)"/><text x="70" y="49" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="800">1. Toàn cầu</text><rect x="238" y="26" width="104" height="36" rx="9" fill="var(--surface)" stroke="var(--page-accent)"/><text x="290" y="49" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="800">2. Tương tác</text><rect x="18" y="128" width="104" height="36" rx="9" fill="var(--surface)" stroke="var(--ok)"/><text x="70" y="151" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="800">3. Dễ tiếp cận</text><rect x="228" y="128" width="114" height="36" rx="9" fill="var(--surface)" stroke="var(--active-beacon)"/><text x="285" y="151" text-anchor="middle" fill="var(--active-beacon)" font-size="11.5" font-weight="800">4. Không chủ sở hữu</text></svg>',
      tts: 'Bài 5 Internet. Internet là mạng liên kết các mạng máy tính trên khắp thế giới. Để truy cập Internet cần đăng kí qua nhà cung cấp dịch vụ ISP. Bốn đặc điểm chính của Internet là tính toàn cầu, tính tương tác, tính dễ tiếp cận và tính không chủ sở hữu.',
      points: [
        { label: 'Internet & Nhà cung cấp ISP', body: 'Internet là <strong>mạng liên kết các mạng máy tính trên khắp thế giới</strong>. Muốn kết nối Internet phải đăng kí qua <strong>nhà cung cấp dịch vụ Internet (ISP)</strong>.' },
        { label: '4 đặc điểm CHÍNH của Internet', body: '① <strong>Tính toàn cầu</strong> (phủ khắp thế giới) · ② <strong>Tính tương tác</strong> (gửi/nhận tức thời 2 chiều) · ③ <strong>Tính dễ tiếp cận</strong> (mọi lúc, mọi nơi) · ④ <strong>Tính không chủ sở hữu</strong> (không thuộc riêng cá nhân hay tổ chức nào).' },
        { label: '4 đặc điểm KHÁC cần phân biệt', body: 'Tính cập nhật · Tính lưu trữ · Tính đa dạng (văn bản, ảnh, âm thanh, video) · <strong>Tính ẩn danh</strong> (dùng bí danh thay tên thật).' },
        { label: '5 lợi ích lớn & lời khuyên', body: 'Trao đổi nhanh · Học tập &amp; làm việc trực tuyến · Kho tài liệu phong phú · Tiện ích đời sống (đặt vé, mua sắm) · Vui chơi giải trí. <em>Lưu ý: Không dùng Internet liên tục nhiều giờ.</em>' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân biệt 4 đặc điểm CHÍNH với đặc điểm KHÁC (SGK tr. 21)',
          problem: 'Trong các đặc điểm sau: Toàn cầu, Lưu trữ, Tương tác, Đa dạng, Dễ tiếp cận, Không chủ sở hữu — đâu là 4 đặc điểm CHÍNH của Internet?',
          hint: 'Tách riêng nhóm 4 đặc điểm chính in đậm trong hộp Kiến thức cần nhớ SGK.',
          steps: [
            '<strong>Bước 1 (4 đặc điểm CHÍNH):</strong> <strong>Tính toàn cầu, Tính tương tác, Tính dễ tiếp cận, Tính không chủ sở hữu</strong>.',
            '<strong>Bước 2 (Đặc điểm KHÁC):</strong> Tính lưu trữ và Tính đa dạng (cùng với Cập nhật, Ẩn danh) là nhóm đặc điểm khác.'
          ]
        },
        {
          type: 'Dạng 2 · So sánh Internet với truyền hình/báo giấy',
          problem: 'Vì sao nói Internet có "tính tương tác" khác với sách báo, phát thanh, truyền hình truyền thống?',
          hint: 'So sánh chiều truyền thông tin: 1 chiều vs 2 chiều tức thời.',
          steps: [
            '<strong>Bước 1:</strong> Sách báo, đài, TV truyền thống là truyền thông <strong>1 chiều</strong> (người xem chỉ tiếp nhận, không gửi phản hồi tức thì).',
            '<strong>Bước 2:</strong> Trên Internet, người dùng vừa <strong>nhận</strong> vừa <strong>gửi, bình luận, trao đổi 2 chiều tức thời</strong> nên gọi là tính tương tác.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Tưởng Internet thuộc sở hữu của một nước hoặc công ti',
          wrong: 'Nghĩ Internet thuộc sở hữu của Google hoặc nước Mĩ.',
          right: 'Internet có <strong>tính không chủ sở hữu</strong> — là mạng công cộng toàn cầu, không thuộc quyền sở hữu hay điều hành riêng của bất kì ai.'
        },
        {
          title: 'Nhầm chỉ cần mua máy tính là tự có Internet',
          wrong: 'Cho rằng bật máy tính lên là mặc nhiên truy cập được Internet.',
          right: 'Phải kết nối mạng thông qua <strong>nhà cung cấp dịch vụ Internet (ISP)</strong> (như VNPT, Viettel, FPT...) mới truy cập được.'
        }
      ],
      quickCheck: [
        {
          q: 'Để máy tính ở nhà truy cập được Internet, gia đình em cần làm điều nào sau đây?',
          opts: ['Chỉ cần cài phần mềm vẽ Paint', 'Đăng kí kết nối qua một nhà cung cấp dịch vụ Internet (ISP)', 'Mua thêm máy in màu', 'Đặt máy tính gần cửa sổ'],
          ans: 1,
          exp: 'Muốn truy cập Internet phải đăng kí đường truyền qua nhà cung cấp dịch vụ Internet (ISP).'
        },
        {
          q: 'Đặc điểm nào sau đây KHÔNG nằm trong 4 đặc điểm CHÍNH của Internet theo SGK?',
          opts: ['Tính toàn cầu', 'Tính tương tác', 'Tính không chủ sở hữu', 'Tính thuộc quyền sở hữu của một công ti duy nhất'],
          ans: 3,
          exp: 'Internet KHÔNG thuộc quyền sở hữu của cá nhân hay công ti nào (Tính không chủ sở hữu).'
        },
        {
          q: 'Việc nào sau đây KHÔNG thể thực hiện trực tiếp qua Internet?',
          opts: ['Học ngoại ngữ trực tuyến với giáo viên nước ngoài', 'Gửi thư điện tử cho bạn ở thành phố khác', 'Chơi đá bóng ngoài sân cỏ để rèn thể lực', 'Tìm tư liệu cho bài thuyết trình nhóm'],
          ans: 2,
          exp: 'Đá bóng rèn sức khoẻ là hoạt động vận động thể chất ngoài đời thực, không làm thay bằng Internet được.'
        }
      ]
    }
  ];
})();
