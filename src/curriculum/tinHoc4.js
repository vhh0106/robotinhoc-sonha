// SGK Tin học 4 — Bộ sách Kết nối tri thức với cuộc sống (NXB Giáo dục Việt Nam)
export const TIN_HOC_4_LESSONS = [
  { id: 'th4-b01', number: 1, topic: 'Chủ đề 1. Máy tính và em', title: 'Bài 1: Phần cứng và phần mềm máy tính', theme: 'grass' },
  { id: 'th4-b02', number: 2, topic: 'Chủ đề 1. Máy tính và em', title: 'Bài 2: Gõ bàn phím đúng cách', theme: 'grass' },
  { id: 'th4-b03', number: 3, topic: 'Chủ đề 2. Mạng máy tính và Internet', title: 'Bài 3: Thông tin trên trang web', theme: 'cyber' },
  { id: 'th4-b04', number: 4, topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', title: 'Bài 4: Tìm kiếm thông tin trên Internet', theme: 'cyber' },
  { id: 'th4-b05', number: 5, topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', title: 'Bài 5: Thao tác với tệp và thư mục', theme: 'workshop' },
  { id: 'th4-b06', number: 6, topic: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', title: 'Bài 6: Sử dụng phần mềm khi được phép', theme: 'cyber' },
  { id: 'th4-b07', number: 7, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 7: Tạo bài trình chiếu', theme: 'grass' },
  { id: 'th4-b08', number: 8, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 8: Định dạng văn bản trên trang chiếu', theme: 'grass' },
  { id: 'th4-b09', number: 9, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 9: Hiệu ứng chuyển trang', theme: 'cyber' },
  { id: 'th4-b10', number: 10, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 10: Phần mềm soạn thảo văn bản', theme: 'workshop' },
  { id: 'th4-b11', number: 11, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 11: Chỉnh sửa văn bản', theme: 'workshop' },
  { id: 'th4-b12a', number: 12, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 12A: Thực hành sử dụng công cụ đa phương tiện', theme: 'garden' },
  { id: 'th4-b12b', number: 13, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 12B: Phần mềm luyện gõ bàn phím', theme: 'grass' },
  { id: 'th4-b13', number: 14, topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', title: 'Bài 13: Chơi với máy tính', theme: 'lava' },
  { id: 'th4-b14', number: 15, topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', title: 'Bài 14: Khám phá môi trường lập trình trực quan', theme: 'lava' },
  { id: 'th4-b15', number: 16, topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', title: 'Bài 15: Tạo chương trình máy tính để diễn tả ý tưởng', theme: 'lava' },
  { id: 'th4-b16', number: 17, topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', title: 'Bài 16: Chương trình của em', theme: 'lava' },
];

export const TIN_HOC_4_QUESTIONS = [
  // Bài 1: Phần cứng và phần mềm máy tính
  {
    id: 'th4-b01-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b01',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trong các phương án sau, đâu là PHẦN MỀM máy tính?',
    options: ['Màn hình và bàn phím', 'Ổ đĩa cứng và thân máy', 'Phần mềm trình chiếu PowerPoint, trò chơi, từ điển', 'Máy in và loa'],
    correctIndex: 2,
    explanation: 'SGK Tin học 4 (Bài 1): Phần cứng có thể nhận ra qua hình dạng (màn hình, chuột, loa...), còn phần mềm không có hình dạng vật lí, điều khiển phần cứng hoạt động.'
  },
  {
    id: 'th4-b01-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b01',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Mối quan hệ giữa phần cứng và phần mềm máy tính là gì?',
    options: ['Phần mềm lưu trữ trong phần cứng và điều khiển phần cứng hoạt động; máy tính cần cả hai để làm việc', 'Chỉ cần phần cứng, không cần phần mềm máy vẫn làm việc bình thường', 'Chỉ cần phần mềm, không cần phần cứng', 'Phần cứng và phần mềm không liên quan đến nhau'],
    correctIndex: 0,
    explanation: 'Phần mềm được lưu trữ trong phần cứng và điều khiển phần cứng hoạt động. Máy tính cần cả hai để làm việc.'
  },
  {
    id: 'th4-b01-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b01',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Virus máy tính là gì?',
    options: ['Một loại bụi bám trên bàn phím', 'Một loại phần mềm độc hại có khả năng lây lan và phá hoại máy tính', 'Một phần cứng giúp máy tính chạy nhanh hơn', 'Một loại trò chơi giáo dục'],
    correctIndex: 1,
    explanation: 'SGK Tin học 4 (Bài 1 & Bảng thuật ngữ): Virus máy tính là phần mềm độc hại có khả năng lây lan và phá hoại máy tính.'
  },

  // Bài 2: Gõ bàn phím đúng cách
  {
    id: 'th4-b02-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b02',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Lợi ích quan trọng của việc gõ bàn phím đúng cách bằng 10 ngón là gì?',
    options: ['Tiết kiệm thời gian, gõ nhanh chính xác và bảo vệ sức khoẻ (tránh mỏi mắt, mỏi cổ)', 'Làm bàn phím phát sáng hơn', 'Giúp màn hình máy tính to hơn', 'Không cần dùng chuột nữa'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 2): Khi gõ bàn phím đúng cách, em tiết kiệm thời gian, công sức và bảo vệ sức khoẻ.'
  },
  {
    id: 'th4-b02-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b02',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Khi gõ hàng phím số bằng 10 ngón, hai ngón trỏ (trái và phải) phụ trách các phím số nào?',
    options: ['Ngón trỏ trái: 4, 5; Ngón trỏ phải: 6, 7', 'Ngón trỏ trái: 1, 2; Ngón trỏ phải: 9, 0', 'Ngón trỏ trái: 3, 4; Ngón trỏ phải: 8, 9', 'Chỉ ngón út gõ toàn bộ hàng số'],
    correctIndex: 0,
    explanation: 'Phân công hàng phím số: tay trái 1(út), 2(áp út), 3(giữa), 4-5(trỏ); tay phải 6-7(trỏ), 8(giữa), 9(áp út), 0(út).'
  },
  {
    id: 'th4-b02-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b02',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Quy tắc gõ dấu phẩy (,) và dấu chấm (.) trong văn bản nào sau đây là ĐÚNG?',
    options: ['Gõ dấu cách trước dấu phẩy, dấu chấm', 'Trước dấu phẩy, dấu chấm không có dấu cách; sau chúng có một dấu cách', 'Không bao giờ dùng phím cách khi gõ văn bản', 'Gõ 3 dấu cách sau mỗi dấu chấm'],
    correctIndex: 1,
    explanation: 'Quy tắc gõ dấu câu: gõ phím cách sau mỗi từ; trước dấu phẩy, dấu chấm không có dấu cách.'
  },

  // Bài 3: Thông tin trên trang web
  {
    id: 'th4-b03-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b03',
    topic: 'Chủ đề 2. Mạng máy tính và Internet', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trên trang web thường có những loại thông tin nào?',
    options: ['Văn bản, hình ảnh, âm thanh, video và siêu liên kết', 'Chỉ có duy nhất văn bản chữ đen', 'Chỉ có hình ảnh tĩnh', 'Chỉ có số điện thoại'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 3): Trang web là siêu văn bản, thường có văn bản, hình ảnh, âm thanh, video và siêu liên kết.'
  },
  {
    id: 'th4-b03-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b03',
    topic: 'Chủ đề 2. Mạng máy tính và Internet', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Làm thế nào để nhận biết một "Siêu liên kết" trên trang web?',
    options: ['Khi đưa con trỏ chuột đến, con trỏ chuyển thành hình bàn tay và nháy vào sẽ mở trang/vị trí khác', 'Chữ đó không thể nháy chuột vào được', 'Màn hình tự động tắt khi rê chuột qua', 'Con trỏ chuột biến thành hình chiếc kéo'],
    correctIndex: 0,
    explanation: 'Siêu liên kết là vị trí trên trang web mà khi đưa con trỏ chuột đến sẽ có hình bàn tay; nháy vào sẽ chuyển tới trang/vị trí khác.'
  },
  {
    id: 'th4-b03-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b03',
    topic: 'Chủ đề 2. Mạng máy tính và Internet', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Tác hại nào có thể xảy ra nếu em truy cập vào các trang web không phù hợp lứa tuổi?',
    options: ['Suy nghĩ lệch lạc, nguy cơ bị lừa đảo, dụ dỗ, bắt nạt và lãng phí thời gian', 'Giúp học giỏi hơn', 'Giúp máy tính chạy nhanh hơn', 'Không có tác hại gì'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 3): Xem trang web không phù hợp có nguy cơ suy nghĩ tiêu cực/lệch lạc, bị lừa đảo, dụ dỗ, bắt nạt và lãng phí thời gian.'
  },

  // Bài 4: Tìm kiếm thông tin trên Internet
  {
    id: 'th4-b04-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b04',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: '"Từ khoá" khi tìm kiếm thông tin trên Internet là gì?',
    options: ['Mật khẩu mở máy tính', 'Từ hoặc cụm từ thể hiện nội dung muốn tìm kiếm', 'Tên của người dùng máy tính', 'Địa chỉ nhà của em'],
    correctIndex: 1,
    explanation: 'SGK Tin học 4 (Bài 4): Từ khoá là từ hoặc cụm từ thể hiện nội dung muốn tìm kiếm.'
  },
  {
    id: 'th4-b04-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b04',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Công cụ nào sau đây là "Máy tìm kiếm" trên Internet?',
    options: ['google.com, bing.com, ask.com', 'Microsoft Paint và Notepad', 'Unikey và Vietkey', 'Windows Media Player'],
    correctIndex: 0,
    explanation: 'Máy tìm kiếm là công cụ giúp tìm kiếm thông tin trên Internet như google.com, bing.com, ask.com.'
  },
  {
    id: 'th4-b04-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b04',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Muốn tìm thông tin về Bảo tàng Dân tộc học Việt Nam nhanh và chính xác nhất, em nên nhập từ khoá nào?',
    options: ['Việt Nam', 'Bảo tàng', 'Bảo tàng Dân tộc học Việt Nam', 'Đi chơi cuối tuần'],
    correctIndex: 2,
    explanation: 'Chọn từ khoá cụ thể, sát với nội dung cần tìm sẽ giúp máy tìm kiếm trả về kết quả chính xác nhất.'
  },

  // Bài 5: Thao tác với tệp và thư mục
  {
    id: 'th4-b05-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b05',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Sự khác nhau cơ bản giữa thao tác DI CHUYỂN và SAO CHÉP một thư mục là gì?',
    options: ['Di chuyển thì thư mục không còn ở vị trí cũ; Sao chép thì tồn tại ở cả vị trí cũ và vị trí mới', 'Di chuyển làm mất luôn ở cả hai nơi', 'Sao chép thì xoá mất bản ở vị trí cũ', 'Hai thao tác hoàn toàn giống hệt nhau'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 5): Di chuyển chuyển tệp/thư mục sang vị trí mới và không còn ở vị trí cũ; Sao chép giữ ở cả hai vị trí.'
  },
  {
    id: 'th4-b05-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b05',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trên dải lệnh Home của Windows Explorer, để sao chép một tệp, em dùng cặp nút lệnh nào?',
    options: ['Copy và Paste', 'Delete và Rename', 'Move to và Delete', 'New folder và Close'],
    correctIndex: 0,
    explanation: 'Chọn tệp → nháy Copy (nhóm Clipboard) → mở thư mục đích → nháy Paste để sao chép.'
  },
  {
    id: 'th4-b05-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b05',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Vì sao em KHÔNG NÊN tự ý xoá hay di chuyển các tệp trong thư mục Windows của ổ đĩa C:?',
    options: ['Vì có thể gây lỗi chương trình, treo máy tính hoặc mất dữ liệu hệ thống', 'Vì ổ đĩa C: không có tệp nào', 'Vì thư mục đó chỉ chứa bài vẽ của em', 'Vì xoá xong máy sẽ chạy nhanh gấp đôi'],
    correctIndex: 0,
    explanation: 'Chỉ nên thao tác với tệp và thư mục do mình tạo ra; thao tác nhầm vào thư mục hệ thống gây lỗi chương trình, treo máy.'
  },

  // Bài 6: Sử dụng phần mềm khi được phép
  {
    id: 'th4-b06-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b06',
    topic: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Phần mềm nào dưới đây là phần mềm MIỄN PHÍ sử dụng?',
    options: ['Scratch 3, Unikey, Kiran\'s Typing Tutor', 'Các phần mềm trả phí chưa mua bản quyền', 'Phần mềm bẻ khoá trái phép', 'Không có phần mềm nào miễn phí'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 6): Scratch 3, Unikey, Kiran\'s Typing Tutor, Microsoft Edge, Kids Games Learning Science là phần mềm miễn phí.'
  },
  {
    id: 'th4-b06-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b06',
    topic: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Thế nào là "Phần mềm có bản quyền"?',
    options: ['Chỉ những phần mềm phải mua thật đắt tiền', 'Phần mềm được tác giả cho phép sử dụng (gồm cả phần mềm đã trả phí và phần mềm tác giả cho dùng miễn phí)', 'Phần mềm tải từ bất kì trang web lạ nào', 'Phần mềm đã hết hạn dùng thử'],
    correctIndex: 1,
    explanation: 'Phần mềm được tác giả cho phép sử dụng gọi là phần mềm có bản quyền (cả phần mềm mua quyền sử dụng và phần mềm được cho phép dùng miễn phí).'
  },
  {
    id: 'th4-b06-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b06',
    topic: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Vì sao chúng ta chỉ nên sử dụng phần mềm có bản quyền?',
    options: ['Giữ an toàn thông tin (tránh virus), không vi phạm pháp luật, được nhà sản xuất hỗ trợ và bảo vệ quyền lợi tác giả', 'Để máy tính nặng hơn', 'Để không cần học cách sử dụng', 'Vì phần mềm có bản quyền không bao giờ cần cài đặt'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 6) nêu 4 lí do: an toàn thông tin, tránh vi phạm pháp luật, được hỗ trợ kĩ thuật và bảo vệ quyền lợi người tạo ra sản phẩm.'
  },

  // Bài 7: Tạo bài trình chiếu
  {
    id: 'th4-b07-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b07',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Hai kiểu gõ chữ tiếng Việt phổ biến trên máy tính là gì?',
    options: ['TELEX và VNI', 'WORD và EXCEL', 'PAINT và SCRATCH', 'CHROME và EDGE'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 7): Có hai kiểu gõ tiếng Việt phổ biến là TELEX và VNI, hỗ trợ bởi các phần mềm như Unikey, EVkey, Vietkey.'
  },
  {
    id: 'th4-b07-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b07',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Theo kiểu gõ TELEX, để gõ cụm từ "đi chơi", em gõ dãy phím nào?',
    options: ['ddi chowi', 'd9i cho7i', 'di choi', 'ddi chooi'],
    correctIndex: 0,
    explanation: 'Trong kiểu gõ TELEX: dd → đ, ow → ơ. Vậy "đi chơi" gõ là "ddi chowi". (Trong VNI là d9i cho7i).'
  },
  {
    id: 'th4-b07-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b07',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Theo kiểu gõ TELEX, các phím s, f, r, x, j tương ứng với những dấu thanh nào?',
    options: ['Sắc, huyền, hỏi, ngã, nặng', 'Huyền, sắc, nặng, hỏi, ngã', 'Hỏi, ngã, sắc, huyền, nặng', 'Nặng, ngã, hỏi, huyền, sắc'],
    correctIndex: 0,
    explanation: 'Quy tắc dấu thanh TELEX: s (sắc), f (huyền), r (hỏi), x (ngã), j (nặng).'
  },

  // Bài 8: Định dạng văn bản trên trang chiếu
  {
    id: 'th4-b08-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b08',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trước khi thay đổi phông chữ, cỡ chữ hay màu chữ cho một đoạn văn bản trên trang chiếu, thao tác bắt buộc đầu tiên là gì?',
    options: ['Chọn (bôi đen) phần văn bản cần định dạng', 'Tắt phần mềm PowerPoint', 'Xoá trang chiếu đó đi', 'Nhấn phím F5'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 8): Trước khi định dạng phải chọn (bôi đen) phần văn bản muốn thay đổi.'
  },
  {
    id: 'th4-b08-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b08',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trong nhóm lệnh Font trên dải lệnh Home, ba nút lệnh B, I, U có tác dụng lần lượt là gì?',
    options: ['Chữ đậm, chữ nghiêng, chữ gạch chân', 'Chữ to, chữ nhỏ, chữ màu đỏ', 'Chèn ảnh, chèn bảng, lưu tệp', 'Xóa chữ, sao chép, dán chữ'],
    correctIndex: 0,
    explanation: 'Nút B (Bold - đậm), I (Italic - nghiêng), U (Underline - gạch chân); nháy lại lần nữa để bỏ định dạng.'
  },
  {
    id: 'th4-b08-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b08',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Để tạo danh sách có dấu đầu dòng (gạch đầu dòng) trên trang chiếu, em dùng nút lệnh Bullets ở nhóm lệnh nào trên dải lệnh Home?',
    options: ['Nhóm lệnh Paragraph', 'Nhóm lệnh Drawing', 'Nhóm lệnh Slides', 'Nhóm lệnh Editing'],
    correctIndex: 0,
    explanation: 'Công cụ dấu đầu dòng (Bullets) nằm trong nhóm lệnh Paragraph trên dải lệnh Home; chọn None để bỏ dấu đầu dòng.'
  },

  // Bài 9: Hiệu ứng chuyển trang
  {
    id: 'th4-b09-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b09',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Để tạo hiệu ứng chuyển trang chiếu trong PowerPoint, em chọn dải lệnh nào?',
    options: ['Transitions', 'Insert', 'Design', 'Review'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 9): Chọn trang chiếu → chọn dải lệnh Transitions → chọn một hiệu ứng trong nhóm Transition to This Slide.'
  },
  {
    id: 'th4-b09-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b09',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Mỗi trang chiếu trong bài trình chiếu PowerPoint có thể sử dụng tối đa bao nhiêu kiểu hiệu ứng chuyển trang?',
    options: ['Mỗi trang chiếu chỉ sử dụng được một kiểu hiệu ứng chuyển trang duy nhất', 'Mỗi trang chiếu dùng cùng lúc 5 hiệu ứng chuyển trang', 'Cả bài trình chiếu chỉ được dùng 1 hiệu ứng cho trang đầu', 'Không thể bỏ hiệu ứng sau khi đã chọn'],
    correctIndex: 0,
    explanation: 'Mỗi trang chiếu chỉ sử dụng được một kiểu hiệu ứng chuyển trang duy nhất; muốn bỏ hiệu ứng thì chọn None.'
  },
  {
    id: 'th4-b09-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b09',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: '"Hiệu ứng chuyển trang" trong bài trình chiếu là gì?',
    options: ['Cách thức trang chiếu xuất hiện khi trình chiếu', 'Màu nền của máy tính', 'Kích thước của hình ảnh', 'Tên của tệp trình chiếu'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 9): Hiệu ứng chuyển trang là cách thức trang chiếu xuất hiện khi trình chiếu.'
  },

  // Bài 10: Phần mềm soạn thảo văn bản
  {
    id: 'th4-b10-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b10',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Khi gõ văn bản trong Microsoft Word, kí tự mới gõ sẽ xuất hiện ở vị trí nào?',
    options: ['Tại vị trí con trỏ soạn thảo (vạch đứng nhấp nháy)', 'Luôn ở góc trên cùng bên trái', 'Luôn ở trang cuối cùng', 'Ngẫu nhiên trên màn hình'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 10): Khi gõ phím, kí tự xuất hiện tại vị trí con trỏ soạn thảo và con trỏ dịch sang bên phải.'
  },
  {
    id: 'th4-b10-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b10',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Điểm khác nhau giữa phím Backspace và phím Delete khi xoá kí tự trong văn bản là gì?',
    options: ['Backspace xoá kí tự bên TRÁI con trỏ; Delete xoá kí tự bên PHẢI con trỏ', 'Backspace xoá bên phải; Delete xoá bên trái', 'Backspace dùng để xuống dòng; Delete dùng để gõ dấu cách', 'Cả hai đều chỉ xoá được chữ in hoa'],
    correctIndex: 0,
    explanation: 'Phím Backspace xoá kí tự ở bên trái con trỏ soạn thảo, còn phím Delete xoá kí tự ở bên phải con trỏ soạn thảo.'
  },
  {
    id: 'th4-b10-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b10',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Để kết thúc đoạn văn bản hiện tại và xuống dòng bắt đầu đoạn mới trong Word, em nhấn phím nào?',
    options: ['Phím Enter', 'Phím Space', 'Phím Esc', 'Phím Shift'],
    correctIndex: 0,
    explanation: 'Nhấn phím Enter để xuống dòng và chuyển sang đoạn văn bản mới.'
  },

  // Bài 11: Chỉnh sửa văn bản
  {
    id: 'th4-b11-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b11',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Để DI CHUYỂN một đoạn văn bản sang vị trí khác (không còn ở vị trí cũ) trong Word, em sử dụng cặp nút lệnh nào?',
    options: ['Cut (biểu tượng cái kéo) và Paste', 'Copy và Paste', 'Save và Open', 'Bold và Italic'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 11): Di chuyển phần văn bản dùng nút Cut rồi Paste; còn Sao chép dùng Copy rồi Paste.'
  },
  {
    id: 'th4-b11-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b11',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Để chèn hình ảnh vào văn bản Word, em đặt con trỏ tại vị trí muốn chèn rồi chọn lệnh nào?',
    options: ['Dải lệnh Insert → Pictures', 'Dải lệnh Home → Copy', 'Bảng chọn File → Close', 'Dải lệnh Home → Bullets'],
    correctIndex: 0,
    explanation: 'Chọn dải lệnh Insert → nút lệnh Pictures → chọn tệp ảnh → nháy Insert.'
  },
  {
    id: 'th4-b11-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b11',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Muốn lưu tệp văn bản đang mở với một TÊN MỚI (giữ nguyên tệp cũ), em chọn lệnh nào trong bảng chọn File?',
    options: ['Save As', 'Open', 'Print', 'Close'],
    correctIndex: 0,
    explanation: 'Chọn File → Save As để lưu tệp văn bản với tên mới hoặc ở thư mục mới.'
  },

  // Bài 12A: Thực hành sử dụng công cụ đa phương tiện
  {
    id: 'th4-b12a-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b12a',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Sản phẩm "đa phương tiện" là gì?',
    options: ['Sản phẩm như video, bài trình chiếu có kết hợp nhiều dạng thông tin (chữ, âm thanh, hình ảnh chuyển động...)', 'Trang giấy chỉ có chữ viết tay', 'Một chiếc loa không phát nhạc', 'Một tập vở trắng'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 12A): Đa phương tiện là sản phẩm trên máy tính có sử dụng nhiều dạng thông tin kết hợp.'
  },
  {
    id: 'th4-b12a-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b12a',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Khi xem video bằng phần mềm Windows Media Player, nút lệnh có biểu tượng hai vạch đứng (||) dùng để làm gì?',
    options: ['Tạm dừng video (Pause)', 'Xoá video khỏi máy tính', 'Tắt âm thanh vĩnh viễn', 'Mở tệp Word'],
    correctIndex: 0,
    explanation: 'Trên Windows Media Player: biểu tượng tam giác là Phát (Play), hai vạch đứng là Tạm dừng (Pause).'
  },
  {
    id: 'th4-b12a-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b12a',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Để mở một tệp video bằng phần mềm Windows Media Player, em nháy nút phải chuột vào tệp video rồi chọn gì?',
    options: ['Open with → Windows Media Player', 'Delete → Yes', 'Rename → Enter', 'New folder'],
    correctIndex: 0,
    explanation: 'Nháy nút phải chuột vào tệp video → chọn Open with → chọn Windows Media Player.'
  },

  // Bài 12B: Phần mềm luyện gõ bàn phím
  {
    id: 'th4-b12b-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b12b',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Khi gõ chữ hoa hoặc kí tự trên của phím có 2 kí tự do TAY PHẢI phụ trách, ngón tay nào giữ phím Shift?',
    options: ['Ngón út tay TRÁI nhấn giữ phím Shift bên trái', 'Ngón út tay phải nhấn giữ phím Shift bên phải', 'Ngón cái nhấn giữ phím Space', 'Không cần giữ phím Shift'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 12B): Quy tắc 2 phím Shift — gõ phím bằng tay phải thì ngón út tay trái giữ Shift trái; gõ phím bằng tay trái thì ngón út tay phải giữ Shift phải.'
  },
  {
    id: 'th4-b12b-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b12b',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Trong phần mềm Kiran\'s Typing Tutor, khi em gõ SAI một kí tự, kí tự đó sẽ hiển thị màu gì để báo hiệu?',
    options: ['Màu đỏ', 'Màu xanh lá', 'Màu trắng ẩn đi', 'Màu tím'],
    correctIndex: 0,
    explanation: 'Trong Kiran\'s Typing Tutor: kí tự gõ sai hiện màu đỏ, phím cần gõ tô màu xanh, ngón tay gõ có chấm đỏ.'
  },
  {
    id: 'th4-b12b-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b12b',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Để gõ các kí tự nằm ở phía trên của hàng phím số như !, @, #, $, %, em kết hợp giữ phím nào?',
    options: ['Phím Shift', 'Phím Caps Lock', 'Phím Enter', 'Phím Tab'],
    correctIndex: 0,
    explanation: 'Phím Caps Lock chỉ bật chữ hoa chứ không gõ được kí tự trên (!, @, #, $...); phải nhấn giữ phím Shift.'
  },

  // Bài 13: Chơi với máy tính
  {
    id: 'th4-b13-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b13',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Chương trình máy tính được tạo ra như thế nào?',
    options: ['Gồm các câu lệnh được sắp xếp theo thứ tự xác định trong một ngôn ngữ lập trình', 'Vẽ bằng bút chì lên giấy', 'Tự sinh ra không cần câu lệnh', 'Gõ ngẫu nhiên các chữ cái'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 13): Chương trình gồm các câu lệnh được sắp xếp theo thứ tự xác định trong một ngôn ngữ lập trình.'
  },
  {
    id: 'th4-b13-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b13',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trong phần mềm Scratch 3, muốn chuyển ngôn ngữ hiển thị sang Tiếng Việt, em nháy vào biểu tượng nào ở góc trên bên trái?',
    options: ['Biểu tượng quả địa cầu', 'Biểu tượng lá cờ xanh', 'Biểu tượng thùng rác', 'Biểu tượng hình tròn đỏ'],
    correctIndex: 0,
    explanation: 'Nháy vào biểu tượng quả địa cầu ở góc trên bên trái cửa sổ Scratch → chọn Tiếng Việt.'
  },
  {
    id: 'th4-b13-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b13',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Nút lá cờ màu xanh và nút hình bát giác màu đỏ phía trên sân khấu Scratch dùng để làm gì?',
    options: ['Chạy chương trình và Dừng chương trình', 'Lưu tệp và Xoá tệp', 'Phóng to và Thu nhỏ nhân vật', 'Đổi màu nền sân khấu'],
    correctIndex: 0,
    explanation: 'Nút cờ xanh dùng để chạy chương trình, nút hình bát giác màu đỏ dùng để dừng chương trình.'
  },

  // Bài 14: Khám phá môi trường lập trình trực quan
  {
    id: 'th4-b14-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b14',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trong Scratch, các lệnh trong một khối lệnh ghép nối tiếp nhau sẽ được thực hiện theo thứ tự nào?',
    options: ['Lần lượt từ trên xuống dưới', 'Từ dưới lên trên', 'Chạy cùng một lúc không theo thứ tự', 'Chỉ chạy lệnh ở giữa'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 14): Các lệnh ghép nối tiếp tạo thành khối lệnh và chạy lần lượt từ trên xuống dưới.'
  },
  {
    id: 'th4-b14-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b14',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trong Scratch, nhóm lệnh nào có màu xanh dương và chứa các lệnh như "di chuyển 10 bước", "xoay 15 độ"?',
    options: ['Nhóm lệnh Chuyển động', 'Nhóm lệnh Hiển thị', 'Nhóm lệnh Âm thanh', 'Nhóm lệnh Sự kiện'],
    correctIndex: 0,
    explanation: 'Mỗi nhóm lệnh có một màu đặc trưng: Chuyển động (xanh dương), Hiển thị (tím), Âm thanh (hồng tím), Sự kiện (vàng), Điều khiển (cam).'
  },
  {
    id: 'th4-b14-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b14',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Để nhân vật Scratch vừa di chuyển vừa vẽ nét trên sân khấu, em cần thêm nhóm lệnh mở rộng nào?',
    options: ['Bút vẽ (với các lệnh đặt bút, nhấc bút, chọn bút màu, xoá tất cả)', 'Âm thanh', 'Hiển thị', 'Sự kiện'],
    correctIndex: 0,
    explanation: 'Nhóm mở rộng Bút vẽ (màu xanh lá) chứa các lệnh Xoá tất cả, đặt bút, chọn bút màu, nhấc bút để vẽ hình.'
  },

  // Bài 15: Tạo chương trình máy tính để diễn tả ý tưởng
  {
    id: 'th4-b15-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b15',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Khi mới mở phần mềm Scratch, nhân vật mặc định và phông nền mặc định trên sân khấu là gì?',
    options: ['Chú mèo (Sprite1) và phông nền màu trắng', 'Chú chó và phông nền khu rừng', 'Con bướm và phông nền bầu trời', 'Rô-bốt và phông nền vũ trụ'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 15): Mặc định trong Scratch là nhân vật chú mèo (Sprite1) trên phông nền trắng.'
  },
  {
    id: 'th4-b15-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b15',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Lệnh "bật lại nếu chạm cạnh" kết hợp với "đặt kiểu xoay [trái - phải]" giúp nhân vật làm gì?',
    options: ['Không đi ra ngoài sân khấu và không bị lộn ngược đầu khi bật lại', 'Biến mất khỏi sân khấu', 'Đổi sang phông nền mới', 'Phát nhạc lớn hơn'],
    correctIndex: 0,
    explanation: 'Lệnh bật lại nếu chạm cạnh giữ nhân vật trong sân khấu, còn đặt kiểu xoay trái - phải giúp nhân vật không bị lộn ngược đầu.'
  },
  {
    id: 'th4-b15-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b15',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Để xoá nhân vật chú mèo mặc định trong Vùng tạo nhân vật của Scratch, em nháy vào biểu tượng nào?',
    options: ['Biểu tượng thùng rác trên hình nhân vật', 'Biểu tượng lá cờ xanh', 'Biểu tượng quả địa cầu', 'Nút Chọn một Phông nền'],
    correctIndex: 0,
    explanation: 'Nháy vào biểu tượng thùng rác ở góc hình nhân vật để xoá nhân vật đó.'
  },

  // Bài 16: Chương trình của em
  {
    id: 'th4-b16-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b16',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trong chương trình Scratch có nhiều nhân vật (như Chú chó đuổi theo Chú bướm), muốn viết lệnh cho Chú bướm thì em phải làm gì trước?',
    options: ['Nháy chuột chọn đúng nhân vật Chú bướm trong Vùng tạo nhân vật', 'Xoá nhân vật Chú chó đi', 'Đổi tên tệp chương trình', 'Tắt phông nền sân khấu'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 16): Mỗi nhân vật có khối lệnh riêng; phải chọn đúng nhân vật trong Vùng tạo nhân vật trước khi kéo lệnh cho nó.'
  },
  {
    id: 'th4-b16-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b16',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Để chú chó Dog1 chạy đến đúng vị trí của chú bướm Butterfly 2, em chọn lệnh nào?',
    options: ['đi tới [Butterfly 2]', 'đi tới [vị trí ngẫu nhiên]', 'nhấc bút', 'xoá tất cả'],
    correctIndex: 0,
    explanation: 'Lệnh "đi tới [Butterfly 2]" giúp nhân vật chú chó di chuyển đến đúng vị trí hiện tại của chú bướm.'
  },
  {
    id: 'th4-b16-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-b16',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Khác biệt giữa lệnh "đi tới [vị trí ngẫu nhiên]" và "lướt trong (1) giây tới [vị trí ngẫu nhiên]" là gì?',
    options: ['"Lướt trong 1 giây" giúp thấy nhân vật bay/trượt từ từ trong 1 giây tới vị trí mới; "đi tới" xuất hiện ngay lập tức', '"Đi tới" chậm hơn rất nhiều', 'Hai lệnh tạo kết quả nhìn thấy giống hệt nhau', '"Lướt" chỉ dùng để phát âm thanh'],
    correctIndex: 0,
    explanation: 'Lệnh "lướt trong 1 giây tới vị trí ngẫu nhiên" giúp nhân vật chuyển động mượt mà trong 1 giây rồi dừng lại tại vị trí mới.'
  },

  // === CÂU HỎI NÂNG CAO TIN HỌC 4 ===
  {
    id: 'th4-adv-1', subject: 'tin-hoc', grade: 4, lessonId: 'th4-adv',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Theo kiểu gõ TELEX, để gõ đúng câu tục ngữ "Uống nước nhớ nguồn", dãy phím chính xác là gì?',
    options: ['Uoongs nuwowcs nhows nguoonf', 'Uong6 nuoc7 nho7 nguon6', 'Uongs nuocs nhos nguonf', 'Uongss nuowcs nhows nguoonf'],
    correctIndex: 0,
    explanation: 'SGK Tin học 4 (Bài 7): oo→ô, s→sắc, uw→ư, ow→ơ, f→huyền. Do đó "Uoongs nuwowcs nhows nguoonf" tạo thành "Uống nước nhớ nguồn".'
  },
  {
    id: 'th4-adv-2', subject: 'tin-hoc', grade: 4, lessonId: 'th4-adv',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Giả sử trong Word có dòng chữ: "Tin hoc| lop 4" (dấu | là vị trí con trỏ soạn thảo). Nếu em nhấn 1 lần phím Backspace rồi 1 lần phím Delete thì kết quả còn lại là gì?',
    options: ['"Tin ho lop 4"', '"Tin ho|lop 4" → tức là "Tin holop 4"', '"Tin hoc lop 4"', '"Tin h lop 4"'],
    correctIndex: 1,
    explanation: 'Nhấn Backspace xoá chữ "c" bên trái con trỏ → còn "Tin ho| lop 4". Nhấn tiếp Delete xoá dấu cách bên phải con trỏ → thành "Tin holop 4"!'
  },
  {
    id: 'th4-adv-3', subject: 'tin-hoc', grade: 4, lessonId: 'th4-adv',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] Để nhân vật Scratch vẽ một hình TAM GIÁC ĐỀU cạnh 100 bước (3 cạnh bằng nhau), sau mỗi lệnh "di chuyển 100 bước", nhân vật cần xoay góc bao nhiêu độ?',
    options: ['60 độ', '90 độ', '120 độ', '180 độ'],
    correctIndex: 2,
    explanation: 'SGK Tin học 4 (Bài 14): Vẽ hình vuông xoay 90° (360°/4), vẽ hình tam giác đều xoay góc ngoài 120° (360°/3)!'
  },
  {
    id: 'th4-adv-4', subject: 'tin-hoc', grade: 4, lessonId: 'th4-adv',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] Nhân vật bọ dừa muốn vẽ một hình CHỮ NHẬT dài 120 bước, rộng 60 bước. Hai lần thực hiện cặp lệnh nào dưới đây là đúng?',
    options: ['Đi 120 bước → Xoay 90° → Đi 60 bước → Xoay 90°', 'Đi 120 bước → Xoay 60° → Đi 60 bước → Xoay 120°', 'Đi 120 bước → Đi 60 bước → Xoay 180°', 'Đi 60 bước → Xoay 45° → Đi 120 bước → Xoay 45°'],
    correctIndex: 0,
    explanation: 'Hình chữ nhật có 4 góc vuông 90° và hai cặp cạnh đối dài 120, rộng 60. Lặp 2 lần (đi 120 → xoay 90° → đi 60 → xoay 90°) sẽ khép kín hình chữ nhật.'
  },
  {
    id: 'th4-adv-5', subject: 'tin-hoc', grade: 4, lessonId: 'th4-adv',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] An sao chép tệp BaiTho.docx từ thư mục VanHoc sang thư mục LuuTru, sau đó An sửa nội dung tệp ở thư mục LuuTru và lưu lại. Điều gì xảy ra với tệp BaiTho.docx ở thư mục VanHoc?',
    options: ['Tệp ở VanHoc vẫn giữ nguyên nội dung cũ vì đây là 2 bản độc lập', 'Tệp ở VanHoc tự động bị xoá mất', 'Tệp ở VanHoc cũng tự đổi theo giống hệt', 'Cả hai tệp đều bị hỏng'],
    correctIndex: 0,
    explanation: 'Sao chép tạo ra bản sao độc lập ở vị trí mới nên việc chỉnh sửa bản sao không làm thay đổi bản gốc ở thư mục cũ.'
  },
  {
    id: 'th4-adv-6', subject: 'tin-hoc', grade: 4, lessonId: 'th4-adv',
    topic: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Khi mở Microsoft Word, phần mềm hiện thông báo "Product Activation Failed" (hết hạn kích hoạt bản quyền). Cách ứng xử đúng đạo đức và pháp luật là gì?',
    options: ['Tìm phần mềm bẻ khoá (crack) trên mạng để dùng miễn phí', 'Báo người lớn mua bản quyền hợp pháp hoặc chuyển sang dùng phần mềm soạn thảo miễn phí có bản quyền', 'Đổi tên tệp Word để đánh lừa máy tính', 'Xóa thư mục Windows trong ổ C:'],
    correctIndex: 1,
    explanation: 'SGK Tin học 4 (Bài 6): Không bẻ khoá/dùng phần mềm trái phép; cần trả phí bản quyền hoặc dùng phần mềm miễn phí hợp pháp.'
  },
];
