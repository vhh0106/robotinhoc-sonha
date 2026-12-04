// SGK Tin học 3 — Bộ sách Kết nối tri thức với cuộc sống (NXB Giáo dục Việt Nam)
export const TIN_HOC_3_LESSONS = [
  { id: 'th3-b01', number: 1, topic: 'Chủ đề 1. Máy tính và em', title: 'Bài 1: Thông tin và quyết định', theme: 'grass' },
  { id: 'th3-b02', number: 2, topic: 'Chủ đề 1. Máy tính và em', title: 'Bài 2: Xử lí thông tin', theme: 'grass' },
  { id: 'th3-b03', number: 3, topic: 'Chủ đề 1. Máy tính và em', title: 'Bài 3: Máy tính và em', theme: 'grass' },
  { id: 'th3-b04', number: 4, topic: 'Chủ đề 1. Máy tính và em', title: 'Bài 4: Làm việc với máy tính', theme: 'grass' },
  { id: 'th3-b05', number: 5, topic: 'Chủ đề 1. Máy tính và em', title: 'Bài 5: Sử dụng bàn phím', theme: 'grass' },
  { id: 'th3-b06', number: 6, topic: 'Chủ đề 2. Mạng máy tính và Internet', title: 'Bài 6: Khám phá thông tin trên Internet', theme: 'cyber' },
  { id: 'th3-b07', number: 7, topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', title: 'Bài 7: Sắp xếp để dễ tìm', theme: 'workshop' },
  { id: 'th3-b08', number: 8, topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', title: 'Bài 8: Sơ đồ hình cây. Tổ chức thông tin trong máy tính', theme: 'workshop' },
  { id: 'th3-b09', number: 9, topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', title: 'Bài 9: Thực hành với tệp và thư mục trong máy tính', theme: 'workshop' },
  { id: 'th3-b10', number: 10, topic: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', title: 'Bài 10: Bảo vệ thông tin khi dùng máy tính', theme: 'cyber' },
  { id: 'th3-b11', number: 11, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 11: Bài trình chiếu của em', theme: 'grass' },
  { id: 'th3-b12', number: 12, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 12: Tìm hiểu về thế giới tự nhiên', theme: 'garden' },
  { id: 'th3-b13', number: 13, topic: 'Chủ đề 5. Ứng dụng tin học', title: 'Bài 13: Luyện tập sử dụng chuột', theme: 'grass' },
  { id: 'th3-b14', number: 14, topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', title: 'Bài 14: Em thực hiện công việc như thế nào?', theme: 'lava' },
  { id: 'th3-b15', number: 15, topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', title: 'Bài 15: Công việc được thực hiện theo điều kiện', theme: 'lava' },
  { id: 'th3-b16', number: 16, topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', title: 'Bài 16: Công việc của em và sự trợ giúp của máy tính', theme: 'lava' },
];

export const TIN_HOC_3_QUESTIONS = [
  // Bài 1: Thông tin và quyết định
  {
    id: 'th3-b01-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b01',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Ba dạng thông tin thường gặp trong cuộc sống hằng ngày là gì?',
    options: ['Dạng chữ, dạng hình ảnh và dạng âm thanh', 'Dạng số, dạng màu sắc và dạng mùi vị', 'Dạng giấy, dạng gỗ và dạng nhựa', 'Bàn phím, chuột và màn hình'],
    correctIndex: 0,
    explanation: 'SGK Tin học 3 (Bài 1): Ba dạng thông tin thường gặp là dạng chữ, dạng hình ảnh và dạng âm thanh.'
  },
  {
    id: 'th3-b01-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b01',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Sáng sớm nghe tiếng chuông đồng hồ báo thức reo, em biết đã đến giờ dậy đi học. Tiếng chuông reo là thông tin dạng nào?',
    options: ['Dạng chữ', 'Dạng hình ảnh', 'Dạng âm thanh', 'Dạng mùi hương'],
    correctIndex: 2,
    explanation: 'Tiếng chuông báo thức, tiếng chim hót, tiếng trống trường là thông tin dạng âm thanh.'
  },
  {
    id: 'th3-b01-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b01',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Xem thời khoá biểu thấy hôm nay có tiết Giáo dục thể chất nên An quyết định đi giày thể thao. Trong tình huống này, "quyết định" là gì?',
    options: ['Tờ thời khoá biểu', 'Tiết Giáo dục thể chất', 'Đi giày thể thao đến trường', 'Đọc chữ trên bảng'],
    correctIndex: 2,
    explanation: 'Từ thông tin thu được (thời khoá biểu có tiết Giáo dục thể chất), sau khi suy nghĩ em đưa ra quyết định đi giày thể thao.'
  },

  // Bài 2: Xử lí thông tin
  {
    id: 'th3-b02-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b02',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Ở con người, cơ quan nào là nơi xử lí thông tin, tạo ra quyết định điều khiển suy nghĩ và hành động?',
    options: ['Đôi mắt', 'Đôi tai', 'Bộ não', 'Đôi tay'],
    correctIndex: 2,
    explanation: 'SGK Tin học 3 (Bài 2): Bộ não là nơi xử lí thông tin, tạo ra quyết định, điều khiển các suy nghĩ và hành động của con người.'
  },
  {
    id: 'th3-b02-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b02',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Khi em bấm phím số 3 trên điều khiển từ xa của ti vi, thiết bị đã xử lí thông tin và thực hiện hành động nào?',
    options: ['Tắt nguồn ti vi ngay lập tức', 'Chuyển sang kênh truyền hình số 3', 'Tăng âm lượng lên mức cao nhất', 'Mở máy giặt trong nhà'],
    correctIndex: 1,
    explanation: 'Ti vi tiếp nhận thông tin số 3 từ điều khiển, bộ phận xử lí quyết định chuyển sang kênh số 3.'
  },
  {
    id: 'th3-b02-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b02',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Chiếc ti vi thông minh có tính năng điều khiển bằng giọng nói tiếp nhận thông tin đầu vào ở dạng nào?',
    options: ['Dạng chữ viết tay', 'Dạng hình ảnh', 'Dạng âm thanh', 'Dạng ánh sáng'],
    correctIndex: 2,
    explanation: 'Điều khiển bằng giọng nói giúp ti vi tiếp nhận thông tin dạng âm thanh để xử lí và thực hiện yêu cầu.'
  },

  // Bài 3: Máy tính và em
  {
    id: 'th3-b03-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b03',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Bốn bộ phận cơ bản của máy tính để bàn gồm những bộ phận nào?',
    options: ['Thân máy, màn hình, bàn phím và chuột', 'Màn hình, loa, máy in và tai nghe', 'Bàn phím, máy chiếu, USB và chuột', 'Thân máy, micro, máy quét và loa'],
    correctIndex: 0,
    explanation: 'SGK Tin học 3 (Bài 3): Máy tính để bàn có 4 bộ phận cơ bản là thân máy, màn hình, bàn phím và chuột.'
  },
  {
    id: 'th3-b03-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b03',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trên điện thoại thông minh và máy tính bảng, bộ phận nào vừa hiển thị kết quả vừa đóng vai trò như chuột và bàn phím để đưa thông tin vào?',
    options: ['Nút tăng giảm âm lượng', 'Màn hình cảm ứng', 'Vỏ máy phía sau', 'Cổng sạc pin'],
    correctIndex: 1,
    explanation: 'Màn hình cảm ứng của điện thoại thông minh, máy tính bảng vừa hiển thị kết quả vừa dùng để đưa thông tin vào (như chuột và bàn phím ảo).'
  },
  {
    id: 'th3-b03-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b03',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Việc làm nào sau đây ĐẢM BẢO AN TOÀN về điện khi sử dụng máy tính?',
    options: ['Dùng khăn ướt lau sạch màn hình khi máy đang bật', 'Vừa sạc pin điện thoại vừa chơi trò chơi', 'Dùng khăn mềm khô phủi bụi và báo người lớn khi thấy dây điện hở', 'Tự ý rút mạnh dây nguồn ổ điện khi tay còn ướt'],
    correctIndex: 2,
    explanation: 'Không dùng khăn ướt lau máy, không vừa sạc vừa dùng điện thoại, luôn báo người lớn nếu dây điện lỏng/hở.'
  },

  // Bài 4: Làm việc với máy tính
  {
    id: 'th3-b04-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b04',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Khoảng cách hợp lí từ mắt đến màn hình máy tính khi ngồi học để bảo vệ mắt là bao nhiêu?',
    options: ['10 – 20 cm', '50 – 80 cm', '120 – 150 cm', 'Càng sát màn hình càng tốt'],
    correctIndex: 1,
    explanation: 'SGK Tin học 3 (Bài 4): Ngồi thẳng lưng, mắt ngang tầm màn hình và giữ khoảng cách 50 – 80 cm; nên nghỉ giải lao sau khoảng 30 phút.'
  },
  {
    id: 'th3-b04-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b04',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Thao tác "Nháy đúp chuột" được thực hiện như thế nào?',
    options: ['Dùng ngón giữa nhấn nút phải chuột 1 lần', 'Dùng ngón trỏ nhấn nút trái chuột nhanh hai lần liên tiếp', 'Nhấn giữ nút trái chuột rồi kéo sang vị trí khác', 'Lăn nút cuộn chuột hai vòng'],
    correctIndex: 1,
    explanation: 'Nháy đúp chuột là dùng ngón trỏ nhấn nút trái chuột nhanh hai lần liên tiếp (thường dùng để khởi động phần mềm từ biểu tượng).'
  },
  {
    id: 'th3-b04-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b04',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trình tự các bước tắt máy tính để bàn đúng cách là gì?',
    options: ['Rút ngay dây điện khỏi ổ cắm', 'Nhấn giữ nút nguồn trên thân máy cho đến khi tắt hẳn', 'Nháy Start → chọn Power → chọn Shut down → nhấn công tắc tắt màn hình', 'Tắt màn hình trước rồi để nguyên thân máy chạy'],
    correctIndex: 2,
    explanation: 'Tắt máy tính đúng cách gồm 4 bước: Start → Power → Shut down → tắt công tắc màn hình (đối với máy tính để bàn).'
  },

  // Bài 5: Sử dụng bàn phím
  {
    id: 'th3-b05-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b05',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trên hàng phím cơ sở của khu vực chính bàn phím, hai phím nào có gờ nổi để đặt hai ngón trỏ?',
    options: ['Phím A và phím L', 'Phím F và phím J', 'Phím G và phím H', 'Phím D và phím K'],
    correctIndex: 1,
    explanation: 'SGK Tin học 3 (Bài 5): Trên hàng phím cơ sở có hai phím có gờ là F và J để đặt hai ngón trỏ ở vị trí xuất phát.'
  },
  {
    id: 'th3-b05-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b05',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Khu vực chính của bàn phím máy tính gồm 5 hàng phím nào?',
    options: ['Hàng phím số, hàng phím trên, hàng phím cơ sở, hàng phím dưới và hàng phím chứa phím cách', 'Hàng phím chức năng, hàng mũi tên, hàng số và 2 hàng chữ', 'Chỉ có 3 hàng phím chữ cái', 'Hàng phím F1–F12 và hàng phím số bên phải'],
    correctIndex: 0,
    explanation: 'Khu vực chính của bàn phím gồm 5 hàng: hàng phím số, hàng phím trên, hàng phím cơ sở, hàng phím dưới và hàng phím chứa phím dấu cách.'
  },
  {
    id: 'th3-b05-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b05',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Khi đặt tay ở vị trí xuất phát để gõ 10 ngón, hai ngón cái đặt ở phím nào?',
    options: ['Phím Enter', 'Phím Shift', 'Phím dấu cách (Space)', 'Phím Backspace'],
    correctIndex: 2,
    explanation: 'Ở vị trí xuất phát trên hàng phím cơ sở, tay trái đặt A-S-D-F, tay phải đặt J-K-L-;, còn hai ngón cái đặt lên phím dấu cách.'
  },

  // Bài 6: Khám phá thông tin trên Internet
  {
    id: 'th3-b06-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b06',
    topic: 'Chủ đề 2. Mạng máy tính và Internet', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Phát biểu nào sau đây là ĐÚNG về thông tin trên Internet?',
    options: ['Mọi thông tin trên Internet đều hoàn toàn phù hợp với học sinh tiểu học', 'Internet là kho thông tin khổng lồ, nhưng không phải thông tin nào cũng phù hợp với các em', 'Internet chỉ có duy nhất phim hoạt hình', 'Không thể xem dự báo thời tiết hay tin tức trên Internet'],
    correctIndex: 1,
    explanation: 'SGK Tin học 3 (Bài 6): Internet là kho thông tin khổng lồ, phong phú nhưng cũng có nội dung chưa chính xác hoặc không phù hợp lứa tuổi.'
  },
  {
    id: 'th3-b06-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b06',
    topic: 'Chủ đề 2. Mạng máy tính và Internet', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Khi tình cờ nhìn thấy một trang web có hình ảnh đáng sợ hoặc nội dung bạo lực trên Internet, em nên làm gì?',
    options: ['Bấm vào nhiều đường link khác trong trang đó', 'Tắt trang web đó và báo ngay cho bố mẹ hoặc thầy cô biết', 'Chia sẻ ngay cho các bạn cùng lớp xem', 'Giấu kín không nói với ai'],
    correctIndex: 1,
    explanation: 'Khi gặp nội dung xấu hoặc không phù hợp trên Internet, em cần đóng trang và chia sẻ ngay với người lớn đáng tin cậy.'
  },
  {
    id: 'th3-b06-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b06',
    topic: 'Chủ đề 2. Mạng máy tính và Internet', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Em có thể tìm kiếm loại thông tin nào sau đây trên Internet để phục vụ học tập và đời sống?',
    options: ['Tin tức, dự báo thời tiết, video hướng dẫn học tập, ca nhạc thiếu nhi', 'Chỉ tìm được tên máy tính của mình', 'Chỉ tìm được trò chơi điện tử', 'Internet không cập nhật thông tin mới'],
    correctIndex: 0,
    explanation: 'Thông tin trên Internet rất đa dạng và được cập nhật thường xuyên: tin tức, thời tiết, bài học, giải trí...'
  },

  // Bài 7: Sắp xếp để dễ tìm
  {
    id: 'th3-b07-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b07',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Vì sao việc sắp xếp đồ vật, sách vở theo nhóm hợp lí lại có ích?',
    options: ['Giúp tìm kiếm được nhanh hơn nhờ tìm theo quy tắc sắp xếp', 'Làm cho đồ vật nặng hơn', 'Giúp giấu đồ vật không cho ai tìm thấy', 'Không mang lại lợi ích gì'],
    correctIndex: 0,
    explanation: 'SGK Tin học 3 (Bài 7): Sắp xếp là phân loại đồ vật, dữ liệu vào các nhóm có đặc điểm chung giúp tìm kiếm nhanh hơn.'
  },
  {
    id: 'th3-b07-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b07',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trên giá sách chia 3 ngăn: "Sách giáo khoa", "Vở viết" và "Truyện, thơ". Em nên xếp cuốn "SGK Tin học 3" vào ngăn nào?',
    options: ['Ngăn Truyện, thơ', 'Ngăn Vở viết', 'Ngăn Sách giáo khoa', 'Xếp lẫn vào cả 3 ngăn'],
    correctIndex: 2,
    explanation: 'Phân loại theo đặc điểm chung: SGK Tin học 3 thuộc nhóm Sách giáo khoa.'
  },
  {
    id: 'th3-b07-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b07',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Khi phân loại các thẻ hình con vật (cá chép, chim sâu, hổ, cá voi, đại bàng, voi) theo môi trường sống, nhóm "Sống dưới nước" gồm những con vật nào?',
    options: ['Hổ và voi', 'Cá chép và cá voi', 'Chim sâu và đại bàng', 'Cá chép và chim sâu'],
    correctIndex: 1,
    explanation: 'Cá chép và cá voi có chung đặc điểm là sống dưới nước.'
  },

  // Bài 8: Sơ đồ hình cây. Tổ chức thông tin trong máy tính
  {
    id: 'th3-b08-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b08',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Ổ đĩa, thư mục và tệp trong máy tính được tổ chức, sắp xếp theo dạng nào?',
    options: ['Sơ đồ hình tròn', 'Sơ đồ hình cây', 'Sơ đồ hình vuông', 'Xếp chồng ngẫu nhiên'],
    correctIndex: 1,
    explanation: 'SGK Tin học 3 (Bài 8): Ổ đĩa, thư mục và tệp trong máy tính được tổ chức, sắp xếp dưới dạng sơ đồ hình cây.'
  },
  {
    id: 'th3-b08-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b08',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trong máy tính, ổ đĩa (như C:, D:, E:) còn được gọi là gì?',
    options: ['Tệp văn bản', 'Thư mục gốc', 'Biểu tượng trình duyệt', 'Màn hình nền'],
    correctIndex: 1,
    explanation: 'Ổ đĩa là nơi lưu trữ thư mục và tệp, được đặt tên C:, D:, E:... và còn gọi là thư mục gốc.'
  },
  {
    id: 'th3-b08-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b08',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Khó', isAdvanced: true, points: 140,
    question: 'Quy tắc đặt tên thư mục con trong máy tính nào sau đây là ĐÚNG?',
    options: ['Trong cùng một thư mục không thể có hai thư mục con trùng tên nhau', 'Trong cùng một thư mục có thể tạo bao nhiêu thư mục con trùng tên cũng được', 'Hai thư mục ở hai ổ đĩa khác nhau không được đặt cùng tên', 'Thư mục không thể chứa thư mục con khác'],
    correctIndex: 0,
    explanation: 'Các thư mục con trong cùng một thư mục không được trùng tên; nhưng ở hai thư mục cha khác nhau thì có thể cùng tên.'
  },

  // Bài 9: Thực hành với tệp và thư mục trong máy tính
  {
    id: 'th3-b09-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b09',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Để tạo một thư mục mới trong cửa sổ This PC, ở dải lệnh Home em nháy chọn nút lệnh nào?',
    options: ['Delete', 'Rename', 'New folder', 'Close'],
    correctIndex: 2,
    explanation: 'SGK Tin học 3 (Bài 9): Trên dải lệnh Home, chọn New folder → gõ tên thư mục → nhấn Enter để tạo thư mục mới.'
  },
  {
    id: 'th3-b09-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b09',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Lệnh Rename trên dải lệnh Home dùng để thực hiện thao tác nào với thư mục?',
    options: ['Tạo thư mục mới', 'Đổi tên thư mục', 'Xoá thư mục', 'Mở thư mục'],
    correctIndex: 1,
    explanation: 'Chọn thư mục → chọn lệnh Rename → gõ tên mới → nhấn Enter để đổi tên thư mục.'
  },
  {
    id: 'th3-b09-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b09',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trước khi nhấn lệnh Delete để xoá một thư mục, em cần chú ý điều gì nhất?',
    options: ['Xoá thật nhanh không cần xem bên trong có gì', 'Cân nhắc kĩ và kiểm tra bên trong để tránh làm mất thông tin quan trọng', 'Rút dây chuột ra trước khi xoá', 'Tắt màn hình máy tính'],
    correctIndex: 1,
    explanation: 'Cần cân nhắc kĩ trước khi xoá thư mục vì xoá thư mục sẽ xoá toàn bộ tệp và thư mục con bên trong nó.'
  },

  // Bài 10: Bảo vệ thông tin khi dùng máy tính
  {
    id: 'th3-b10-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b10',
    topic: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Cách làm nào sau đây giúp bảo vệ thông tin cá nhân và gia đình khi dùng máy tính?',
    options: ['Gửi địa chỉ nhà và số điện thoại bố mẹ cho người lạ trên mạng', 'Nhận và mở mọi tệp lạ người không quen biết gửi đến', 'Giữ bí mật mật khẩu, không cung cấp tên, địa chỉ cho người lạ', 'Viết mật khẩu máy tính dán lên bảng tin công cộng'],
    correctIndex: 2,
    explanation: 'SGK Tin học 3 (Bài 10): Không cung cấp tên và địa chỉ cho người lạ, không gửi/nhận tệp từ người không quen biết, bảo vệ mật khẩu.'
  },
  {
    id: 'th3-b10-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b10',
    topic: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Ngoài việc trao đổi qua Internet, thông tin trong máy tính có thể được trao đổi nhờ vật nào sau đây?',
    options: ['Thiết bị lưu trữ như USB, thẻ nhớ', 'Bàn phím cơ', 'Tấm lót chuột', 'Màn hình máy tính'],
    correctIndex: 0,
    explanation: 'Thông tin trong máy tính có thể trao đổi qua Internet hoặc nhờ các thiết bị nhớ như USB, thẻ nhớ.'
  },
  {
    id: 'th3-b10-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b10',
    topic: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Thông tin nào dưới đây là thông tin cá nhân, gia đình cần được giữ gìn bảo mật?',
    options: ['Họ tên, ngày sinh, địa chỉ nhà, số điện thoại, mật khẩu', 'Tên các hành tinh trong Hệ Mặt Trời', 'Bảng cửu chương nhân 5', 'Lịch thi đấu bóng đá thế giới'],
    correctIndex: 0,
    explanation: 'Họ tên, địa chỉ, ngày sinh, số điện thoại, mật khẩu, thông tin ngân hàng là thông tin cá nhân và gia đình cần bảo vệ.'
  },

  // Bài 11: Bài trình chiếu của em
  {
    id: 'th3-b11-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b11',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trong phần mềm PowerPoint, để thêm một trang chiếu mới, em nháy chọn nút lệnh nào trên dải lệnh Home?',
    options: ['New Slide', 'Save As', 'Picture', 'Close'],
    correctIndex: 0,
    explanation: 'SGK Tin học 3 (Bài 11): Trong dải lệnh Home, nháy nút lệnh New Slide để thêm trang chiếu mới.'
  },
  {
    id: 'th3-b11-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b11',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Để chèn hình ảnh vào trang chiếu PowerPoint, em vào dải lệnh nào và chọn nút lệnh gì?',
    options: ['Dải lệnh Home → New Slide', 'Dải lệnh Insert → Picture', 'Bảng chọn File → Close', 'Dải lệnh View → Zoom'],
    correctIndex: 1,
    explanation: 'Vào dải lệnh Insert → chọn nút lệnh Picture → chọn tệp ảnh → nháy nút Insert.'
  },
  {
    id: 'th3-b11-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b11',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Phím tắt nào dùng để bắt đầu trình chiếu toàn màn hình và phím nào để thoát khỏi chế độ trình chiếu trong PowerPoint?',
    options: ['F5 để trình chiếu, Esc để thoát', 'Enter để trình chiếu, Space để thoát', 'Ctrl để trình chiếu, Shift để thoát', 'Backspace để trình chiếu, F1 để thoát'],
    correctIndex: 0,
    explanation: 'Nhấn phím F5 để trình chiếu toàn màn hình, dùng mũi tên trái/phải để chuyển trang và nhấn Esc để tắt trình chiếu.'
  },

  // Bài 12: Tìm hiểu về thế giới tự nhiên
  {
    id: 'th3-b12-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b12',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trong phần mềm Kids Games Learning Science, em có thể khám phá Hệ Mặt Trời ở mục nào?',
    options: ['Space Mission', 'Typing Practice', 'New Folder', 'Paint Brush'],
    correctIndex: 0,
    explanation: 'SGK Tin học 3 (Bài 12): Trong Kids Games Learning Science, mục Space Mission giúp em lắp tên lửa và tìm hiểu các hành tinh trong Hệ Mặt Trời.'
  },
  {
    id: 'th3-b12-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b12',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Theo phần mềm tìm hiểu thế giới tự nhiên ở Bài 12, thứ tự đúng 4 giai đoạn trong vòng đời của con bướm là gì?',
    options: ['Trứng → Sâu bướm → Con nhộng → Con bướm', 'Con bướm → Trứng → Con nhộng → Sâu bướm', 'Trứng → Con nhộng → Sâu bướm → Con bướm', 'Sâu bướm → Trứng → Con bướm → Con nhộng'],
    correctIndex: 0,
    explanation: 'Vòng đời của bướm gồm 4 giai đoạn theo thứ tự: Eggs (Trứng) → Caterpillar (Sâu bướm) → Pupa (Con nhộng) → Butterfly (Con bướm).'
  },
  {
    id: 'th3-b12-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b12',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Hành tinh nào trong Hệ Mặt Trời được giới thiệu là hành tinh sáng nhất và nóng nhất?',
    options: ['Trái Đất', 'Kim tinh (Venus)', 'Hải Vương tinh', 'Thổ tinh'],
    correctIndex: 1,
    explanation: 'SGK Tin học 3 (Bài 12): Quan sát hành tinh trong Space Mission cho biết Kim tinh là hành tinh sáng nhất và nóng nhất.'
  },

  // Bài 13: Luyện tập sử dụng chuột
  {
    id: 'th3-b13-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b13',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Phần mềm luyện tập sử dụng chuột Basic Mouse Skills gồm mấy mức (Stage) luyện tập?',
    options: ['3 mức', '4 mức', '5 mức', '10 mức'],
    correctIndex: 2,
    explanation: 'SGK Tin học 3 (Bài 13): Basic Mouse Skills có 5 mức: Di chuyển chuột, Nháy chuột, Nháy đúp chuột, Nháy nút phải chuột và Kéo thả chuột.'
  },
  {
    id: 'th3-b13-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b13',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trong phần mềm Basic Mouse Skills, các phím tắt N, F2 và Q lần lượt có tác dụng gì?',
    options: ['Chuyển mức tiếp theo, Luyện lại từ đầu, Kết thúc', 'Lưu bài, Mở bài, Xoá bài', 'Nháy trái, Nháy phải, Kéo thả', 'Tăng điểm, Giảm điểm, Tạm dừng'],
    correctIndex: 0,
    explanation: 'Trong Basic Mouse Skills: phím N chuyển sang mức tiếp theo, F2 luyện tập lại từ đầu, Q kết thúc luyện tập.'
  },
  {
    id: 'th3-b13-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b13',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Khi mở bài trình chiếu PowerPoint, muốn chuyển nhanh tới trang chiếu trước hoặc sau bằng chuột, em dùng bộ phận nào của chuột?',
    options: ['Nút cuộn chuột (lăn tiến/lùi)', 'Dây chuột', 'Đáy chuột', 'Đèn quang ở dưới chuột'],
    correctIndex: 0,
    explanation: 'Đưa con trỏ vào vùng soạn thảo và lăn nút cuộn tiến/lùi để di chuyển tới trang chiếu trước/sau.'
  },

  // Bài 14: Em thực hiện công việc như thế nào?
  {
    id: 'th3-b14-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b14',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Vì sao khi gặp một công việc lớn, ta nên chia thành những việc nhỏ hơn?',
    options: ['Để dễ hiểu, dễ thực hiện theo từng bước và đạt kết quả tốt hơn', 'Để kéo dài thời gian lâu hơn', 'Để bỏ bớt một nửa công việc', 'Vì không thể làm hết một mình'],
    correctIndex: 0,
    explanation: 'SGK Tin học 3 (Bài 14): Chia một việc thành những việc nhỏ giúp chúng ta dễ hiểu và dễ thực hiện; các bước cần sắp xếp theo thứ tự nhất định.'
  },
  {
    id: 'th3-b14-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b14',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trong các bước đánh răng buổi sáng, bước nào cần làm TRƯỚC bước "Chải răng"?',
    options: ['Súc miệng sạch bọt', 'Rửa sạch bàn chải và cất đi', 'Lấy kem đánh răng lên bàn chải', 'Lau khô mặt'],
    correctIndex: 2,
    explanation: 'Các bước đánh răng đúng thứ tự: 1. Chuẩn bị → 2. Lấy kem đánh răng → 3. Chải răng → 4. Súc miệng → 5. Rửa sạch bàn chải.'
  },
  {
    id: 'th3-b14-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b14',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Để điều khiển chú rô-bốt đi thẳng 2 ô rồi rẽ sang bên phải, em cần dùng dãy lệnh nào?',
    options: ['Tiến 1 ô → Tiến 1 ô → Quay phải', 'Quay phải → Tiến 1 ô', 'Quay trái → Tiến 1 ô → Tiến 1 ô', 'Quay phải → Quay phải → Tiến 1 ô'],
    correctIndex: 0,
    explanation: 'Rô-bốt thực hiện từng lệnh theo đúng thứ tự: Tiến 1 ô, Tiến 1 ô, rồi Quay phải.'
  },

  // Bài 15: Công việc được thực hiện theo điều kiện
  {
    id: 'th3-b15-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b15',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Cách diễn đạt một công việc được thực hiện theo điều kiện có dạng như thế nào?',
    options: ['Nếu <điều kiện xảy ra> thì <thực hiện việc>', 'Làm trước rồi mới xem điều kiện', 'Khi nào thích thì làm', 'Vừa làm vừa bỏ qua điều kiện'],
    correctIndex: 0,
    explanation: 'SGK Tin học 3 (Bài 15): Cấu trúc điều kiện được diễn đạt là: Nếu <điều kiện xảy ra> thì <thực hiện việc>.'
  },
  {
    id: 'th3-b15-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b15',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Trong câu "Nếu trời không mưa thì Khoa sẽ đi đá bóng", bộ phận nào là ĐIỀU KIỆN?',
    options: ['Khoa sẽ đi đá bóng', 'Trời không mưa', 'Quả bóng đá', 'Khoa ở nhà'],
    correctIndex: 1,
    explanation: '"Trời không mưa" là điều kiện; "Khoa sẽ đi đá bóng" là công việc được thực hiện khi điều kiện xảy ra.'
  },
  {
    id: 'th3-b15-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b15',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trong các tình huống khẩn cấp ở Bài 15, số điện thoại nào dùng để gọi cứu hoả (báo cháy) và số nào gọi cấp cứu y tế?',
    options: ['114 gọi cứu hoả, 115 gọi cấp cứu y tế', '113 gọi cứu hoả, 111 gọi cấp cứu y tế', '112 gọi cứu hoả, 114 gọi cấp cứu y tế', '115 gọi cứu hoả, 113 gọi cấp cứu y tế'],
    correctIndex: 0,
    explanation: 'Các số khẩn cấp cần nhớ: 111 (Bảo vệ trẻ em), 112 (Tìm kiếm cứu nạn), 113 (Công an), 114 (Cứu hoả), 115 (Cấp cứu y tế).'
  },

  // Bài 16: Công việc của em và sự trợ giúp của máy tính
  {
    id: 'th3-b16-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b16',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trước khi bắt đầu thực hiện một công việc (như làm bài trình chiếu kế hoạch trồng hoa), trước tiên em cần xác định điều gì?',
    options: ['Xác định những gì đã có và kết quả cần đạt được', 'Mua ngay máy tính mới', 'Bỏ qua bước lên ý tưởng', 'Làm xong mới nghĩ xem cần đạt kết quả gì'],
    correctIndex: 0,
    explanation: 'SGK Tin học 3 (Bài 16): Để thực hiện tốt một việc, trước tiên cần xác định những gì đã có và kết quả cần đạt được.'
  },
  {
    id: 'th3-b16-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b16',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Khi làm dự án bài trình chiếu "Kế hoạch trồng hoa trước cửa lớp", 4 việc nhỏ cần làm theo thứ tự hợp lí là gì?',
    options: ['Lên ý tưởng → Chuẩn bị nội dung → Tạo bài trình chiếu trên máy tính → Hoàn thiện sản phẩm', 'Hoàn thiện sản phẩm → Lên ý tưởng → Tạo bài trình chiếu → Chuẩn bị nội dung', 'Tạo bài trình chiếu → Xoá tệp → Lên ý tưởng', 'Chỉ cần gõ chữ rồi tắt máy'],
    correctIndex: 0,
    explanation: 'Dự án chia thành 4 việc nhỏ tuần tự: Lên ý tưởng → Chuẩn bị nội dung → Tạo bài trình chiếu → Hoàn thiện sản phẩm.'
  },
  {
    id: 'th3-b16-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-b16',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trong 4 việc nhỏ để tạo bài trình chiếu kế hoạch trồng hoa, việc nào được thực hiện trực tiếp với sự trợ giúp của máy tính?',
    options: ['Tạo bài trình chiếu, chèn ảnh minh hoạ, chỉnh sửa bố cục và lưu tệp', 'Tưới nước cho chậu hoa thật', 'Đào đất ngoài vườn trường', 'Quét sân trường'],
    correctIndex: 0,
    explanation: 'Công việc lớn chia thành những việc nhỏ, trong đó các bước tạo bài trình chiếu, chèn ảnh, hoàn thiện và lưu tệp được thực hiện trên máy tính.'
  },

  // === CÂU HỎI NÂNG CAO TIN HỌC 3 (Đấu trường Trạng Nguyên) ===
  {
    id: 'th3-adv-1', subject: 'tin-hoc', grade: 3, lessonId: 'th3-adv',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Em đang luyện gõ 10 ngón bằng phần mềm Kiran\'s Typing Tutor và muốn luyện gõ các phím ở hàng phím trên (QWERTY...). Em chọn bài tập nào trong mục Course?',
    options: ['HomeKeys-Qwerty', 'UpperKeys-Qwerty', 'LowerKeys-Qwerty', 'NumericKeys-Qwerty'],
    correctIndex: 1,
    explanation: 'Trong Kiran\'s Typing Tutor: HomeKeys (hàng cơ sở), UpperKeys (hàng phím trên), LowerKeys (hàng dưới), NumericKeys (hàng số).'
  },
  {
    id: 'th3-adv-2', subject: 'tin-hoc', grade: 3, lessonId: 'th3-adv',
    topic: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Trong ổ đĩa D: có thư mục HocTap chứa 2 thư mục con là Toan và TinHoc. Nếu em xoá thư mục HocTap thì điều gì xảy ra?',
    options: ['Chỉ xoá vỏ thư mục HocTap, thư mục Toan và TinHoc vẫn còn nguyên', 'Cả thư mục HocTap và toàn bộ thư mục con Toan, TinHoc bên trong đều bị xoá', 'Máy tính sẽ tự động chuyển Toan sang ổ C:', 'Không thể xoá được thư mục chứa thư mục con'],
    correctIndex: 1,
    explanation: 'Theo cấu trúc cây thư mục, khi xoá thư mục cha thì toàn bộ tệp và thư mục con bên trong nó cũng bị xoá theo.'
  },
  {
    id: 'th3-adv-3', subject: 'tin-hoc', grade: 3, lessonId: 'th3-adv',
    topic: 'Chủ đề 5. Ứng dụng tin học', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Trong PowerPoint, để thay đổi kích thước một hình ảnh đã chèn mà không làm méo hình, em kéo thả vị trí nào của khung ảnh?',
    options: ['Đặt con trỏ vào nút tròn ở góc (hiện mũi tên 2 chiều) rồi kéo thả', 'Đặt con trỏ vào giữa hình ảnh (hiện mũi tên 4 chiều) rồi kéo thả', 'Nhấn phím Delete trên bàn phím', 'Nháy đúp vào nút Start'],
    correctIndex: 0,
    explanation: 'Khi chọn ảnh hiện 8 nút tròn: kéo nút tròn ở 4 góc để thay đổi kích thước đều; kéo khi hiện mũi tên 4 chiều là để di chuyển vị trí ảnh.'
  },
  {
    id: 'th3-adv-4', subject: 'tin-hoc', grade: 3, lessonId: 'th3-adv',
    topic: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', difficulty: 'Khó', isAdvanced: true, points: 200,
    question: '[Nâng cao] Một chú rô-bốt đang hướng về phía Bắc. Chú thực hiện dãy lệnh: Quay phải → Tiến 1 ô → Quay phải → Tiến 1 ô. Lúc này mặt rô-bốt đang hướng về phía nào?',
    options: ['Phía Bắc', 'Phía Đông', 'Phía Nam', 'Phía Tây'],
    correctIndex: 2,
    explanation: 'Ban đầu hướng Bắc → Quay phải lần 1 thành hướng Đông → Quay phải lần 2 thành hướng Nam!'
  },
  {
    id: 'th3-adv-5', subject: 'tin-hoc', grade: 3, lessonId: 'th3-adv',
    topic: 'Chủ đề 1. Máy tính và em', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Quan sát quá trình: "Em nhìn thấy đèn giao thông chuyển sang màu đỏ → Bộ não suy nghĩ phải dừng lại → Em dừng xe trước vạch". Bước "nhìn thấy đèn đỏ" thuộc khâu nào?',
    options: ['Thu nhận thông tin (dạng hình ảnh)', 'Xử lí thông tin', 'Ra quyết định hành động', 'Lưu trữ vào ổ đĩa'],
    correctIndex: 0,
    explanation: 'Quá trình xử lí thông tin của con người gồm 3 khâu: Thu nhận thông tin (mắt nhìn đèn đỏ) → Xử lí thông tin (bộ não) → Quyết định (dừng xe).'
  },
  {
    id: 'th3-adv-6', subject: 'tin-hoc', grade: 3, lessonId: 'th3-adv',
    topic: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] Một người lạ trên mạng nhắn tin nói: "Cháu vừa trúng thưởng máy tính bảng, hãy gửi ảnh thẻ học sinh, địa chỉ nhà và mật khẩu tài khoản của bố mẹ để chú gửi quà". Em cần xử lí thế nào?',
    options: ['Gửi ngay vì sắp được quà miễn phí', 'Chỉ gửi địa chỉ nhà, không gửi mật khẩu', 'Không cung cấp bất kì thông tin cá nhân nào, không bấm link lạ và báo ngay cho bố mẹ/thầy cô', 'Gửi số điện thoại của bạn thân để nhận hộ'],
    correctIndex: 2,
    explanation: 'Đây là dấu hiệu lừa đảo chiếm đoạt thông tin cá nhân. Tuyệt đối không cung cấp thông tin cá nhân/gia đình và báo ngay cho người lớn.'
  },
];
