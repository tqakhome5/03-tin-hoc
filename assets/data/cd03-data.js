/**
 * assets/data/cd03-data.js — Kho Ôn Nhanh 5 Phút 5 Mảnh (Chủ đề 3: Bài 6–8 · SGK Tin học 6 KNTT)
 * Chuẩn sgk-to-web v4.2: 100% biến CSS cho SVG Light/Dark, 0 mã hex cứng.
 */
(function () {
  'use strict';
  window.TIN6_CHAPTER_LESSONS = window.TIN6_CHAPTER_LESSONS || {};
  window.CHAPTER_LESSONS = window.TIN6_CHAPTER_LESSONS;

  window.TIN6_CHAPTER_LESSONS.cd03 = [
    {
      num: 'Bài 6',
      name: 'Mạng thông tin toàn cầu',
      pages: 'tr. 23–27',
      core: 'Thông tin trên web tổ chức thành trang siêu văn bản (văn bản, ảnh, âm thanh, video + liên kết); nhiều trang web tạo thành Website có Trang chủ; toàn bộ Website nối thành WWW xem bằng Trình duyệt.',
      example: 'vi.wikipedia.org là địa chỉ trang chủ website Wikipedia; vi.wikipedia.org/wiki/Internet là một trang web con bên trong.',
      hook: 'Cứ hình dung từ nhỏ đến lớn: <strong>Siêu văn bản</strong> → <strong>Trang web</strong> → <strong>Website</strong> (có Trang chủ) → <strong>WWW</strong>, và phải mở bằng phần mềm <strong>Trình duyệt</strong>.',
      whenUsed: 'Gặp câu hỏi phân biệt Trang web / Website / Trang chủ / WWW / Trình duyệt, hoặc thao tác duyệt web và lưu dấu trang (Bookmark).',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="Sơ đồ phân cấp Siêu văn bản, Trang web, Website và WWW"><rect x="10" y="12" width="340" height="166" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><rect x="22" y="24" width="316" height="142" rx="12" fill="var(--surface)" stroke="var(--page-accent)" stroke-dasharray="5 3" stroke-width="1.5"/><text x="34" y="42" fill="var(--page-accent)" font-size="11.5" font-weight="800">WWW (Mạng thông tin toàn cầu)</text><rect x="34" y="50" width="292" height="104" rx="10" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.6"/><text x="46" y="68" fill="var(--ink)" font-size="11.5" font-weight="800">Website (vd: vi.wikipedia.org)</text><rect x="128" y="76" width="104" height="32" rx="8" fill="var(--surface)" stroke="var(--active-beacon)" stroke-width="2"/><text x="180" y="96" text-anchor="middle" fill="var(--active-beacon)" font-size="11.5" font-weight="800">🏠 Trang chủ</text><line x1="150" y1="108" x2="96" y2="122" stroke="var(--ok)" stroke-width="1.8"/><line x1="210" y1="108" x2="264" y2="122" stroke="var(--ok)" stroke-width="1.8"/><rect x="46" y="120" width="110" height="26" rx="7" fill="var(--surface)" stroke="var(--ok)"/><text x="101" y="137" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Trang web con 1</text><rect x="204" y="120" width="110" height="26" rx="7" fill="var(--surface)" stroke="var(--ok)"/><text x="259" y="137" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Trang web con 2</text></svg>',
      tts: 'Bài 6 Mạng thông tin toàn cầu. Trang siêu văn bản tích hợp chữ, ảnh, âm thanh, video và siêu liên kết. Mỗi trang web có địa chỉ riêng. Tập hợp các trang web liên quan là website, trang mở đầu tiên là trang chủ. Hệ thống website tạo thành World Wide Web, truy cập bằng trình duyệt như Chrome, Edge, Firefox, Safari, Cốc Cốc.',
      points: [
        { label: 'Siêu văn bản & Trang web', body: '<strong>Trang siêu văn bản (Hypertext)</strong> tích hợp nhiều dạng dữ liệu (chữ, ảnh, âm thanh, video) và chứa <strong>liên kết</strong>. Khi gán cho địa chỉ trên Internet thì thành <strong>Trang web</strong>.' },
        { label: 'Website, Trang chủ & WWW', body: '<strong>Website</strong> là tập hợp các trang web liên quan truy cập qua 1 địa chỉ. <strong>Trang chủ (Homepage)</strong> là trang mở ra đầu tiên; địa chỉ trang chủ là địa chỉ website. Hệ thống các website tạo thành <strong>WWW</strong>.' },
        { label: 'Trình duyệt (Web Browser)', body: 'Là phần mềm giúp truy cập trang web: <strong>Google Chrome, Microsoft Edge, Mozilla Firefox, Safari, Cốc Cốc</strong>. Một máy có thể cài nhiều trình duyệt.' },
        { label: 'Thao tác duyệt web & Bookmark', body: 'Di chuột vào liên kết con trỏ thành <strong>hình bàn tay</strong>; nháy liên kết để <strong>duyệt web</strong>. Nháy biểu tượng <strong>ngôi sao</strong> ở thanh địa chỉ để lưu vào Thanh đánh dấu (Bookmarks bar).' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân biệt địa chỉ Website với Trang web con',
          problem: 'Cho 2 địa chỉ: (1) https://vi.wikipedia.org và (2) https://vi.wikipedia.org/wiki/Internet. Chỉ rõ đâu là địa chỉ trang chủ (website), đâu là trang web con.',
          hint: 'Địa chỉ ngắn nhất tới tên miền là trang chủ; phần thêm đường dẫn /wiki/... dẫn vào một bài cụ thể.',
          steps: [
            '<strong>Bước 1:</strong> https://vi.wikipedia.org là <strong>địa chỉ trang chủ</strong> (cũng là địa chỉ của website Wikipedia tiếng Việt).',
            '<strong>Bước 2:</strong> https://vi.wikipedia.org/wiki/Internet là <strong>địa chỉ một trang web cụ thể</strong> (bài viết về Internet) nằm trong website đó.'
          ]
        },
        {
          type: 'Dạng 2 · So sánh cách tổ chức sách giấy với WWW (SGK tr. 27)',
          problem: 'Cách tổ chức thông tin trong cuốn sách giấy khác gì so với trên mạng thông tin toàn cầu (WWW)?',
          hint: 'So sánh về dạng dữ liệu và cách chuyển trang.',
          steps: [
            '<strong>Về dạng dữ liệu:</strong> Sách giấy chỉ có chữ và ảnh tĩnh; trang siêu văn bản trên WWW tích hợp thêm <strong>âm thanh, video, hoạt hình</strong>.',
            '<strong>Về cách đọc:</strong> Sách giấy đọc tuần tự từng trang; trên WWW ta nhảy linh hoạt sang bất kỳ trang nào qua <strong>siêu liên kết</strong> (duyệt web).'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm Trình duyệt với Website / Máy tìm kiếm',
          wrong: 'Gọi Google.com hay Wikipedia là trình duyệt web.',
          right: '<strong>Chrome, Edge, Firefox, Safari, Cốc Cốc</strong> mới là <strong>Trình duyệt</strong> (phần mềm cài trên máy). Google.com là máy tìm kiếm (website).'
        },
        {
          title: 'Nhầm Trang web (1 trang) với Website (cả tập hợp)',
          wrong: 'Nghĩ 1 trang web và 1 website hoàn toàn giống nhau.',
          right: 'Một <strong>website</strong> gồm rất nhiều <strong>trang web</strong> liên kết với nhau, mở đầu bằng Trang chủ.'
        }
      ],
      quickCheck: [
        {
          q: 'Trang siêu văn bản (Hypertext) được định nghĩa chính xác là gì?',
          opts: ['Trang văn bản chỉ có chữ không có hình', 'Trang văn bản đặc biệt tích hợp nhiều dạng dữ liệu và chứa các siêu liên kết', 'Một phần mềm cài trên máy tính để xem web', 'Tập hợp tất cả máy tính toàn cầu'],
          ans: 1,
          exp: 'Siêu văn bản tích hợp văn bản, hình ảnh, âm thanh, video và các liên kết trỏ tới vị trí/trang khác.'
        },
        {
          q: 'Khi di chuyển con trỏ chuột vào một siêu liên kết trên trang web, biểu tượng con trỏ thường đổi thành gì?',
          opts: ['Hình đồng hồ cát', 'Hình dấu cộng', 'Hình bàn tay chỉ ngón trỏ', 'Hình chữ I nhấp nháy'],
          ans: 2,
          exp: 'Con trỏ chuột đổi thành hình bàn tay báo hiệu vị trí đó có thể nháy để chuyển sang liên kết.'
        },
        {
          q: 'Nhóm nào sau đây ĐỀU là tên các trình duyệt web phổ biến?',
          opts: ['Google Chrome, Microsoft Edge, Mozilla Firefox, Safari', 'Google, Bing, Yahoo, Wikipedia', 'Gmail, Yahoo Mail, Facebook, Word', 'Switch, Router, Wi-Fi, Chrome'],
          ans: 0,
          exp: 'Chrome, Edge, Firefox, Safari (và Cốc Cốc) là các phần mềm trình duyệt web.'
        }
      ]
    },
    {
      num: 'Bài 7',
      name: 'Tìm kiếm thông tin trên Internet',
      pages: 'tr. 28–31',
      core: 'Máy tìm kiếm (Google, Bing, Cốc Cốc, Yahoo) là website đặc biệt trả về danh sách liên kết dựa theo Từ khoá; đặt từ khoá trong dấu ngoặc kép ("...") giúp thu hẹp kết quả chính xác hơn.',
      example: 'Tìm vai trò của tầng ozon ra 52 900 kết quả; đặt "vai trò của tầng ozon" trong ngoặc kép thu gọn còn 1 510 kết quả đúng cụm từ.',
      hook: '<strong>Từ khoá càng gọn đúng trọng tâm → Kết quả càng trúng đích</strong>; bọc trong <strong>dấu ngoặc kép "..."</strong> để ép máy tìm đúng nguyên cụm từ.',
      whenUsed: 'Gặp câu hỏi phân biệt kết quả máy tìm kiếm là gì, cách chọn từ khoá tối ưu với "...", dấu +, dấu -, hoặc cách sao chép chữ và lưu ảnh về máy.',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="So sánh tìm kiếm không ngoặc kép và có ngoặc kép thu hẹp kết quả"><rect x="10" y="12" width="340" height="166" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><rect x="24" y="28" width="148" height="106" rx="11" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5"/><text x="98" y="50" text-anchor="middle" fill="var(--muted)" font-size="11.5" font-weight="800">Không ngoặc kép</text><rect x="34" y="60" width="128" height="26" rx="6" fill="var(--surface-soft)"/><text x="98" y="77" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">vai trò tầng ozon</text><text x="98" y="108" text-anchor="middle" fill="var(--active-beacon)" font-size="14" font-weight="800">52 900 kết quả</text><text x="98" y="124" text-anchor="middle" fill="var(--muted)" font-size="10.5">Rất rộng, loãng</text><path d="M174 82 L188 82" stroke="var(--ok)" stroke-width="2.4"/><polygon points="186,77 194,82 186,87" fill="var(--ok)"/><rect x="196" y="28" width="142" height="106" rx="11" fill="var(--page-accent-soft)" stroke="var(--ok)" stroke-width="2"/><text x="267" y="50" text-anchor="middle" fill="var(--ok)" font-size="11.5" font-weight="800">Có ngoặc kép "..."</text><rect x="206" y="60" width="122" height="26" rx="6" fill="var(--surface)"/><text x="267" y="77" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="800">"vai trò tầng ozon"</text><text x="267" y="108" text-anchor="middle" fill="var(--ok)" font-size="14" font-weight="800">1 510 kết quả</text><text x="267" y="124" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Gọn, đúng cụm từ!</text><text x="180" y="160" text-anchor="middle" fill="var(--muted)" font-size="11.5" font-weight="700">Kết quả tìm kiếm = Danh sách liên kết (Chữ · Ảnh · Video)</text></svg>',
      tts: 'Bài 7 Tìm kiếm thông tin trên Internet. Máy tìm kiếm là website đặc biệt như Google, Bing, Yahoo, Cốc Cốc giúp tìm thông tin theo từ khoá. Kết quả trả về là danh sách các liên kết dạng văn bản, hình ảnh hoặc video. Đặt từ khoá trong dấu ngoặc kép hoặc dùng dấu cộng trừ để thu hẹp phạm vi tìm kiếm.',
      points: [
        { label: 'Máy tìm kiếm (Search Engine)', body: 'Là <strong>website đặc biệt</strong> giúp tìm thông tin qua từ khoá: <strong>www.google.com, www.bing.com, www.yahoo.com, www.coccoc.com</strong>.' },
        { label: 'Kết quả tìm kiếm là gì?', body: 'Là <strong>danh sách các liên kết</strong> trỏ đến trang web chứa từ khoá (có thể lọc theo <strong>Tất cả, Hình ảnh, Tin tức, Video</strong>). Các kết quả liên quan nhất thường đứng đầu danh sách.' },
        { label: 'Kĩ thuật đặt Từ khoá thông minh', body: 'Từ khoá là từ/cụm từ đặc trưng. Đặt trong <strong>dấu ngoặc kép ("...")</strong> để tìm chính xác cụm từ và thu hẹp kết quả; dùng dấu <strong>+</strong> hoặc <strong>−</strong> để thêm/bớt từ khoá.' },
        { label: 'Khai thác & lưu tư liệu về máy', body: 'Sao chép văn bản: chọn chữ → <strong>Ctrl + C</strong> → mở Word nhấn <strong>Ctrl + V</strong>. Lưu ảnh: nháy <strong>nút phải chuột</strong> vào ảnh → chọn <strong>Lưu hình ảnh thành...</strong>' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Chọn từ khoá thu hẹp phạm vi (Luyện tập 2 SGK tr. 31)',
          problem: 'Để tìm thông tin về lớp vỏ Trái Đất với phạm vi hẹp và chính xác nhất, giữa: (A) Trái Đất, (B) Lớp vỏ Trái Đất, (C) "lớp vỏ Trái Đất", em chọn phương án nào?',
          hint: 'Tìm kiếm cả cụm từ cố định thì dùng cặp dấu gì?',
          steps: [
            '<strong>Bước 1:</strong> Phương án A quá rộng (ra mọi thứ về Trái Đất); phương án B tìm cả các trang chứa rời rạc từng chữ.',
            '<strong>Bước 2:</strong> Chọn <strong>C. "lớp vỏ Trái Đất"</strong> vì dấu ngoặc kép buộc máy tìm kiếm chỉ trả về các trang chứa nguyên vẹn cụm từ này.'
          ]
        },
        {
          type: 'Dạng 2 · Lưu văn bản & hình ảnh cho bài trình bày du lịch Hạ Long',
          problem: 'Nêu nhanh quy trình 4 bước để tìm và lưu 1 bức ảnh Vịnh Hạ Long cùng đoạn giới thiệu vào tệp Word.',
          hint: 'Nhớ tách 2 thao tác: Ctrl+C / Ctrl+V cho chữ và chuột phải → Lưu hình ảnh thành... cho ảnh.',
          steps: [
            '<strong>Bước 1:</strong> Mở trình duyệt, truy cập www.google.com, gõ từ khoá "Vịnh Hạ Long" rồi nhấn Enter.',
            '<strong>Bước 2:</strong> Mở liên kết tin cậy, bôi đen đoạn văn bản, nhấn <strong>Ctrl + C</strong> rồi dán (<strong>Ctrl + V</strong>) vào tệp Word.',
            '<strong>Bước 3:</strong> Chuyển sang thẻ <strong>Hình ảnh</strong>, nháy phải chuột vào ảnh đẹp chọn <strong>Lưu hình ảnh thành...</strong> lưu về máy tính.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Tưởng kết quả tìm kiếm là nội dung toàn bài trên 1 trang',
          wrong: 'Chọn đáp án "Kết quả tìm kiếm là nội dung đầy đủ của một trang web".',
          right: 'Kết quả máy tìm kiếm trả về là <strong>danh sách các liên kết</strong> (văn bản, hình ảnh, video) trỏ tới các trang web có chứa từ khoá.'
        },
        {
          title: 'Quên phân biệt chức năng dấu ngoặc kép ("...")',
          wrong: 'Nghĩ đặt dấu ngoặc kép sẽ làm tăng số lượng kết quả lên nhiều hơn.',
          right: 'Dấu ngoặc kép giúp <strong>thu hẹp phạm vi</strong> tìm kiếm, giảm bớt kết quả thừa (VD: 52 900 → 1 510 kết quả).'
        }
      ],
      quickCheck: [
        {
          q: 'Khi sử dụng máy tìm kiếm (như Google), kết quả em nhận được là gì?',
          opts: ['Một tệp Word tự động tải về máy', 'Danh sách các liên kết (văn bản, hình ảnh, video) trỏ tới trang web chứa từ khoá', 'Chỉ có duy nhất 1 trang web đầu tiên', 'Danh sách các trình duyệt web'],
          ans: 1,
          exp: 'Máy tìm kiếm trả về danh sách liên kết ở nhiều dạng: văn bản, hình ảnh, video.'
        },
        {
          q: 'Từ khoá nào sau đây giúp THU HẸP phạm vi tìm kiếm về lớp vỏ Trái Đất tốt nhất?',
          opts: ['Trái Đất', 'lớp vỏ Trái Đất', '"lớp vỏ Trái Đất"', 'hành tinh'],
          ans: 2,
          exp: 'Đặt cụm từ trong dấu ngoặc kép "..." giúp thu hẹp tìm kiếm đúng cụm từ đó.'
        },
        {
          q: 'Để lưu một bức ảnh tìm thấy trên trang web về máy tính, em làm thao tác nào?',
          opts: ['Nhấn phím Delete', 'Nháy nút phải chuột vào ảnh và chọn "Lưu hình ảnh thành..."', 'Đóng trình duyệt web', 'Nhấn Ctrl + P'],
          ans: 1,
          exp: 'Nháy phải chuột vào ảnh → chọn "Lưu hình ảnh thành..." (Save image as...) để lưu thành tệp.'
        }
      ]
    },
    {
      num: 'Bài 8',
      name: 'Thư điện tử',
      pages: 'tr. 32–36',
      core: 'Thư điện tử (email) gửi/nhận bằng phương tiện điện tử qua địa chỉ duy nhất toàn cầu có dạng tên_đăng_nhập@địa_chỉ_máy_chủ; nhanh, gửi nhiều người, đính kèm tệp nhưng cần mạng và cảnh giác thư rác/virus.',
      example: 'haiha1704200@gmail.com hợp lệ (có đúng 1 dấu @); minhtuan.gmail.com sai vì thiếu kí tự bắt buộc @.',
      hook: 'Địa chỉ Email là <strong>căn cước duy nhất toàn cầu</strong> luôn có đúng <strong>1 kí tự @</strong> ngăn giữa <strong>Tên đăng nhập</strong> và <strong>Máy chủ</strong> — dùng xong nhớ <strong>Đăng xuất</strong> ngay!',
      whenUsed: 'Gặp câu hỏi kiểm tra địa chỉ Email hợp lệ/sai, so sánh ưu–nhược điểm Email với thư giấy, nhận diện thư rác và 5 bước soạn–gửi thư.',
      visualSvg: '<svg viewBox="0 0 360 190" class="w-full h-auto" role="img" aria-label="Cấu trúc địa chỉ thư điện tử gồm tên đăng nhập, kí tự @ và máy chủ"><rect x="10" y="12" width="340" height="166" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><text x="180" y="38" text-anchor="middle" fill="var(--muted)" font-size="11.5" font-weight="800">Mỗi địa chỉ Email là DUY NHẤT trên toàn cầu</text><rect x="22" y="54" width="138" height="46" rx="10" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/><text x="91" y="82" text-anchor="middle" fill="var(--page-accent)" font-size="13" font-weight="800">haiha1704200</text><rect x="166" y="54" width="34" height="46" rx="10" fill="var(--surface)" stroke="var(--active-beacon)" stroke-width="2.2"/><text x="183" y="84" text-anchor="middle" fill="var(--active-beacon)" font-size="20" font-weight="800">@</text><rect x="206" y="54" width="132" height="46" rx="10" fill="var(--surface)" stroke="var(--ok)" stroke-width="2"/><text x="272" y="82" text-anchor="middle" fill="var(--ok)" font-size="13" font-weight="800">gmail.com</text><text x="91" y="122" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="700">Tên đăng nhập</text><text x="91" y="138" text-anchor="middle" fill="var(--muted)" font-size="10.5">(Người dùng tự chọn)</text><text x="183" y="122" text-anchor="middle" fill="var(--active-beacon)" font-size="11.5" font-weight="800">Bắt buộc</text><text x="272" y="122" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="700">Máy chủ thư</text><text x="272" y="138" text-anchor="middle" fill="var(--muted)" font-size="10.5">(Nhà cung cấp quy định)</text><text x="180" y="164" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">Ưu: Nhanh · Rẻ · Gửi nhiều người · Đính kèm 📎 | Nhược: Cần mạng · Thư rác/Virus</text></svg>',
      tts: 'Bài 8 Thư điện tử. Địa chỉ thư điện tử là duy nhất toàn cầu, có cấu trúc tên đăng nhập, kí tự a còng, địa chỉ máy chủ thư điện tử. Email nhanh, chi phí thấp, gửi cùng lúc nhiều người và đính kèm tệp, nhưng cần có mạng và phải phòng tránh virus, thư rác, thư giả mạo. Dùng xong luôn nhớ đăng xuất.',
      points: [
        { label: 'Cấu trúc địa chỉ Email (Hình 3.9)', body: 'Dạng chuẩn: <strong>tên_đăng_nhập@địa_chỉ_máy_chủ</strong> (không dấu cách, đúng 1 kí tự <strong>@</strong> bắt buộc). Mỗi địa chỉ là <strong>duy nhất trên toàn cầu</strong>; một người có thể mở nhiều tài khoản.' },
        { label: '5 Ưu điểm của Email', body: '① Gửi/nhận nhanh tức thời · ② Gửi cùng lúc cho nhiều người · ③ Đính kèm tệp (📎 ảnh, văn bản, âm thanh) · ④ Dễ lưu trữ, tìm kiếm · ⑤ Chi phí thấp (nhiều dịch vụ miễn phí: Google, Yahoo, Microsoft).' },
        { label: '4 Nhược điểm cần cảnh giác', body: '① Phải có thiết bị kết nối mạng · ② Có thể kèm virus máy tính · ③ Bị làm phiền bởi thư rác · ④ Nguy cơ lừa đảo bởi thư giả mạo.' },
        { label: 'Quy trình sử dụng & An toàn', body: 'Trẻ vị thành niên tạo tài khoản cần có <strong>phụ huynh đồng ý và quản lí</strong> (không cần khai địa chỉ nhà). Soạn thư: Soạn thư → Người nhận → Chủ đề → Nội dung (+ 📎 tệp) → Gửi. Dùng xong bắt buộc <strong>Đăng xuất</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Soi lỗi địa chỉ Email (SGK tr. 33)',
          problem: 'Trong 4 địa chỉ sau, địa chỉ nào SAI và vì sao? (A) khoa123@gmail.com · (B) minhtuan.gmail.com · (C) nmha@hnmu.edu.vn · (D) thuyk39@yahoo.com',
          hint: 'Kiểm tra dấu @ ngăn cách giữa tên đăng nhập và tên máy chủ.',
          steps: [
            '<strong>Bước 1:</strong> A, C, D đều có tên đăng nhập không dấu cách, đúng 1 kí tự @ và địa chỉ máy chủ hợp lệ.',
            '<strong>Bước 2:</strong> <strong>B. minhtuan.gmail.com SAI</strong> vì thiếu kí tự bắt buộc <strong>@</strong> (dùng nhầm dấu chấm).'
          ]
        },
        {
          type: 'Dạng 2 · Nhận diện Thư rác / Lừa đảo (Vận dụng 1 SGK tr. 36)',
          problem: 'Phân loại các tiêu đề thư: "Danh sách thi HSG Tin học", "Quà tặng miễn phí, nháy chuột nhanh!", "Bạn đã trúng chuyến đi Mĩ miễn phí", "Ảnh lớp 6A khai trường".',
          hint: 'Thư rác thường hứa hẹn quà/tiền/trúng thưởng bất ngờ và giục bấm link ngay.',
          steps: [
            '<strong>Thư hợp lệ cần đọc:</strong> "Danh sách thi HSG Tin học" và "Ảnh lớp 6A khai trường" (liên quan trực tiếp tới trường lớp).',
            '<strong>Thư rác / nghi lừa đảo:</strong> "Quà tặng miễn phí, nháy chuột nhanh!" và "Bạn đã trúng chuyến đi Mĩ miễn phí" → <strong>tuyệt đối không bấm liên kết</strong>.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Tưởng một người chỉ mở được 1 tài khoản Email',
          wrong: 'Trả lời mỗi người chỉ được phép sở hữu đúng một tài khoản thư điện tử.',
          right: 'Mỗi <strong>địa chỉ</strong> là duy nhất (không hai người trùng 1 địa chỉ), nhưng <strong>một người có thể mở nhiều tài khoản</strong> với các địa chỉ khác nhau.'
        },
        {
          title: 'Quên biểu tượng kẹp giấy và nút Đăng xuất',
          wrong: 'Đóng thẳng tab trình duyệt ở phòng máy trường mà không bấm Đăng xuất.',
          right: 'Phải bấm vào biểu tượng tài khoản → chọn <strong>Đăng xuất</strong> để người ngồi sau không truy cập được hộp thư của mình.'
        }
      ],
      quickCheck: [
        {
          q: 'Địa chỉ thư điện tử nào dưới đây viết ĐÚNG cấu trúc quy định?',
          opts: ['nam.lop6a.gmail.com', 'nam lop6a@gmail.com', 'nam6a03@gmail.com', 'nam@@gmail.com'],
          ans: 2,
          exp: 'nam6a03@gmail.com không có khoảng trắng và có đúng 1 kí tự @ giữa tên đăng nhập và máy chủ.'
        },
        {
          q: 'Khi đăng kí tài khoản thư điện tử miễn phí (như Gmail), em KHÔNG cần khai báo thông tin nào sau đây?',
          opts: ['Họ và tên', 'Ngày sinh', 'Địa chỉ nhà riêng', 'Tên đăng nhập và mật khẩu'],
          ans: 2,
          exp: 'SGK Bài 8 Luyện tập 3: khi tạo tài khoản email không cần khai báo địa chỉ nhà.'
        },
        {
          q: 'Biểu tượng hình chiếc kẹp giấy (📎) trong cửa sổ soạn thư điện tử dùng để làm gì?',
          opts: ['Xoá bức thư đang viết', 'Đính kèm tệp ảnh, văn bản hoặc âm thanh gửi cùng thư', 'Đăng xuất khỏi hộp thư', 'Đổi mật khẩu tài khoản'],
          ans: 1,
          exp: 'Biểu tượng kẹp giấy dùng để đính kèm tệp gửi cùng thư điện tử.'
        }
      ]
    }
  ];
})();
