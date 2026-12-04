// SGK Tin học 5 — Bộ sách Kết nối tri thức với cuộc sống (NXB Giáo dục Việt Nam)
export const TIN_HOC_5_LESSONS = [
  { id: 'th5-b01', number: 1, topic: 'Chủ đề 1. Máy tính và em', title: 'Bài 1: Em có thể làm gì với máy tính?', theme: 'grass' },
  { id: 'th5-b02', number: 2, topic: 'Chủ đề 2. Mạng máy tính và Internet', title: 'Bài 2: Tìm kiếm thông tin trên website', theme: 'cyber' },
  { id: 'th5-b03', number: 3, topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', title: 'Bài 3: Tìm kiếm thông tin trong giải quyết vấn đề', theme: 'cyber' },
  { id: 'th5-b04', number: 4, topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', title: 'Bài 4: Cây thư mục', theme: 'workshop' },
  { id: 'th5-b05', number: 5, topic: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', title: 'Bài 5: Bản quyền nội dung thông tin', theme: 'cyber' },
  { id: 'th5-b06', number: 6, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 6: Định dạng kí tự và bố trí hình ảnh trong văn bản', theme: 'workshop' },
  { id: 'th5-b07', number: 7, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 7: Thực hành soạn thảo văn bản', theme: 'workshop' },
  { id: 'th5-b08a', number: 8, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 8A: Làm quen với phần mềm đồ hoạ', theme: 'garden' },
  { id: 'th5-b09a', number: 9, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 9A: Sử dụng phần mềm đồ hoạ tạo sản phẩm số', theme: 'garden' },
  { id: 'th5-b08b', number: 10, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 8B: Làm sản phẩm thủ công theo video hướng dẫn', theme: 'grass' },
  { id: 'th5-b09b', number: 11, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 9B: Thực hành tạo đồ dùng gia đình theo video', theme: 'grass' },
  { id: 'th5-b10', number: 12, topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', title: 'Bài 10: Cấu trúc tuần tự', theme: 'lava' },
  { id: 'th5-b11', number: 13, topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', title: 'Bài 11: Cấu trúc lặp', theme: 'lava' },
  { id: 'th5-b12', number: 14, topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', title: 'Bài 12: Thực hành sử dụng lệnh lặp', theme: 'lava' },
  { id: 'th5-b13', number: 15, topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', title: 'Bài 13: Cấu trúc rẽ nhánh', theme: 'lava' },
  { id: 'th5-b14', number: 16, topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', title: 'Bài 14: Sử dụng biến trong chương trình', theme: 'lava' },
  { id: 'th5-b15', number: 17, topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', title: 'Bài 15: Sử dụng biểu thức trong chương trình', theme: 'lava' },
  { id: 'th5-b16', number: 18, topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', title: 'Bài 16: Từ kịch bản đến chương trình', theme: 'lava' },
];

export const TIN_HOC_5_QUESTIONS = [
  // Bài 1: Em có thể làm gì với máy tính?
  {
    id: 'th5-b01-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b01',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Những ứng dụng nào sau đây giúp em hợp tác, thảo luận nhóm trực tuyến với thầy cô và bạn bè qua Internet?',
    options: ['Zoom, Google Meet, Microsoft Teams', 'Paint và Calculator', 'Unikey và Notepad', 'Basic Mouse Skills'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 1): Các phần mềm Zoom, Google Meet, Microsoft Teams giúp họp nhóm, học tập và hợp tác trực tuyến.'
  },
  {
    id: 'th5-b01-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b01',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Sản phẩm số nào dưới đây em có thể tự tạo ra bằng phần mềm Scratch?',
    options: ['Chương trình trò chơi Mê cung và hoạt hình tương tác', 'Chiếc bàn học bằng gỗ', 'Quyển vở giấy kẻ ngang', 'Chiếc quạt điện gia đình'],
    correctIndex: 0,
    explanation: 'Máy tính giúp tạo ra các sản phẩm số như truyện bằng Word, album ảnh bằng PowerPoint, trò chơi bằng Scratch.'
  },
  {
    id: 'th5-b01-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b01',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Hình thức trao đổi thông tin nào qua Internet giúp hai bên vừa nói chuyện vừa nhìn thấy nhau qua camera và màn hình?',
    options: ['Gọi video (Video call)', 'Gửi thư giấy bưu điện', 'Lưu tệp vào USB', 'In tài liệu ra giấy'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bảng thuật ngữ): Gọi video là gọi điện qua Internet mà hai bên nhìn thấy nhau qua camera và màn hình.'
  },

  // Bài 2: Tìm kiếm thông tin trên website
  {
    id: 'th5-b02-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b02',
    topic: 'Chủ đề 2. Mạng máy tính và Internet', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Hai cách chính để tìm kiếm thông tin trên một website là gì?',
    options: ['Duyệt theo các chủ đề của website hoặc sử dụng công cụ tìm kiếm (kính lúp) của website', 'Tắt trình duyệt rồi mở lại', 'Gõ mật khẩu vào trang chủ', 'Đổi tên máy tính'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 2): Em có thể duyệt theo các chủ đề ở đầu trang hoặc nhập từ khoá vào công cụ tìm kiếm của website.'
  },
  {
    id: 'th5-b02-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b02',
    topic: 'Chủ đề 2. Mạng máy tính và Internet', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Để lưu một hình ảnh từ trang web về máy tính, em nháy nút phải chuột vào ảnh đó rồi chọn lệnh nào?',
    options: ['Save image as...', 'Delete image', 'Print screen', 'Close tab'],
    correctIndex: 0,
    explanation: 'Nháy nút phải chuột vào hình ảnh → chọn Save image as... → chọn thư mục lưu, đặt tên tệp → nhấn Save.'
  },
  {
    id: 'th5-b02-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b02',
    topic: 'Chủ đề 2. Mạng máy tính và Internet', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Trước khi rút USB ra khỏi máy tính, em cần làm gì để tránh hỏng USB và mất tệp?',
    options: ['Rút thật nhanh ngay lập tức', 'Chọn biểu tượng USB ở góc dưới phải màn hình → chọn Eject → đợi thông báo Safe To Remove Hardware rồi mới rút', 'Tắt màn hình máy tính', 'Nhấn giữ phím Delete'],
    correctIndex: 1,
    explanation: 'SGK Tin học 5 (Bài 2): Luôn chọn Eject USB và chờ thông báo Safe To Remove Hardware trước khi rút để bảo vệ USB và dữ liệu.'
  },

  // Bài 3: Tìm kiếm thông tin trong giải quyết vấn đề
  {
    id: 'th5-b03-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b03',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Vai trò của việc thu thập và tìm kiếm thông tin trong giải quyết vấn đề là gì?',
    options: ['Có đầy đủ thông tin phù hợp giúp đưa ra quyết định đúng đắn và giải quyết vấn đề tốt hơn', 'Không cần thông tin vẫn luôn quyết định đúng', 'Chỉ làm tốn thêm thời gian', 'Chỉ dùng khi thi vẽ tranh'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 3): Thu thập và tìm kiếm thông tin rất cần thiết; có đầy đủ thông tin giúp giải quyết vấn đề tốt hơn.'
  },
  {
    id: 'th5-b03-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b03',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Khi làm việc nhóm để tìm kiếm thông tin giải quyết một vấn đề chung, các thành viên nên phân công công việc dựa vào điều gì?',
    options: ['Dựa vào điểm mạnh của mỗi người, cùng hợp tác và có tinh thần trách nhiệm', 'Giao hết cho một bạn làm', 'Không cần thảo luận trước', 'Ai ngồi gần cửa nhất thì làm hết'],
    correctIndex: 0,
    explanation: 'Làm việc nhóm hiệu quả cần thảo luận, phân công theo điểm mạnh từng người, có tinh thần trách nhiệm và giúp đỡ nhau.'
  },
  {
    id: 'th5-b03-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b03',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Gia đình em chuẩn bị đi du lịch Đà Lạt vào mùa hè. Thông tin nào sau đây em cần tìm kiếm nhất để chuẩn bị trang phục phù hợp?',
    options: ['Thời tiết và nhiệt độ Đà Lạt vào mùa hè', 'Giá vé máy bay đi châu Âu', 'Danh sách các dòng sông ở miền Bắc', 'Kết quả bóng đá năm ngoái'],
    correctIndex: 0,
    explanation: 'Cần xác định và lựa chọn thông tin phù hợp trực tiếp với nhu cầu giải quyết vấn đề (Đà Lạt buổi tối se lạnh nên cần mang áo ấm).'
  },

  // Bài 4: Cây thư mục
  {
    id: 'th5-b04-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b04',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Để tổ chức cấu trúc cây thư mục hợp lí, em có thể phân loại tệp theo những tiêu chí nào?',
    options: ['Theo thời gian, nội dung, loại tệp, người sở hữu...', 'Chỉ xếp hết vào một thư mục duy nhất không đặt tên', 'Đặt tên bằng các kí tự ngẫu nhiên khó nhớ', 'Lưu rải rác khắp màn hình nền'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 4): Phân loại tệp theo thời gian, nội dung, loại tệp, người sở hữu và đặt tên thống nhất, rõ ràng.'
  },
  {
    id: 'th5-b04-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b04',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Công cụ tìm kiếm tệp và thư mục trên máy tính nằm ở đâu trong cửa sổ phần mềm File Explorer?',
    options: ['Ô tìm kiếm (Search) ở góc trên bên phải cửa sổ File Explorer', 'Ở góc dưới bên trái màn hình', 'Bên trong phần mềm Paint', 'Trên nút nguồn thân máy'],
    correctIndex: 0,
    explanation: 'Mở File Explorer (This PC) → chọn phạm vi tìm → gõ từ khoá tên tệp/thư mục vào ô tìm kiếm ở góc trên bên phải → nhấn Enter.'
  },
  {
    id: 'th5-b04-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b04',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Sau khi tìm thấy tệp bằng ô tìm kiếm trong File Explorer, muốn mở ngay thư mục đang chứa tệp đó, em nháy phải chuột vào kết quả và chọn lệnh nào?',
    options: ['Open file location', 'Delete', 'Rename', 'Create shortcut'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 4): Nháy chuột phải vào kết quả tìm kiếm → chọn Open file location để mở thư mục chứa tệp.'
  },

  // Bài 5: Bản quyền nội dung thông tin
  {
    id: 'th5-b05-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b05',
    topic: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Bản quyền nội dung thông tin là gì?',
    options: ['Quyền của tác giả cho phép hoặc không cho phép người khác sử dụng nội dung thông tin đó', 'Quyền của bất kì ai cũng được tự ý sao chép bài của người khác', 'Giá bán của một cuốn sách', 'Tên của một trang web'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 5): Bản quyền nội dung thông tin là quyền của tác giả cho phép hoặc không cho phép người khác sử dụng.'
  },
  {
    id: 'th5-b05-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b05',
    topic: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Khi sử dụng một bài viết hay hình ảnh tìm được nhưng không rõ tên tác giả, em nên ghi nguồn như thế nào?',
    options: ['Ghi là "Sưu tầm"', 'Ghi tên của chính mình làm tác giả', 'Không cần ghi gì cả', 'Ghi tên một bạn bất kì trong lớp'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 5): Ghi rõ tên tác giả; ghi "Sưu tầm" nếu không rõ tác giả; ghi "Phỏng theo..." nếu diễn đạt lại bằng lời của mình.'
  },
  {
    id: 'th5-b05-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b05',
    topic: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Hành động nào sau đây vi phạm tính riêng tư và đạo đức trong môi trường số?',
    options: ['Tự ý mở xem nhật kí hoặc đọc trộm tin nhắn trên máy tính của bạn khi chưa được phép', 'Hỏi ý kiến bạn trước khi mượn tài liệu học tập', 'Ghi rõ nguồn ảnh khi làm bài trình chiếu', 'Đặt mật khẩu bảo vệ tệp bài làm của mình'],
    correctIndex: 0,
    explanation: 'Truy cập nội dung riêng tư (nhật kí, tin nhắn, tệp cá nhân) khi chưa được phép là hành vi sai trái, vi phạm đạo đức.'
  },

  // Bài 6: Định dạng kí tự và bố trí hình ảnh trong văn bản
  {
    id: 'th5-b06-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b06',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Định dạng kí tự trong Microsoft Word (phông chữ, kiểu chữ, cỡ chữ, màu chữ) được thực hiện tại nhóm lệnh nào?',
    options: ['Nhóm lệnh Font trên dải lệnh Home', 'Nhóm lệnh Pages trên dải lệnh Insert', 'Nhóm lệnh Zoom trên dải lệnh View', 'Nhóm lệnh Transitions'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 6): Các lệnh định dạng kí tự nằm trong nhóm lệnh Font của dải lệnh Home.'
  },
  {
    id: 'th5-b06-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b06',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Để thay đổi cách bố trí hình ảnh (như cho văn bản dàn xung quanh hình ảnh - Square) trong Word, em chọn hình ảnh rồi nháy vào nút nào bên cạnh ảnh?',
    options: ['Nút lệnh Layout Options', 'Nút Delete', 'Nút Save', 'Nút New Slide'],
    correctIndex: 0,
    explanation: 'Chọn hình ảnh → nháy nút Layout Options cạnh hình ảnh → chọn Square trong nhóm With Text Wrapping → kéo thả ảnh đến vị trí mới.'
  },
  {
    id: 'th5-b06-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b06',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Lợi ích của việc định dạng kí tự và bố trí hình ảnh hợp lí trong văn bản là gì?',
    options: ['Giúp văn bản đẹp hơn, rõ ràng, dễ đọc và dễ ghi nhớ hơn', 'Làm tệp văn bản biến thành video', 'Giúp tự động dịch sang tiếng Anh', 'Không thay đổi gì về hình thức'],
    correctIndex: 0,
    explanation: 'Định dạng kí tự và bố trí hình ảnh giúp văn bản sinh động, đẹp mắt, dễ đọc và dễ ghi nhớ.'
  },

  // Bài 7: Thực hành soạn thảo văn bản
  {
    id: 'th5-b07-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b07',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Khi soạn thảo một bài hát có đoạn điệp khúc lặp lại nhiều lần, thao tác nào giúp em soạn thảo nhanh nhất mà không phải gõ lại?',
    options: ['Sao chép (Copy) và dán (Paste) đoạn điệp khúc', 'Gõ lại từ đầu từng chữ một', 'Xoá hết bài rồi viết lại', 'Đóng Word rồi mở lại'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 7): Sử dụng sao chép (Ctrl+C) và dán (Ctrl+V) giúp tránh gõ lặp lại các đoạn giống nhau.'
  },
  {
    id: 'th5-b07-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b07',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Khi chèn hình ảnh sưu tầm từ Internet vào bài viết Word trong bài thực hành, em cần nhớ thực hiện việc gì thể hiện văn hoá số?',
    options: ['Ghi rõ nguồn hình ảnh ở bên dưới ảnh', 'Xoá tên tác giả gốc đi', 'Để ảnh che kín hết toàn bộ chữ', 'Không cần lưu bài viết'],
    correctIndex: 0,
    explanation: 'Khi sử dụng hình ảnh sưu tầm cần ghi rõ nguồn để tôn trọng bản quyền nội dung thông tin.'
  },
  {
    id: 'th5-b07-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b07',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Sau khi hoàn thành soạn thảo và định dạng văn bản, việc cuối cùng cần làm trước khi đóng Word là gì?',
    options: ['Kiểm tra lại lỗi chính tả và lưu tệp văn bản (Save)', 'Rút nguồn máy tính ngay lập tức', 'Nhấn phím Delete để xoá hết', 'Đổi màu màn hình'],
    correctIndex: 0,
    explanation: 'Luôn kiểm tra lỗi chính tả và lưu văn bản trước khi đóng phần mềm để không bị mất bài làm.'
  },

  // Bài 8A: Làm quen với phần mềm đồ hoạ
  {
    id: 'th5-b08a-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b08a',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trong phần mềm đồ hoạ Microsoft Paint, màu vẽ cho bút chì, bút vẽ, công cụ tô màu và đường viền hình được chọn ở ô nào?',
    options: ['Color 1 (Màu 1)', 'Color 2 (Màu 2)', 'Resize', 'Rotate'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 8A): Color 1 (Màu 1) dùng cho bút chì, bút vẽ, tô màu, đường viền; Color 2 (Màu 2) dùng cho tẩy và màu nền hình.'
  },
  {
    id: 'th5-b08a-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b08a',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Trong Paint, khi sao chép và ghép một hình vẽ lên nền khác, muốn nền trắng xung quanh hình được trong suốt không che mất nét vẽ phía sau, em bật tuỳ chọn nào của công cụ Select?',
    options: ['Transparent selection', 'Delete', 'Flip vertical', 'Magnifier'],
    correctIndex: 0,
    explanation: 'Bật Transparent selection trong công cụ Select giúp phần nền trắng (màu 2) của vùng chọn trở nên trong suốt.'
  },
  {
    id: 'th5-b08a-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b08a',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Để lật ngược một hình vẽ sang chiều đối xứng theo chiều ngang (trái ↔ phải) trong Paint, em chọn lệnh nào?',
    options: ['Rotate → Flip horizontal', 'Rotate → Flip vertical', 'Tools → Eraser', 'Shapes → Line'],
    correctIndex: 0,
    explanation: 'Lệnh Rotate → Flip horizontal lật hình đối xứng theo chiều ngang (trái sang phải).'
  },

  // Bài 9A: Sử dụng phần mềm đồ hoạ tạo sản phẩm số
  {
    id: 'th5-b09a-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b09a',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Để thiết kế một tấm thiệp chúc mừng đẹp và phù hợp trong Paint, trước hết em cần xác định điều gì?',
    options: ['Xác định chủ đề tấm thiệp và các thành phần (hình trang trí, lời chúc) xuất hiện trên thiệp', 'Tô kín toàn bộ trang vẽ bằng màu đen', 'Không cần viết lời chúc', 'Vẽ ngay mà không cần ý tưởng'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 9A): Cần xác định chủ đề (sinh nhật, 20/11, năm mới...) và các thành phần (hình ảnh, lời chúc) của tấm thiệp.'
  },
  {
    id: 'th5-b09a-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b09a',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trong Paint, để viết chữ lời chúc lên tấm thiệp, em sử dụng công cụ nào có biểu tượng chữ A?',
    options: ['Công cụ Text (Viết chữ)', 'Công cụ Fill (Thùng sơn tô màu)', 'Công cụ Eraser (Tẩy)', 'Công cụ Line (Đường thẳng)'],
    correctIndex: 0,
    explanation: 'Công cụ Text (chữ A) cho phép nhập và định dạng phông chữ, cỡ chữ, màu chữ lời chúc trong Paint.'
  },
  {
    id: 'th5-b09a-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b09a',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Khi tạo khung viền hình chữ nhật cho tấm thiệp bằng công cụ Rectangle, muốn chọn độ dày nét vẽ khung, em nháy vào nút nào?',
    options: ['Nút Size', 'Nút Select', 'Nút Cut', 'Nút Magnifier'],
    correctIndex: 0,
    explanation: 'Chọn công cụ Rectangle rồi chọn độ dày nét vẽ ở nút Size trong Paint.'
  },

  // Bài 8B: Làm sản phẩm thủ công theo video hướng dẫn
  {
    id: 'th5-b08b-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b08b',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Nghệ thuật gấp giấy Nhật Bản tạo hình khối từ tờ giấy vuông/chữ nhật mà không cần cắt dán gọi là gì?',
    options: ['Origami (Ô-ri-ga-mi)', 'PowerPoint', 'Photoshop', 'Scratch'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 8B): Origami là nghệ thuật gấp giấy nổi tiếng của Nhật Bản.'
  },
  {
    id: 'th5-b08b-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b08b',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Quy trình 3 bước hợp lí khi làm sản phẩm thủ công theo video hướng dẫn trên YouTube là gì?',
    options: ['(1) Tìm và mở video → (2) Xem một lượt để nắm tổng thể và chuẩn bị vật liệu → (3) Xem từng bước, bấm tạm dừng/tua lại để làm theo', 'Vừa gấp vừa tua nhanh hết video', 'Chỉ nghe tiếng không cần xem hình', 'Làm xong rồi mới tìm video'],
    correctIndex: 0,
    explanation: 'Nên xem qua 1 lượt để chuẩn bị đủ vật liệu, sau đó xem từng bước và dùng nút tạm dừng hoặc nút tiến trình để làm theo chính xác.'
  },
  {
    id: 'th5-b08b-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b08b',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Trên trình phát video YouTube, để xem lại một đoạn hướng dẫn gấp giấy khó, em thao tác với bộ phận nào?',
    options: ['Kéo thả nút tiến trình (thanh thời gian) lùi về đoạn cần xem lại', 'Tắt âm lượng', 'Đóng trình duyệt', 'Chuyển sang video khác'],
    correctIndex: 0,
    explanation: 'Nút tiến trình trên thanh thời gian giúp em tua đi hoặc kéo lùi lại bất kì đoạn nào để xem kĩ hơn.'
  },

  // Bài 9B: Thực hành tạo đồ dùng gia đình theo video hướng dẫn
  {
    id: 'th5-b09b-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b09b',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Khi làm đồ dùng gia đình (hộp bút, thùng rác nhỏ, khung ảnh) theo video hướng dẫn, vì sao nên ưu tiên tận dụng vật liệu tái chế?',
    options: ['Giúp tiết kiệm chi phí và góp phần bảo vệ môi trường', 'Vì vật liệu tái chế đắt tiền hơn', 'Vì không có kéo để cắt', 'Vì video không cho dùng bìa'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 9B): Sử dụng vật liệu tái chế (chai nhựa, bìa các-tông, ống hút giấy...) vừa tiết kiệm vừa bảo vệ môi trường.'
  },
  {
    id: 'th5-b09b-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b09b',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Từ khoá nào sau đây phù hợp nhất để tìm video hướng dẫn làm thùng rác nhỏ từ chai nhựa, bìa cũ trên YouTube?',
    options: ['làm thùng rác từ vật liệu tái chế', 'xem phim hoạt hình', 'học toán lớp 5', 'tải phần mềm gõ tiếng Việt'],
    correctIndex: 0,
    explanation: 'Từ khoá "làm thùng rác từ vật liệu tái chế" ngắn gọn, sát mục tiêu tìm kiếm.'
  },
  {
    id: 'th5-b09b-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b09b',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Khi thực hành cắt dán đồ dùng gia đình theo video, em cần lưu ý điều gì về an toàn?',
    options: ['Cẩn thận khi dùng kéo, keo dán và dọn dẹp sạch sẽ sau khi hoàn thành', 'Vừa cầm kéo vừa chạy nhảy quanh lớp', 'Vứt giấy vụn bừa bãi ra sàn', 'Đặt máy tính ngay cạnh cốc nước đầy'],
    correctIndex: 0,
    explanation: 'Luôn đảm bảo an toàn dụng cụ sắc nhọn và giữ vệ sinh gọn gàng sau khi thực hành.'
  },

  // Bài 10: Cấu trúc tuần tự
  {
    id: 'th5-b10-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b10',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trong chương trình có cấu trúc TUẦN TỰ, các lệnh hoặc khối lệnh được thực hiện như thế nào?',
    options: ['Thực hiện lần lượt từng lệnh một theo đúng thứ tự từ trên xuống dưới', 'Lặp đi lặp lại mãi mãi không dừng', 'Chỉ thực hiện khi có điều kiện đúng', 'Thực hiện ngẫu nhiên'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 10): Trong cấu trúc tuần tự, các lệnh hoặc khối lệnh được thực hiện lần lượt theo thứ tự.'
  },
  {
    id: 'th5-b10-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b10',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trong Scratch, để tạo hiệu ứng hoạt hình giống như chú mèo đang bước đi, em thường kết hợp lệnh di chuyển với lệnh nào?',
    options: ['trang phục kế tiếp (và lệnh đợi giây)', 'xoá tất cả', 'nhấc bút', 'dừng lại tất cả'],
    correctIndex: 0,
    explanation: 'Lệnh "trang phục kế tiếp" thay đổi hình dáng trang phục của nhân vật liên tiếp tạo cảm giác hoạt hình sinh động.'
  },
  {
    id: 'th5-b10-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b10',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Lệnh "nói [Xin chào!] trong (3) giây" khác với lệnh "nói [Xin chào!]" ở điểm nào?',
    options: ['Lệnh đầu hiển thị lời nói đúng 3 giây rồi biến mất; lệnh sau giữ lời nói hiển thị cho đến khi có lệnh nói khác', 'Hai lệnh giống hệt nhau', 'Lệnh đầu phát ra âm thanh to hơn', 'Lệnh sau không hiển thị chữ'],
    correctIndex: 0,
    explanation: 'Lệnh "nói ... trong 3 giây" chỉ hiện bóng thoại trong 3 giây rồi tự ẩn để chuyển sang lệnh tiếp theo.'
  },

  // Bài 11: Cấu trúc lặp
  {
    id: 'th5-b11-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b11',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Trong nhóm lệnh Điều khiển của Scratch có 3 loại lệnh lặp nào?',
    options: ['Lặp với số lần biết trước (lặp lại ...), Lặp liên tục (liên tục), và Lặp có điều kiện (lặp lại cho đến khi <...>)', 'Lặp trái, lặp phải và lặp giữa', 'Chỉ có duy nhất 1 lệnh lặp liên tục', 'Lặp màu đỏ, lặp màu xanh và lặp màu vàng'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 11): Scratch có 3 lệnh lặp thuộc nhóm Điều khiển: lặp lại (số lần), liên tục, và lặp lại cho đến khi <điều kiện>.'
  },
  {
    id: 'th5-b11-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b11',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Lệnh "lặp lại cho đến khi <chuột được nhấn?>" hoạt động như thế nào?',
    options: ['Thực hiện lặp lại khối lệnh bên trong cho đến khi người dùng nhấn chuột thì dừng lặp', 'Chỉ chạy đúng 1 lần khi bấm chuột', 'Chạy mãi mãi kể cả khi bấm chuột', 'Không chạy lệnh nào bên trong'],
    correctIndex: 0,
    explanation: 'Lệnh lặp có điều kiện sẽ lặp đi lặp lại khối lệnh bên trong cho tới khi điều kiện ở ô lục giác được thoả mãn.'
  },
  {
    id: 'th5-b11-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b11',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Các lệnh lặp trong Scratch nằm trong nhóm lệnh nào?',
    options: ['Nhóm lệnh Điều khiển (màu cam)', 'Nhóm lệnh Chuyển động (màu xanh dương)', 'Nhóm lệnh Âm thanh (màu hồng tím)', 'Nhóm lệnh Các biến số'],
    correctIndex: 0,
    explanation: 'Tất cả 3 lệnh lặp trong Scratch đều thuộc nhóm lệnh Điều khiển.'
  },

  // Bài 12: Thực hành sử dụng lệnh lặp
  {
    id: 'th5-b12-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b12',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Trong Scratch, muốn chú vẹt bay vẽ một HÌNH VUÔNG cạnh 100 bước bằng lệnh lặp, em dùng cấu trúc nào?',
    options: ['lặp lại (4): [di chuyển (100) bước; xoay (90) độ]', 'lặp lại (3): [di chuyển (100) bước; xoay (90) độ]', 'lặp lại (4): [di chuyển (100) bước; xoay (45) độ]', 'liên tục: [di chuyển (4) bước; xoay (100) độ]'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 12): Hình vuông có 4 cạnh bằng nhau và 4 góc vuông 90°, nên dùng lặp lại 4 lần (di chuyển 100 bước + xoay 90 độ).'
  },
  {
    id: 'th5-b12-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b12',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Điều kiện <chuột được nhấn?> đặt vào ô của lệnh "lặp lại cho đến khi" nằm ở nhóm lệnh nào trong Scratch?',
    options: ['Nhóm lệnh Cảm biến (màu xanh da trời)', 'Nhóm lệnh Hiển thị', 'Nhóm lệnh Âm thanh', 'Nhóm lệnh Sự kiện'],
    correctIndex: 0,
    explanation: 'Các khối điều kiện cảm nhận chuột, bàn phím, va chạm thuộc nhóm lệnh Cảm biến.'
  },
  {
    id: 'th5-b12-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b12',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Khi chú vẹt bay liên tục và chạm vào cạnh sân khấu, để chú vẹt quay đầu bay ngược lại mà không bị lộn ngược chân lên trời, em cần dùng lệnh nào?',
    options: ['đặt kiểu xoay [trái - phải] và bật lại nếu chạm cạnh', 'xoay 180 độ rồi nhấc bút', 'ẩn nhân vật đi', 'chọn phông nền trắng'],
    correctIndex: 0,
    explanation: 'Kết hợp "đặt kiểu xoay [trái - phải]" và "bật lại nếu chạm cạnh" giúp nhân vật bay qua lại tự nhiên không bị lộn ngược.'
  },

  // Bài 13: Cấu trúc rẽ nhánh
  {
    id: 'th5-b13-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b13',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Cấu trúc rẽ nhánh trong lập trình có hai dạng nào?',
    options: ['Dạng thiếu (nếu ... thì ...) và Dạng đủ (nếu ... thì ... nếu không thì ...)', 'Dạng ngắn và Dạng dài', 'Dạng lặp và Dạng tuần tự', 'Dạng ẩn và Dạng hiện'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 13): Cấu trúc rẽ nhánh gồm dạng thiếu (nếu <điều kiện> thì <việc>) và dạng đủ (nếu <điều kiện> thì <việc 1> nếu không thì <việc 2>).'
  },
  {
    id: 'th5-b13-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b13',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Trong chương trình "Mèo đổi màu", để chú mèo đổi màu khi chạm con trỏ chuột và trở về màu vàng ban đầu khi không chạm, em dùng cấu trúc nào?',
    options: ['Rẽ nhánh dạng đủ: nếu <đang chạm con trỏ chuột?> thì [thay đổi hiệu ứng màu] nếu không thì [bỏ các hiệu ứng đồ hoạ]', 'Chỉ dùng cấu trúc tuần tự không có điều kiện', 'Chỉ dùng lệnh lặp lại 4 lần', 'Dùng lệnh ẩn nhân vật'],
    correctIndex: 0,
    explanation: 'Khi cần xử lí cả hai trường hợp điều kiện ĐÚNG (đổi màu) và điều kiện SAI (về màu ban đầu), ta dùng cấu trúc rẽ nhánh dạng đủ đặt trong vòng lặp liên tục.'
  },
  {
    id: 'th5-b13-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b13',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Lệnh "bỏ các hiệu ứng đồ hoạ" nằm ở nhóm lệnh nào trong Scratch?',
    options: ['Nhóm lệnh Hiển thị (Looks)', 'Nhóm lệnh Chuyển động', 'Nhóm lệnh Điều khiển', 'Nhóm lệnh Cảm biến'],
    correctIndex: 0,
    explanation: 'Các lệnh thay đổi hiệu ứng màu và bỏ các hiệu ứng đồ hoạ thuộc nhóm lệnh Hiển thị.'
  },

  // Bài 14: Sử dụng biến trong chương trình
  {
    id: 'th5-b14-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b14',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Trong Scratch, khi dùng lệnh "hỏi [Tên của bạn là gì?] và đợi", thông tin người dùng gõ từ bàn phím được tự động lưu vào biến có sẵn nào?',
    options: ['Biến "trả lời" (thuộc nhóm Cảm biến)', 'Biến "Điểm"', 'Biến "thời gian"', 'Biến "hướng"'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 14): Thông tin nhập vào từ bàn phím qua lệnh hỏi và đợi được lưu trong biến có sẵn "trả lời".'
  },
  {
    id: 'th5-b14-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b14',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Sự khác nhau giữa lệnh "đặt [Điểm] thành (5)" và lệnh "thay đổi [Điểm] một lượng (5)" là gì?',
    options: ['"Đặt thành 5" gán thẳng Điểm = 5; "Thay đổi một lượng 5" cộng thêm 5 vào giá trị Điểm hiện tại', 'Hai lệnh hoàn toàn giống nhau', '"Thay đổi một lượng 5" luôn đưa Điểm về 0', '"Đặt thành 5" dùng để xoá biến'],
    correctIndex: 0,
    explanation: 'Lệnh đặt (set) gán giá trị mới trực tiếp cho biến; lệnh thay đổi (change) cộng thêm một lượng vào giá trị đang có của biến.'
  },
  {
    id: 'th5-b14-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b14',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Để ghép dòng chữ "Xin chào " với giá trị biến "trả lời" rồi cho nhân vật nói ra, em dùng lệnh nào trong nhóm Các phép toán?',
    options: ['kết hợp [Xin chào ] [trả lời]', 'lấy ngẫu nhiên từ 1 đến 10', 'chia lấy dư', 'đặt biến thành 0'],
    correctIndex: 0,
    explanation: 'Lệnh "kết hợp [...] [...]" (nhóm Các phép toán) dùng để nối hai chuỗi văn bản/biến lại với nhau.'
  },

  // Bài 15: Sử dụng biểu thức trong chương trình
  {
    id: 'th5-b15-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b15',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Trong Scratch, các phép toán số học (+, -, *, /) và so sánh (=, >, <) nằm ở nhóm lệnh nào?',
    options: ['Nhóm lệnh Các phép toán (màu xanh lá)', 'Nhóm lệnh Các biến số', 'Nhóm lệnh Sự kiện', 'Nhóm lệnh Hiển thị'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 15): Các phép toán để tạo biểu thức số và biểu thức điều kiện thuộc nhóm lệnh Các phép toán.'
  },
  {
    id: 'th5-b15-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b15',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Scratch không có dấu ngoặc đơn ( ). Với biểu thức lồng nhiều phép toán trong Scratch, máy tính thực hiện theo thứ tự nào?',
    options: ['Từ trong ra ngoài (khối phép toán nằm bên trong thực hiện trước, khối bên ngoài thực hiện sau)', 'Luôn từ trái sang phải bất kể lồng nhau thế nào', 'Thực hiện ngẫu nhiên', 'Khối ngoài cùng thực hiện trước'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 15): Biểu thức lồng nhau trong Scratch được tính theo thứ tự từ trong ra ngoài.'
  },
  {
    id: 'th5-b15-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b15',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Biểu thức "(17) chia lấy dư (5)" trong Scratch cho kết quả bằng bao nhiêu?',
    options: ['2', '3', '5', '12'],
    correctIndex: 0,
    explanation: '17 chia 5 được thương là 3, số dư là 2. Phép "chia lấy dư" trả về số dư là 2.'
  },

  // Bài 16: Từ kịch bản đến chương trình
  {
    id: 'th5-b16-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b16',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Ba câu hỏi quan trọng giúp em xây dựng kịch bản cho một chương trình Scratch là gì?',
    options: ['(1) Có nhân vật nào? (2) Bối cảnh sân khấu nào? (3) Hành động của các nhân vật là gì?', 'Máy tính giá bao nhiêu? Mua ở đâu? Màu gì?', 'Chỉ cần chọn màu chữ', 'Không cần viết kịch bản trước'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 16): Kịch bản trả lời 3 câu hỏi: Nhân vật nào? Bối cảnh sân khấu nào? Hành động của các nhân vật là gì?'
  },
  {
    id: 'th5-b16-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b16',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Trong trò chơi "Mèo bắt bóng" (Bài 16), vì sao ngay dưới lệnh "Khi bấm vào [cờ xanh]" ta cần đặt lệnh "đặt [Điểm] thành (0)"?',
    options: ['Để mỗi lần chơi mới, điểm số được đưa về 0 chứ không cộng dồn tiếp điểm của ván chơi trước', 'Để điểm số luôn giữ ở 0 mãi mãi không tăng được', 'Để xoá trái bóng đi', 'Để đổi phông nền'],
    correctIndex: 0,
    explanation: 'Nếu không đặt Điểm = 0 khi bấm cờ xanh, ván chơi mới sẽ giữ nguyên điểm cũ từ lần chơi trước.'
  },
  {
    id: 'th5-b16-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-b16',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Sau khi ghép xong các khối lệnh từ kịch bản, việc cần làm tiếp theo là gì?',
    options: ['Chạy thử chương trình, quan sát đối chiếu với kịch bản và chỉnh sửa lỗi (nếu có)', 'Tắt máy ngay không cần chạy thử', 'Xoá toàn bộ nhân vật', 'Đóng Scratch mà không lưu'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 16): Sau khi tạo chương trình, luôn chạy thử, quan sát kết quả và chỉnh sửa để chạy đúng yêu cầu.'
  },

  // === CÂU HỎI NÂNG CAO TIN HỌC 5 (Đấu trường Lập trình & Tư duy số) ===
  {
    id: 'th5-adv-1', subject: 'tin-hoc', grade: 5, lessonId: 'th5-adv',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] Cho đoạn lệnh Scratch: Đặt [Tổng] thành (0); Đặt [i] thành (1); Lặp lại (4) lần: [Thay đổi [Tổng] một lượng (i); Thay đổi [i] một lượng (1)]. Sau khi chạy xong, giá trị biến Tổng là bao nhiêu?',
    options: ['4', '6', '10', '15'],
    correctIndex: 2,
    explanation: 'Lần 1: Tổng = 0+1=1, i=2; Lần 2: Tổng = 1+2=3, i=3; Lần 3: Tổng = 3+3=6, i=4; Lần 4: Tổng = 6+4=10!'
  },
  {
    id: 'th5-adv-2', subject: 'tin-hoc', grade: 5, lessonId: 'th5-adv',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] Trong Scratch, biểu thức lồng nhau: [ ((3) + (5)) * ((10) - (4)) ] cho kết quả bằng bao nhiêu?',
    options: ['33', '48', '54', '26'],
    correctIndex: 1,
    explanation: 'Scratch tính từ trong ra ngoài: (3 + 5) = 8; (10 - 4) = 6; sau đó tính khối ngoài cùng: 8 * 6 = 48!'
  },
  {
    id: 'th5-adv-3', subject: 'tin-hoc', grade: 5, lessonId: 'th5-adv',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Khó', isAdvanced: true, points: 200,
    question: '[Nâng cao] Muốn kiểm tra một số tự nhiên n nhập từ bàn phím là SỐ CHẴN trong Scratch, em dùng biểu thức điều kiện nào?',
    options: ['((n) chia lấy dư (2)) = (0)', '((n) chia lấy dư (2)) = (1)', '((n) * (2)) = (0)', '((n) + (2)) > (0)'],
    correctIndex: 0,
    explanation: 'Số chẵn là số chia hết cho 2, tức là số dư khi chia cho 2 bằng 0: (n chia lấy dư 2) = 0!'
  },
  {
    id: 'th5-adv-4', subject: 'tin-hoc', grade: 5, lessonId: 'th5-adv',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] Để nhân vật Scratch vẽ một hình LỤC GIÁC ĐỀU (6 cạnh bằng nhau), trong khối "lặp lại (6)", sau lệnh di chuyển nhân vật cần xoay góc bao nhiêu độ?',
    options: ['45 độ', '60 độ', '90 độ', '120 độ'],
    correctIndex: 1,
    explanation: 'Quy tắc vẽ đa giác đều: Góc xoay ngoài = 360° ÷ số cạnh. Lục giác đều có 6 cạnh nên góc xoay = 360° ÷ 6 = 60°!'
  },
  {
    id: 'th5-adv-5', subject: 'tin-hoc', grade: 5, lessonId: 'th5-adv',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] Trong trò chơi Mèo bắt bóng, nếu ta đặt lệnh "nếu <đang chạm Beachball?> thì thay đổi Điểm 1" NGAY DƯỚI cờ xanh mà KHÔNG bọc trong vòng lặp "liên tục", điều gì xảy ra?',
    options: ['Chương trình chỉ kiểm tra chạm bóng đúng 1 tích tắc lúc vừa bấm cờ xanh rồi kết thúc ngay, không ghi điểm khi chơi', 'Mèo vẫn ghi điểm bình thường suốt cả trò chơi', 'Điểm tăng lên vô hạn ngay lập tức', 'Trái bóng tự biến mất'],
    correctIndex: 0,
    explanation: 'Không có vòng lặp "liên tục", lệnh rẽ nhánh chỉ kiểm tra đúng một lần lúc khởi chạy rồi dừng luôn!'
  },
  {
    id: 'th5-adv-6', subject: 'tin-hoc', grade: 5, lessonId: 'th5-adv',
    topic: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Lan đọc một bài báo khoa học của tác giả Minh Quân rồi viết tóm tắt lại bằng lời văn của mình vào bài trình chiếu. Lan nên ghi nguồn thế nào cho chuẩn?',
    options: ['Phỏng theo tác giả Minh Quân', 'Tác giả: Lan', 'Không cần ghi nguồn vì đã viết lại lời văn', 'Bản quyền thuộc về lớp 5A'],
    correctIndex: 0,
    explanation: 'SGK Tin học 5 (Bài 5): Khi diễn đạt lại nội dung của tác giả khác bằng ngôn ngữ của mình, cần ghi "Phỏng theo <tên tác giả/nguồn>".'
  },
];
