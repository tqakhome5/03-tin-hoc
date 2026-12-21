/**
 * assets/data/cd06-data.js — Kho Ôn Nhanh 5 Phút 5 Mảnh (Chủ đề 6: Bài 15–17 · SGK Tin học 6 KNTT)
 * Chuẩn sgk-to-web v4.2: 100% biến CSS cho SVG Light/Dark, 0 mã hex cứng.
 */
(function () {
  'use strict';
  window.TIN6_CHAPTER_LESSONS = window.TIN6_CHAPTER_LESSONS || {};
  window.CHAPTER_LESSONS = window.TIN6_CHAPTER_LESSONS;

  window.TIN6_CHAPTER_LESSONS.cd06 = [
    {
      num: 'Bài 15',
      name: 'Thuật toán',
      pages: 'tr. 63–66',
      core: 'Thuật toán là dãy chỉ dẫn rõ ràng, có trình tự biến Đầu vào (Input) thành Đầu ra (Output), mô tả bằng Liệt kê bước hoặc Sơ đồ khối với 5 kí hiệu quy ước (Oval, Bình hành, Chữ nhật, Hình thoi, Mũi tên).',
      example: 'Thuật toán tính trung bình cộng a, b: Đầu vào (a, b) → Tổng ← a + b → TBC ← Tổng : 2 → Đầu ra (TBC).',
      hook: '<strong>Thuật toán</strong> giống công thức nấu ăn chuẩn xác: đúng <strong>trình tự từng bước</strong> từ <strong>Đầu vào</strong> tới <strong>Đầu ra</strong>, vẽ trực quan bằng <strong>5 hình quy ước Sơ đồ khối</strong>.',
      whenUsed: 'Gặp bài xác định Đầu vào / Đầu ra, ghép thứ tự khối Hình 6.4 (tính trung bình cộng) hoặc nhận diện ý nghĩa 5 kí hiệu sơ đồ khối.',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="5 kí hiệu quy ước trong Sơ đồ khối thuật toán"><rect x="10" y="12" width="340" height="166" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><rect x="24" y="26" width="136" height="32" rx="16" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="2"/><text x="92" y="46" text-anchor="middle" fill="var(--active-beacon)" font-size="11.5" font-weight="800">Oval: Bắt đầu / Kết thúc</text><polygon points="36,72 160,72 148,104 24,104" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="2"/><text x="92" y="92" text-anchor="middle" fill="var(--page-accent)" font-size="11" font-weight="800">Bình hành: Vào / Ra</text><rect x="24" y="118" width="136" height="32" rx="5" fill="var(--surface)" stroke="var(--ok)" stroke-width="2"/><text x="92" y="138" text-anchor="middle" fill="var(--ok)" font-size="11.5" font-weight="800">Chữ nhật: Xử lí</text><polygon points="256,30 326,64 256,98 186,64" fill="var(--page-accent-soft)" stroke="var(--ok)" stroke-width="2"/><text x="256" y="68" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="800">Hình thoi: Điều kiện</text><line x1="196" y1="132" x2="310" y2="132" stroke="var(--page-accent)" stroke-width="2.6"/><polygon points="308,126 320,132 308,138" fill="var(--page-accent)"/><text x="256" y="154" text-anchor="middle" fill="var(--muted)" font-size="11.5" font-weight="700">Mũi tên: Hướng thực hiện tiếp</text></svg>',
      tts: 'Bài 15 Thuật toán. Thuật toán là một dãy các chỉ dẫn rõ ràng, có trình tự để giải quyết nhiệm vụ, nhận dữ liệu đầu vào và trả về kết quả đầu ra. Có hai cách mô tả thuật toán là liệt kê bằng ngôn ngữ tự nhiên và vẽ sơ đồ khối với năm quy ước: hình oval bắt đầu kết thúc, bình hành đầu vào đầu ra, chữ nhật bước xử lí, hình thoi kiểm tra điều kiện và mũi tên chỉ hướng thực hiện.',
      points: [
        { label: 'Khái niệm Thuật toán, Đầu vào & Đầu ra', body: '<strong>Thuật toán</strong> là dãy các chỉ dẫn <strong>rõ ràng, có trình tự</strong> để giải quyết nhiệm vụ (đảo thứ tự bước sẽ cho kết quả sai). <strong>Đầu vào (Input)</strong> = dữ liệu ban đầu; <strong>Đầu ra (Output)</strong> = kết quả nhận được.' },
        { label: '2 cách mô tả thuật toán', body: '① <strong>Liệt kê các bước</strong> bằng ngôn ngữ tự nhiên (như 6 bước gấp Đông-Tây-Nam-Bắc) · ② <strong>Sơ đồ khối</strong> (gồm các hình khối và mũi tên chỉ trình tự).' },
        { label: '5 quy ước hình khối SGK (tr. 65)', body: '<strong>Hình oval:</strong> Bắt đầu / Kết thúc · <strong>Hình bình hành:</strong> Đầu vào / Đầu ra · <strong>Hình chữ nhật:</strong> Bước xử lí · <strong>Hình thoi:</strong> Kiểm tra điều kiện · <strong>Mũi tên (↓):</strong> Chỉ hướng thực hiện tiếp theo.' },
        { label: 'Vai trò thật của Mũi tên', body: 'Mũi tên <strong>không chỉ để nối hình</strong> mà dùng để <strong>chỉ hướng thực hiện tiếp theo</strong> trong thuật toán.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Sắp xếp 6 khối Hình 6.4 tính trung bình cộng a, b (SGK tr. 66)',
          problem: 'Cho 6 khối rời: ❶ Bắt đầu; ❷ Tổng ← a + b; ❸ Giá trị a, b; ❹ TBC ← Tổng : 2; ❺ Kết thúc; ❻ Giá trị TBC. Hãy sắp xếp đúng trình tự!',
          hint: 'Đi theo mạch chuẩn: Bắt đầu (oval) → Đầu vào (bình hành) → Xử lí (chữ nhật) → Đầu ra (bình hành) → Kết thúc (oval).',
          steps: [
            '<strong>Bước 1 (Vào):</strong> <strong>❶ Bắt đầu</strong> → <strong>❸ Giá trị a, giá trị b</strong>.',
            '<strong>Bước 2 (Xử lí theo thứ tự):</strong> <strong>❷ Tổng ← a + b</strong> → <strong>❹ Trung bình cộng ← Tổng : 2</strong> (phải có Tổng trước rồi mới chia 2).',
            '<strong>Bước 3 (Ra &amp; Dừng):</strong> <strong>❻ Giá trị trung bình cộng</strong> → <strong>❺ Kết thúc</strong>. Chuỗi chuẩn: <strong>❶ → ❸ → ❷ → ❹ → ❻ → ❺</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Xác định Đầu vào / Đầu ra của thuật toán (SGK tr. 66)',
          problem: 'Xác định Đầu vào và Đầu ra của: (a) Tìm ƯCLN của hai số tự nhiên a, b; (b) Công thức làm kem sữa chua xoài (Hình 6.5).',
          hint: 'Đầu vào là nguyên liệu/số liệu ban đầu; Đầu ra là thành phẩm/kết quả cuối.',
          steps: [
            '<strong>(a) Tìm ƯCLN:</strong> Đầu vào: hai số tự nhiên a và b · Đầu ra: ước chung lớn nhất của a và b.',
            '<strong>(b) Làm kem sữa chua xoài:</strong> Đầu vào: 250g xoài, 100g sữa chua, 1 thìa mật ong · Đầu ra: 4 que kem sữa chua xoài.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm Hình bình hành với Hình chữ nhật',
          wrong: 'Vẽ bước tính "Tổng ← a + b" vào hình bình hành.',
          right: '<strong>Bình hành</strong> chỉ dành cho <strong>Đầu vào / Đầu ra</strong>; mọi phép tính và hành động <strong>Xử lí</strong> phải đặt trong <strong>Hình chữ nhật</strong>.'
        },
        {
          title: 'Tưởng mũi tên chỉ để nối các hình khối cho đẹp',
          wrong: 'Bỏ qua chiều mũi tên hoặc chọn câu "Mũi tên chỉ dùng để kết nối các khối".',
          right: 'Mũi tên xác định <strong>hướng thực hiện tiếp theo</strong> của thuật toán (SGK Câu hỏi 1 tr. 65).'
        }
      ],
      quickCheck: [
        {
          q: 'Trong sơ đồ khối thuật toán, Hình bình hành biểu diễn nội dung gì?',
          opts: ['Bắt đầu hoặc Kết thúc', 'Đầu vào hoặc Đầu ra', 'Bước xử lí tính toán', 'Bước kiểm tra điều kiện'],
          ans: 1,
          exp: 'Quy ước SGK tr. 65: Hình bình hành dùng để mô tả Đầu vào hoặc Đầu ra.'
        },
        {
          q: 'Thứ tự đúng của 6 khối Hình 6.4 (❶ Bắt đầu, ❷ Tổng ← a+b, ❸ Giá trị a,b, ❹ TBC ← Tổng:2, ❺ Kết thúc, ❻ Giá trị TBC) là gì?',
          opts: ['❶ → ❷ → ❸ → ❹ → ❻ → ❺', '❶ → ❸ → ❷ → ❹ → ❻ → ❺', '❶ → ❸ → ❹ → ❷ → ❻ → ❺', '❸ → ❶ → ❷ → ❹ → ❺ → ❻'],
          ans: 1,
          exp: 'Phải nhập a, b (❸) trước → tính Tổng (❷) → chia 2 (❹) → xuất kết quả (❻) → Kết thúc (❺).'
        },
        {
          q: 'Nhận xét nào sau đây SAI khi nói về vai trò của mũi tên trong sơ đồ khối?',
          opts: ['Hướng mũi tên cho biết hướng đi trong sơ đồ khối', 'Mũi tên chỉ hướng thực hiện tiếp theo', 'Mũi tên chỉ dùng để nối các hình khối cho đẹp, không chỉ hướng đi', 'Mũi tên giúp biết thứ tự thực hiện các bước'],
          ans: 2,
          exp: 'Mũi tên đóng vai trò chỉ hướng thực hiện tiếp theo chứ không chỉ để kết nối đơn thuần.'
        }
      ]
    },
    {
      num: 'Bài 16',
      name: 'Các cấu trúc điều khiển',
      pages: 'tr. 67–70',
      core: 'Mọi thuật toán đều mô tả được bằng đúng 3 cấu trúc điều khiển: Tuần tự (lần lượt từ trên xuống), Rẽ nhánh (dạng thiếu & dạng đủ có hình thoi điều kiện) và Lặp (luôn có mũi tên vòng ngược lên kiểm tra điều kiện dừng).',
      example: 'Nếu trời mưa thì mang áo mưa (Rẽ nhánh thiếu); Chưa làm hết bài tập thì làm tiếp tới khi hết (Cấu trúc Lặp).',
      hook: '<strong>Chỉ cần 3 viên gạch Lego là xây được MỌI thuật toán:</strong> <strong>Tuần tự</strong> (đi thẳng) · <strong>Rẽ nhánh</strong> (ngã ba hình thoi) · <strong>Lặp</strong> (mũi tên quay ngược lên trên + điều kiện dừng).',
      whenUsed: 'Gặp bài nhận diện 3 cấu trúc điều khiển từ câu nói đời sống, phân biệt Hình 6.11a/6.11b và Hình 6.12a/6.12b, hoặc điền sơ đồ chú mèo Hình 6.10.',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="3 cấu trúc điều khiển: Tuần tự, Rẽ nhánh và Lặp"><rect x="10" y="12" width="340" height="166" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><text x="64" y="34" text-anchor="middle" fill="var(--page-accent)" font-size="11.5" font-weight="800">1. Tuần tự</text><rect x="34" y="46" width="60" height="24" rx="5" fill="var(--surface)" stroke="var(--page-accent)"/><text x="64" y="62" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Lệnh 1</text><line x1="64" y1="70" x2="64" y2="86" stroke="var(--page-accent)" stroke-width="2"/><rect x="34" y="86" width="60" height="24" rx="5" fill="var(--surface)" stroke="var(--page-accent)"/><text x="64" y="102" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Lệnh 2</text><line x1="64" y1="110" x2="64" y2="126" stroke="var(--page-accent)" stroke-width="2"/><rect x="34" y="126" width="60" height="24" rx="5" fill="var(--surface)" stroke="var(--page-accent)"/><text x="64" y="142" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Lệnh 3</text><text x="176" y="34" text-anchor="middle" fill="var(--active-beacon)" font-size="11.5" font-weight="800">2. Rẽ nhánh</text><polygon points="176,46 212,68 176,90 140,68" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="1.8"/><text x="176" y="72" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="800">ĐK?</text><path d="M140 68 L130 68 L130 106" fill="none" stroke="var(--ok)" stroke-width="1.8"/><path d="M212 68 L222 68 L222 106" fill="none" stroke="var(--active-beacon)" stroke-width="1.8"/><rect x="112" y="106" width="44" height="24" rx="4" fill="var(--surface)" stroke="var(--ok)"/><text x="134" y="122" text-anchor="middle" fill="var(--ok)" font-size="10" font-weight="800">Đúng</text><rect x="196" y="106" width="44" height="24" rx="4" fill="var(--surface)" stroke="var(--active-beacon)"/><text x="218" y="122" text-anchor="middle" fill="var(--active-beacon)" font-size="10" font-weight="800">Sai</text><text x="296" y="34" text-anchor="middle" fill="var(--ok)" font-size="11.5" font-weight="800">3. Lặp</text><polygon points="296,46 332,68 296,90 260,68" fill="var(--page-accent-soft)" stroke="var(--ok)" stroke-width="1.8"/><text x="296" y="72" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="800">Còn?</text><line x1="296" y1="90" x2="296" y2="110" stroke="var(--ok)" stroke-width="1.8"/><rect x="268" y="110" width="56" height="24" rx="4" fill="var(--surface)" stroke="var(--ok)"/><text x="296" y="126" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="700">Lệnh lặp</text><path d="M296 134 L296 148 L250 148 L250 40 L296 40 L296 46" fill="none" stroke="var(--ok)" stroke-width="1.8"/><text x="180" y="170" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">Mũi tên quay ngược lên trên hình thoi = Dấu hiệu vàng của Vòng lặp!</text></svg>',
      tts: 'Bài 16 Các cấu trúc điều khiển. Ba cấu trúc tuần tự, rẽ nhánh và lặp là đủ để mô tả mọi thuật toán. Tuần tự làm lần lượt từng lệnh. Rẽ nhánh có dạng thiếu là nếu đúng thì làm lệnh, và dạng đủ là nếu đúng làm lệnh 1 còn sai làm lệnh 2. Cấu trúc lặp luôn có bước kiểm tra điều kiện kết thúc và mũi tên vòng ngược lên trước hình thoi.',
      points: [
        { label: 'Cấu trúc Tuần tự (Hình 6.6)', body: 'Thực hiện <strong>lần lượt từng lệnh</strong> theo đúng trình tự từ Bắt đầu đến Kết thúc (không rẽ nhánh, không quay lại).' },
        { label: 'Cấu trúc Rẽ nhánh (Dạng thiếu & Dạng đủ)', body: 'Dùng <strong>hình thoi</strong> kiểm tra điều kiện: <strong>Dạng thiếu</strong> (Hình 6.7): Nếu Đúng → làm Lệnh; Sai → bỏ qua. <strong>Dạng đủ</strong> (Hình 6.8): Nếu Đúng → làm Lệnh 1; Sai → làm Lệnh 2.' },
        { label: 'Cấu trúc Lặp (Hình 6.9)', body: 'Mô tả bước thực hiện lặp lại nhiều lần. <strong>Bắt buộc có bước kiểm tra điều kiện dừng</strong> và đường mũi tên <strong>vòng ngược lên trên</strong> quay lại hình thoi điều kiện.' },
        { label: 'Định lí cốt lõi của Tin học', body: '<strong>Ba cấu trúc tuần tự, rẽ nhánh và lặp là đủ để mô tả mọi thuật toán</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Điền 5 chỗ trống sơ đồ chú mèo Hình 6.10 (SGK tr. 69)',
          problem: 'Khoa muốn chú mèo đi 10 bước liên tục cho tới khi chạm biên thì dừng lại. Điền 5 mục vào Hình 6.10: (1) Di chuyển 10 bước · (2) Chưa chạm biên? · (3) Đúng · (4) Sai · (5) Dừng lại.',
          hint: 'Khi điều kiện "Chưa chạm biên?" Đúng → mèo đi tiếp rồi vòng lại kiểm tra; khi Sai (đã chạm biên) → Dừng lại.',
          steps: [
            '<strong>Hình thoi điều kiện:</strong> <strong>Chưa chạm biên?</strong> (điều kiện dừng là: <em>chú mèo chạm biên</em>).',
            '<strong>Nhánh lặp (đi xuống rồi vòng lên):</strong> Nhãn <strong>Đúng</strong> → khối xử lí <strong>Di chuyển 10 bước</strong>.',
            '<strong>Nhánh thoát (sang phải):</strong> Nhãn <strong>Sai</strong> → khối xử lí <strong>Dừng lại</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Soi lỗi nhận xét của An ở Hình 6.12a & 6.12b (Vận dụng 1 SGK tr. 70)',
          problem: 'An nói Hình 6.12b lặp lại cả "Đọc lại sách" lẫn "Làm bài tập". Nhận xét của An đúng hay sai? Sửa lại cho chuẩn!',
          hint: 'Nhìn xem mũi tên vòng ngược ở Hình 6.12b bắt đầu từ sau khối nào!',
          steps: [
            '<strong>Bước 1 (Đánh giá):</strong> Nhận xét về Hình 6.12a đúng, nhưng nhận xét về Hình 6.12b là <strong>SAI</strong>.',
            '<strong>Bước 2 (Sửa chuẩn):</strong> Ở Hình 6.12b, mũi tên vòng ngược chỉ ôm riêng khối <strong>"Đọc lại sách"</strong>. Chỉ khi đã hiểu bài (nhánh Sai thoát vòng lặp) thì mới thực hiện <strong>"Làm bài tập" 1 lần</strong>.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm Hình 6.11a (Lặp) với Hình 6.11b (Rẽ nhánh thiếu)',
          wrong: 'Thấy cả hai sơ đồ đều chỉ có 1 hình thoi và 1 hình chữ nhật nên tưởng giống nhau.',
          right: 'Soi chiều mũi tên sau hình chữ nhật: <strong>vòng ngược lên trên hình thoi = Lặp (6.11a)</strong>; <strong>đi thẳng xuống dưới = Rẽ nhánh thiếu (6.11b)</strong>.'
        },
        {
          title: 'Quên điều kiện kết thúc trong cấu trúc Lặp',
          wrong: 'Vẽ vòng lặp không có hình thoi kiểm tra điều kiện dừng.',
          right: 'Trong cấu trúc lặp, <strong>bao giờ cũng phải có bước kiểm tra điều kiện kết thúc</strong> để máy không chạy vô tận.'
        }
      ],
      quickCheck: [
        {
          q: 'Câu nói "Nếu sáng mai trời mưa, em sẽ mang theo áo mưa" thể hiện cấu trúc điều khiển nào?',
          opts: ['Cấu trúc tuần tự', 'Cấu trúc rẽ nhánh dạng thiếu', 'Cấu trúc rẽ nhánh dạng đủ', 'Cấu trúc lặp'],
          ans: 1,
          exp: 'Chỉ nêu hành động khi điều kiện đúng ("mang áo mưa"), không nêu nhánh sai → Rẽ nhánh dạng thiếu.'
        },
        {
          q: 'Câu nói nào sau đây mô tả CẤU TRÚC LẶP (Luyện tập 2 SGK tr. 70)?',
          opts: ['Nếu trời mưa thì em mang áo mưa', 'Nếu vẫn chưa làm hết bài tập, em phải làm bài tập cho đến khi nào hết', 'Nếu được nghỉ 3 ngày thì đi du lịch, còn không sẽ ở nhà', 'Bước 1 mở sách, Bước 2 đọc bài'],
          ans: 1,
          exp: 'Hành động làm bài tập lặp đi lặp lại cho tới khi thoả điều kiện dừng "làm hết bài tập".'
        },
        {
          q: 'Trong sơ đồ khối, dấu hiệu chắc chắn nhất phân biệt Cấu trúc lặp với Rẽ nhánh dạng thiếu là gì?',
          opts: ['Có hình oval Bắt đầu', 'Có đường mũi tên đi vòng ngược trở lại trước hình thoi kiểm tra điều kiện', 'Có nhiều hình bình hành hơn', 'Hình thoi to hơn'],
          ans: 1,
          exp: 'Đường mũi tên vòng ngược lên trước hình thoi kiểm tra điều kiện tạo nên vòng lặp.'
        }
      ]
    },
    {
      num: 'Bài 17',
      name: 'Chương trình máy tính',
      pages: 'tr. 71–74',
      core: 'Máy tính không hiểu ngôn ngữ tự nhiên hay sơ đồ khối nên cần Ngôn ngữ lập trình (Scratch, Python, C, Java) để viết Chương trình máy tính — tức bản mô tả thuật toán cho máy "hiểu" và tự động thực hiện đúng trình tự.',
      example: 'Chuyển sơ đồ khối tính lãi/lỗ bán thiệp (a ≥ b) sang khối lệnh Scratch: khi nhấn lá cờ xanh → hỏi nhập a, b → nếu (a > b hoặc a = b) thì nói tiền lãi, còn không thì nói tiền lỗ.',
      hook: '<strong>Chương trình máy tính = Thuật toán được "dịch" sang Ngôn ngữ lập trình</strong> (như khối lệnh Scratch) để máy tính đọc hiểu và tự chạy từng bước.',
      whenUsed: 'Gặp câu hỏi đối chiếu từng phần Sơ đồ khối sang khối lệnh Scratch (Hình 6.13, 6.14, 6.15, 6.16) hoặc đọc chương trình Scratch dự đoán đầu ra.',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="Cầu nối chuyển đổi từ Thuật toán Sơ đồ khối sang Chương trình Scratch"><rect x="10" y="12" width="340" height="166" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><rect x="22" y="34" width="128" height="114" rx="10" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="1.8"/><text x="86" y="54" text-anchor="middle" fill="var(--page-accent)" font-size="11.5" font-weight="800">Sơ đồ khối</text><rect x="46" y="64" width="80" height="20" rx="10" fill="var(--page-accent-soft)" stroke="var(--active-beacon)"/><text x="86" y="78" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="700">Bắt đầu</text><polygon points="48,92 132,92 124,112 40,112" fill="var(--surface-soft)" stroke="var(--page-accent)"/><text x="86" y="106" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="700">Nhập a, b</text><rect x="42" y="120" width="88" height="20" rx="4" fill="var(--surface-soft)" stroke="var(--ok)"/><text x="86" y="134" text-anchor="middle" fill="var(--ok)" font-size="10" font-weight="800">Tổng ← a + b</text><path d="M156 91 L194 91" stroke="var(--active-beacon)" stroke-width="2.8"/><polygon points="192,85 202,91 192,97" fill="var(--active-beacon)"/><text x="178" y="80" text-anchor="middle" fill="var(--active-beacon)" font-size="10.5" font-weight="800">Dịch</text><rect x="204" y="34" width="134" height="114" rx="10" fill="var(--surface)" stroke="var(--ok)" stroke-width="2"/><text x="271" y="54" text-anchor="middle" fill="var(--ok)" font-size="11.5" font-weight="800">Khối lệnh Scratch</text><rect x="214" y="64" width="114" height="20" rx="6" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/><text x="271" y="78" text-anchor="middle" fill="var(--ink)" font-size="9.5" font-weight="700">khi nhấn lá cờ xanh</text><rect x="214" y="90" width="114" height="20" rx="6" fill="var(--surface-soft)" stroke="var(--page-accent)"/><text x="271" y="104" text-anchor="middle" fill="var(--ink)" font-size="9.5" font-weight="700">hỏi &amp; đặt a, b</text><rect x="214" y="116" width="114" height="22" rx="6" fill="var(--page-accent-soft)" stroke="var(--ok)"/><text x="271" y="131" text-anchor="middle" fill="var(--ok)" font-size="9.5" font-weight="800">đặt tong = a + b</text><text x="180" y="168" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">Ngôn ngữ lập trình: Scratch · Python · C · Java</text></svg>',
      tts: 'Bài 17 Chương trình máy tính. Máy tính không hiểu trực tiếp ngôn ngữ tự nhiên hay sơ đồ khối, nên ta dùng ngôn ngữ lập trình như Scratch, Python, C, Java để viết chương trình máy tính. Chương trình là tập hợp các lệnh mô tả thuật toán để máy tính hiểu và thực hiện đúng theo trình tự, nhận đầu vào, xử lí và trả đầu ra.',
      points: [
        { label: 'Ngôn ngữ lập trình & Chương trình máy tính', body: '<strong>Ngôn ngữ lập trình</strong> (Scratch, Python, C, Java...) dùng để tạo ra <strong>Chương trình</strong> — là bản mô tả thuật toán để máy tính "hiểu" và tự động thực hiện.' },
        { label: 'Quy tắc chạy của máy tính', body: 'Máy tính thực hiện các lệnh <strong>theo đúng trình tự trong chương trình</strong> (KHÔNG thực hiện theo trình tự tuỳ ý): nhận Đầu vào → Xử lí → trả Đầu ra.' },
        { label: 'Đối chiếu 3 bước Scratch Hình 6.13 (Tính tổng a+b)', body: '<strong>Nhập đầu vào:</strong> lệnh ③–⑥ (hỏi &amp; đặt a, b = trả lời) · <strong>Xử lí:</strong> lệnh ⑦ (đặt tong = a + b) · <strong>Thông báo đầu ra:</strong> lệnh ⑧ (nói nối "Tổng a và b là:" với tong).' },
        { label: 'Đọc chương trình rẽ nhánh & lặp (Hình 6.14–6.16)', body: '<strong>Hình 6.14 (Bán thiệp):</strong> rẽ nhánh đủ <em>nếu (a &gt; b hoặc a = b) thì lãi a−b, còn không thì lỗ b−a</em>. <strong>Hình 6.15 (ĐTB 3 môn):</strong> DTB &gt; 8.0 thưởng sao. <strong>Hình 6.16:</strong> tuần tự + vòng lặp <em>lặp lại 10 lần</em>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Đọc chương trình Scratch Hình 6.15 (Luyện tập 2 SGK tr. 74)',
          problem: 'Chương trình Scratch Hình 6.15 nhập 3 số a (Toán), b (Văn), c (Tiếng Anh), tính DTB = (a+b+c)/3; nếu DTB > 8.0 thì nói "Bạn được thưởng ngôi sao", còn không thì "Bạn cố gắng lên nhé". Nếu Khải nhập 9, 8.5, 9.5 thì máy nói gì?',
          hint: 'Tính DTB trước rồi so sánh với 8.0 để chọn nhánh Đúng hay Sai.',
          steps: [
            '<strong>Bước 1 (Đầu vào &amp; Đầu ra):</strong> Đầu vào là 3 điểm Toán, Văn, Tiếng Anh (a, b, c); Đầu ra là lời khen thưởng ngôi sao hoặc động viên.',
            '<strong>Bước 2 (Tính xử lí):</strong> DTB = (9 + 8,5 + 9,5) : 3 = 27 : 3 = <strong>9,0</strong>.',
            '<strong>Bước 3 (Rẽ nhánh):</strong> Vì 9,0 &gt; 8,0 là <strong>Đúng</strong> → máy hiển thị: <strong>"Bạn được thưởng ngôi sao"</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Nhận diện cấu trúc trong Hình 6.16 (Luyện tập 3 SGK tr. 74)',
          problem: 'Chương trình Hình 6.16 gồm: khi nhấn lá cờ xanh → nói "Xin chào!" 2 giây → lặp lại 10 lần (di chuyển 10 bước, chơi trống, chỉnh kiểu quay, nếu chạm biên bật lại). Có những cấu trúc nào?',
          hint: 'Kiểm tra từng khối: chạy lần lượt, khối "lặp lại 10 lần", và khối "nếu chạm biên, bật lại".',
          steps: [
            '<strong>1. Tuần tự:</strong> Nói "Xin chào!" rồi tới khối lặp (và 4 lệnh xếp nối tiếp bên trong vòng lặp).',
            '<strong>2. Lặp:</strong> Khối <strong>lặp lại (10) lần</strong> lặp 4 lệnh di chuyển và gõ trống 10 lần.',
            '<strong>3. Rẽ nhánh dạng thiếu:</strong> Lệnh <strong>nếu chạm biên, bật lại</strong>.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Tưởng máy tính hiểu trực tiếp Sơ đồ khối hoặc Tiếng Việt',
          wrong: 'Cho rằng vẽ sơ đồ khối xong là máy tính tự đọc và chạy được ngay.',
          right: 'Máy tính <strong>không hiểu</strong> ngôn ngữ tự nhiên hay sơ đồ khối — bắt buộc phải dịch sang <strong>Chương trình viết bằng ngôn ngữ lập trình</strong> (Scratch, Python...).'
        },
        {
          title: 'Chọn sai câu "Máy tính thực hiện lệnh theo trình tự tuỳ ý"',
          wrong: 'Nghĩ máy tính thông minh nên tự đảo thứ tự câu lệnh trong chương trình.',
          right: 'SGK Bài 17 Luyện tập 1: câu "Máy tính thực hiện các lệnh theo trình tự tuỳ ý" là <strong>SAI</strong> — máy luôn chạy chính xác theo trình tự ta lập trình.'
        }
      ],
      quickCheck: [
        {
          q: 'Câu nào sau đây SAI khi nói về chương trình máy tính (SGK Bài 17 Luyện tập 1)?',
          opts: ['Chương trình là dãy các lệnh mà máy tính hiểu và thực hiện được', 'Chương trình được viết bằng ngôn ngữ lập trình', 'Máy tính có thể thực hiện các lệnh trong chương trình theo trình tự tuỳ ý', 'Chương trình là cách mô tả thuật toán cho máy tính'],
          ans: 2,
          exp: 'Máy tính luôn thực hiện các lệnh theo đúng trình tự đã quy định trong chương trình, không chạy tuỳ ý.'
        },
        {
          q: 'Trong chương trình Scratch tính lãi/lỗ bán thiệp (Hình 6.14), nếu tiền bán a = 150 và tiền vật liệu b = 200 thì máy tính ra kết quả nào?',
          opts: ['Số tiền lãi là: 50', 'Số tiền bị lỗ là: 50', 'Số tiền lãi là: 350', 'Không tính được'],
          ans: 1,
          exp: 'Vì a = 150 < b = 200 nên điều kiện a ≥ b là Sai → đi nhánh "còn không thì" tính b − a = 200 − 150 = 50 (tiền bị lỗ).'
        },
        {
          q: 'Nhóm nào sau đây ĐỀU là tên các ngôn ngữ lập trình?',
          opts: ['Scratch, Python, C, Java', 'Chrome, Edge, Firefox, Safari', 'Word, MindMaple, Google, Gmail', 'Switch, Router, Wi-Fi, Bit'],
          ans: 0,
          exp: 'SGK tr. 72 nêu rõ các ngôn ngữ lập trình: Scratch, Python, C, Java...'
        }
      ]
    }
  ];
})();
