// SGK Công nghệ 3 — Bộ sách Kết nối tri thức với cuộc sống (NXB Giáo dục Việt Nam)
export const CONG_NGHE_3_LESSONS = [
  { id: 'cn3-b01', number: 1, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 1: Tự nhiên và công nghệ', theme: 'garden' },
  { id: 'cn3-b02', number: 2, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 2: Sử dụng đèn học', theme: 'workshop' },
  { id: 'cn3-b03', number: 3, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 3: Sử dụng quạt điện', theme: 'workshop' },
  { id: 'cn3-b04', number: 4, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 4: Sử dụng máy thu thanh', theme: 'cyber' },
  { id: 'cn3-b05', number: 5, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 5: Sử dụng máy thu hình', theme: 'cyber' },
  { id: 'cn3-b06', number: 6, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 6: An toàn với môi trường công nghệ trong gia đình', theme: 'lava' },
  { id: 'cn3-b07', number: 7, topic: 'Phần 2. Thủ công kĩ thuật', title: 'Bài 7: Dụng cụ và vật liệu làm thủ công', theme: 'workshop' },
  { id: 'cn3-b08', number: 8, topic: 'Phần 2. Thủ công kĩ thuật', title: 'Bài 8: Làm đồ dùng học tập', theme: 'grass' },
  { id: 'cn3-b09', number: 9, topic: 'Phần 2. Thủ công kĩ thuật', title: 'Bài 9: Làm biển báo giao thông', theme: 'workshop' },
  { id: 'cn3-b10', number: 10, topic: 'Phần 2. Thủ công kĩ thuật', title: 'Bài 10: Làm đồ chơi', theme: 'garden' },
];

export const CONG_NGHE_3_QUESTIONS = [
  // Bài 1: Tự nhiên và công nghệ
  {
    id: 'cn3-b01-1', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b01',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Thế nào là "Sản phẩm công nghệ"?',
    options: ['Là sản phẩm do con người làm ra để phục vụ cuộc sống', 'Là vật có sẵn trong tự nhiên như đất, nước, cây cối', 'Chỉ là điện thoại và máy tính', 'Là động vật hoang dã'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 1): Sản phẩm công nghệ là sản phẩm do con người làm ra để phục vụ cuộc sống; đối tượng tự nhiên có sẵn trong tự nhiên.'
  },
  {
    id: 'cn3-b01-2', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b01',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trong các đối tượng sau, đối tượng nào là ĐỐI TƯỢNG TỰ NHIÊN (không phải sản phẩm công nghệ)?',
    options: ['Nón lá, đèn học, quạt điện', 'Cây xanh, hòn đá, dòng suối', 'Ti vi, tủ lạnh, máy thu thanh', 'Chiếc xe đạp và quyển vở'],
    correctIndex: 1,
    explanation: 'Cây xanh, hòn đá, đất, nước, động vật là đối tượng tự nhiên có sẵn, không phải do con người làm ra.'
  },
  {
    id: 'cn3-b01-3', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b01',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Việc làm nào giúp giữ gìn sản phẩm công nghệ trong gia đình luôn bền đẹp và an toàn?',
    options: ['Đá bóng trong nhà làm va đập vào ti vi, tủ lạnh', 'Thường xuyên lau chùi, vệ sinh đúng cách và sử dụng cẩn thận', 'Vẽ bậy lên đồ dùng điện', 'Để đồ điện ngoài trời mưa'],
    correctIndex: 1,
    explanation: 'Giữ gìn sản phẩm công nghệ bằng cách dùng đúng cách, tránh va đập và vệ sinh thường xuyên.'
  },

  // Bài 2: Sử dụng đèn học
  {
    id: 'cn3-b02-1', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b02',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trên chiếc đèn học, bộ phận CHỤP ĐÈN có tác dụng gì?',
    options: ['Bảo vệ bóng đèn, tập trung ánh sáng và chống mỏi mắt', 'Nối đèn với ổ cắm điện', 'Giữ cho đèn đứng vững trên bàn', 'Bật và tắt nguồn điện'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 2): Chụp đèn bảo vệ bóng đèn, tập trung ánh sáng và chống mỏi mắt; Đế đèn giữ đèn đứng vững; Thân đèn chỉnh hướng chiếu sáng.'
  },
  {
    id: 'cn3-b02-2', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b02',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Thứ tự đúng của 4 bước sử dụng đèn học là gì?',
    options: ['(1) Đặt đèn ở vị trí phù hợp → (2) Bật đèn → (3) Điều chỉnh độ cao, độ sáng, hướng chiếu sáng → (4) Tắt đèn khi không dùng', 'Bật đèn → Tắt đèn → Đặt đèn', 'Điều chỉnh bóng đèn đang nóng → Cắm điện', 'Để đèn chiếu thẳng vào mắt rồi mới đọc sách'],
    correctIndex: 0,
    explanation: '4 bước sử dụng đèn học: Đặt đúng vị trí → Bật đèn → Điều chỉnh độ cao/sáng/hướng → Tắt đèn khi không sử dụng.'
  },
  {
    id: 'cn3-b02-3', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b02',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Khi thấy ánh sáng đèn học nhấp nháy hoặc không sáng rõ, em nên làm gì?',
    options: ['Tự tháo bóng đèn ra sửa khi đang cắm điện', 'Sờ tay vào bóng đèn đang sáng xem có nóng không', 'Nói ngay với người lớn trong gia đình để kiểm tra, đảm bảo an toàn', 'Cố gắng ngồi học tiếp dưới ánh đèn nhấp nháy'],
    correctIndex: 2,
    explanation: 'SGK Công nghệ 3 (Bài 2): Khi ánh sáng đèn học nhấp nháy hoặc không sáng rõ, cần báo với người lớn để đảm bảo an toàn và bảo vệ mắt.'
  },

  // Bài 3: Sử dụng quạt điện
  {
    id: 'cn3-b03-1', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b03',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trên chiếc quạt điện, bộ phận nào giúp THAY ĐỔI HƯỚNG GIÓ quay qua lại?',
    options: ['Tuốc năng (bộ phận điều khiển hướng gió)', 'Đế quạt', 'Dây nguồn', 'Lồng quạt'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 3): Tuốc năng dùng để thay đổi hướng gió; Lồng quạt bảo vệ cánh quạt và an toàn cho người dùng; Cánh quạt tạo ra gió.'
  },
  {
    id: 'cn3-b03-2', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b03',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Khi đang sử dụng, nếu quạt điện phát ra tiếng kêu khác thường hoặc bị rung lắc mạnh, em cần làm gì?',
    options: ['Nhanh chóng tắt quạt và báo với người lớn để đảm bảo an toàn', 'Cho ngón tay vào lồng quạt giữ cánh lại', 'Tăng tốc độ quạt lên số lớn nhất', 'Đặt quạt lên ghế cao hơn'],
    correctIndex: 0,
    explanation: 'Khi quạt kêu lạ hoặc rung lắc, phải nhanh chóng tắt quạt và báo người lớn kiểm tra.'
  },
  {
    id: 'cn3-b03-3', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b03',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Hành động nào sau đây là MẤT AN TOÀN khi sử dụng quạt điện?',
    options: ['Đặt quạt trên mặt sàn bằng phẳng, chắc chắn', 'Tắt quạt khi ra khỏi phòng', 'Đưa ngón tay vào lồng quạt đang quay hoặc giật dây nguồn để tắt quạt', 'Chỉnh tốc độ gió vừa phải'],
    correctIndex: 2,
    explanation: 'Không đặt quạt chênh vênh, không ngồi sát quạt, không thò tay vào lồng quạt đang quay và không giật dây nguồn để tắt.'
  },

  // Bài 4: Sử dụng máy thu thanh
  {
    id: 'cn3-b04-1', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b04',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Máy thu thanh (ra đi ô) và Đài phát thanh có mối quan hệ như thế nào?',
    options: ['Đài phát thanh sản xuất và phát tín hiệu truyền thanh qua ăng ten; Máy thu thanh thu tín hiệu đó và phát âm thanh ra loa', 'Máy thu thanh tự sản xuất chương trình không cần đài phát thanh', 'Đài phát thanh là chiếc loa nhỏ cầm tay', 'Hai thiết bị không liên quan nhau'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 4): Đài phát thanh sản xuất và phát tín hiệu qua ăng ten; máy thu thanh thu tín hiệu qua ăng ten và phát ra loa.'
  },
  {
    id: 'cn3-b04-2', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b04',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Khi đang nghe máy thu thanh (ra đi ô) mà thấy âm thanh bị ù, nghe không rõ, em nên làm gì?',
    options: ['Điều chỉnh ăng ten hoặc chọn vị trí đặt máy thu thanh phù hợp để thu tín hiệu tốt hơn', 'Đập mạnh vào máy thu thanh', 'Vặn âm lượng lên mức to hết cỡ', 'Bỏ máy vào nước rửa sạch'],
    correctIndex: 0,
    explanation: 'Khi âm thanh bị ù hoặc nhiễu, cần điều chỉnh hướng ăng ten hoặc đổi vị trí đặt máy thu thanh.'
  },
  {
    id: 'cn3-b04-3', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b04',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Đài Tiếng nói Việt Nam (viết tắt là VOV) được thành lập vào thời gian nào?',
    options: ['Tháng 9 năm 1945', 'Tháng 5 năm 1990', 'Tháng 1 năm 2010', 'Tháng 12 năm 2000'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 4): Đài Tiếng nói Việt Nam (VOV) thành lập tháng 9/1945, có nhiều chương trình bổ ích cho thiếu nhi.'
  },

  // Bài 5: Sử dụng máy thu hình
  {
    id: 'cn3-b05-1', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b05',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Máy thu hình (ti vi) nhận tín hiệu từ Đài truyền hình và phát ra cái gì cho người xem?',
    options: ['Phát hình ảnh trên màn hình và âm thanh ra loa', 'Chỉ phát âm thanh không có hình ảnh', 'Chỉ tạo ra gió mát', 'Chỉ phát ánh sáng học bài'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 5): Ti vi thu tín hiệu truyền hình (qua ăng ten hoặc cáp truyền hình), phát hình ảnh trên màn hình và âm thanh ra loa.'
  },
  {
    id: 'cn3-b05-2', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b05',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Tư thế và vị trí ngồi xem ti vi đúng cách để bảo vệ mắt là gì?',
    options: ['Ngồi chính diện với màn hình ti vi và giữ khoảng cách an toàn theo khuyến cáo của nhà sản xuất', 'Ngồi sát màn hình nhất có thể', 'Nằm nghiêng lệch hẳn sang một bên để xem', 'Xem ti vi liên tục nhiều giờ trong phòng tối đen'],
    correctIndex: 0,
    explanation: 'Khi xem ti vi cần ngồi chính diện màn hình, giữ khoảng cách an toàn, không xem quá lâu hoặc quá khuya.'
  },
  {
    id: 'cn3-b05-3', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b05',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trên điều khiển từ xa của ti vi, các nút nào dùng để tăng/giảm âm lượng và chuyển kênh?',
    options: ['Nút (+/-) âm lượng để chỉnh tiếng; phím số hoặc nút P để chọn kênh', 'Chỉ có duy nhất nút ON/OFF', 'Nút TUNING và BAND', 'Phím Space và Enter'],
    correctIndex: 0,
    explanation: 'Trên điều khiển ti vi: ON/OFF bật/tắt, nút âm lượng (+/-) tăng giảm tiếng, phím số hoặc nút P để chọn kênh.'
  },

  // Bài 6: An toàn với môi trường công nghệ trong gia đình
  {
    id: 'cn3-b06-1', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b06',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Để sử dụng điều hoà nhiệt độ vừa đảm bảo sức khoẻ vừa tiết kiệm điện năng, nên chỉnh mức nhiệt độ trong khoảng nào?',
    options: ['Từ 16 °C đến 18 °C', 'Từ 26 °C đến 28 °C', 'Từ 32 °C đến 35 °C', 'Dưới 15 °C'],
    correctIndex: 1,
    explanation: 'SGK Công nghệ 3 (Bài 6): Nên chỉnh mức nhiệt độ điều hoà từ 26 °C đến 28 °C, đóng tủ lạnh ngay sau khi lấy đồ và không cắm quá nhiều thiết bị chung một ổ cắm.'
  },
  {
    id: 'cn3-b06-2', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b06',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Khi phát hiện có cháy và nhiều khói trong phòng, em cần xử lí như thế nào để đảm bảo an toàn?',
    options: ['Lấy khăn che miệng, mũi, cúi khom người di chuyển nhanh ra khỏi phòng và gọi số 114', 'Trốn vào trong tủ quần áo đóng kín cửa', 'Đứng thẳng người chạy ngược vào đám khói', 'Gọi số 111 để hỏi bài'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 6): Khi có khói cháy, dùng khăn che mũi miệng, cúi khom người thoát ra ngoài và gọi 114 (cứu hoả).'
  },
  {
    id: 'cn3-b06-3', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b06',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Nếu chẳng may bị bỏng nhẹ do chạm vào vật nóng, việc sơ cứu đầu tiên em cần làm là gì?',
    options: ['Rửa vết bỏng bằng nước nguội sạch rồi băng nhẹ bằng bông, băng gạc (nếu nặng gọi 115)', 'Bôi nước mắm hoặc kem đánh răng ngay lên vết bỏng', 'Chườm cục đá lạnh trực tiếp', 'Không làm gì cả'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 6): Khi bị bỏng, rửa vết bỏng bằng nước nguội sạch, dùng bông băng gạc băng vết bỏng và báo người lớn/gọi 115 nếu nặng.'
  },

  // Bài 7: Dụng cụ và vật liệu làm thủ công
  {
    id: 'cn3-b07-1', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b07',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trong các thứ sau đây, nhóm nào toàn là DỤNG CỤ làm thủ công?',
    options: ['Kéo, thước kẻ, com pa, bút chì, bút màu', 'Giấy màu, hồ dán, đất nặn, ống hút giấy', 'Băng dính, que gỗ, tấm pho-mếch', 'Len sợi, giấy bìa, lá cây'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 7): Dụng cụ gồm kéo, thước kẻ, com pa, bút chì, bút màu; Vật liệu gồm giấy màu, bìa, hồ dán, pho-mếch, đất nặn...'
  },
  {
    id: 'cn3-b07-2', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b07',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Khi lựa chọn vật liệu và dụng cụ làm thủ công, em cần tuân thủ nguyên tắc nào?',
    options: ['Chọn vật liệu an toàn, không độc hại, tận dụng vật liệu tái chế; chọn dụng cụ vừa tay cầm, hạn chế đầu sắc nhọn và cất gọn sau khi dùng', 'Chọn kéo thật to và sắc để cắt cho nhanh', 'Vừa dùng kéo vừa đùa nghịch với bạn', 'Bôi thật nhiều hồ dán cho ướt đẫm giấy'],
    correctIndex: 0,
    explanation: 'Cần chọn vật liệu an toàn/tái chế, dụng cụ vừa tay cầm, tập trung khi thao tác và cất vào hộp/bao đựng nơi an toàn.'
  },
  {
    id: 'cn3-b07-3', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b07',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Vật liệu "Pho-mếch (Formex)" thường được dùng trong thủ công kĩ thuật lớp 3 là gì?',
    options: ['Một loại bìa cứng nhẹ, dễ cắt tạo hình và không thấm nước', 'Một loại keo dán dạng lỏng', 'Một loại kéo bằng sắt', 'Một loại đất sét ướt'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 7 & Bảng thuật ngữ): Pho-mếch là một loại bìa cứng dùng làm mô hình thủ công.'
  },

  // Bài 8: Làm đồ dùng học tập
  {
    id: 'cn3-b08-1', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b08',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trong bài thực hành làm thước kẻ bằng giấy bìa (Bài 8), kích thước chuẩn của chiếc thước mẫu là bao nhiêu?',
    options: ['Chiều dài 17 cm, chiều rộng 4 cm (chia 16 vạch từ 0 đến 15 cm)', 'Chiều dài 50 cm, chiều rộng 10 cm', 'Chiều dài 5 cm, chiều rộng 5 cm', 'Chiều dài 30 cm, chiều rộng 1 cm'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 8): Thước kẻ mẫu có chiều dài 17 cm, chiều rộng 4 cm, chia 16 vạch dài cách đều 1 cm đánh số từ 0 đến 15.'
  },
  {
    id: 'cn3-b08-2', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b08',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Vì sao ở Bước 2 làm thước kẻ thủ công, ta dán tờ giấy màu hồng vừa cắt lên tấm giấy bìa cứng?',
    options: ['Để tạo khung thước cứng cáp, thẳng và chắc chắn khi kẻ', 'Để chiếc thước mềm hơn', 'Để thước dài thêm gấp đôi', 'Để không cần chia vạch số nữa'],
    correctIndex: 0,
    explanation: 'Giấy màu mỏng nên cần dán lên giấy bìa làm khung giúp chiếc thước thẳng và chắc chắn.'
  },
  {
    id: 'cn3-b08-3', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b08',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Bốn tiêu chí để đánh giá sản phẩm thước kẻ tự làm ở Bài 8 gồm những gì?',
    options: ['Thước thẳng, Đúng kích thước, Chắc chắn, Vạch chia số đều nhau', 'Càng nặng càng tốt', 'Chỉ cần có nhiều màu sắc', 'Không cần vạch chia số'],
    correctIndex: 0,
    explanation: '4 tiêu chí đánh giá thước kẻ: Thước thẳng, Đúng kích thước, Chắc chắn, Vạch chia số đều nhau.'
  },

  // Bài 9: Làm biển báo giao thông
  {
    id: 'cn3-b09-1', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b09',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Biển báo hình tròn nền đỏ, ở giữa có vạch ngang màu trắng là biển báo gì?',
    options: ['Biển báo Cấm đi ngược chiều (thuộc nhóm Biển báo cấm)', 'Biển báo Bến xe buýt (Biển chỉ dẫn)', 'Biển báo Giao nhau với đường sắt (Biển nguy hiểm)', 'Biển báo Cấm xe đạp'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 9): Biển tròn nền đỏ có gạch ngang trắng ở giữa là Biển báo cấm đi ngược chiều.'
  },
  {
    id: 'cn3-b09-2', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b09',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trong mô hình biển báo cấm đi ngược chiều ở Bài 9, biển báo hình tròn có đường kính 6 cm. Vậy khi quay com pa vẽ đường tròn, em cần mở độ dài bán kính bao nhiêu?',
    options: ['3 cm', '6 cm', '12 cm', '1 cm'],
    correctIndex: 0,
    explanation: 'Đường kính 6 cm thì bán kính bằng một nửa đường kính = 6 ÷ 2 = 3 cm.'
  },
  {
    id: 'cn3-b09-3', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b09',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Nhóm biển báo giao thông nào thường có hình tam giác đều, viền đỏ, nền vàng?',
    options: ['Biển báo nguy hiểm (như Đi chậm, Giao nhau với đường sắt có rào chắn)', 'Biển báo cấm', 'Biển chỉ dẫn', 'Biển quảng cáo'],
    correctIndex: 0,
    explanation: 'Biển báo nguy hiểm có hình tam giác đều, viền đỏ, nền màu vàng (Bài 9).'
  },

  // Bài 10: Làm đồ chơi
  {
    id: 'cn3-b10-1', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b10',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Thông điệp "4Đ" giúp em chơi đồ chơi an toàn là gì?',
    options: ['Đúng lúc – Đúng chỗ – Đúng thời lượng – Đúng cách', 'Đắt tiền – Đẹp mắt – Đông người – Độc lạ', 'Đứng yên – Đọc to – Đi nhanh – Đập mạnh', 'Đủ màu – Đủ lớn – Đủ nặng – Đủ sáng'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 10): Thông điệp 4Đ khi chơi đồ chơi an toàn là Đúng lúc – Đúng chỗ – Đúng thời lượng – Đúng cách.'
  },
  {
    id: 'cn3-b10-2', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b10',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Khi làm xe đồ chơi bằng pho-mếch (Bài 10), vì sao người ta luồn que tre (dài 18 cm) vào bên trong ống hút giấy (dài 14 cm) rồi mới dán ống hút vào thân xe?',
    options: ['Để trục que tre và bánh xe có thể quay trơn tru mà không bị băng dính dán chặt vào trục', 'Để chiếc xe không chạy được nữa', 'Để làm bánh xe vuông hơn', 'Chỉ để trang trí cho đẹp'],
    correctIndex: 0,
    explanation: 'Ống hút giấy đóng vai trò ổ trục bọc ngoài que tre; băng dính dán cố định ống hút vào thân xe để que tre bên trong quay tự do giúp xe lăn bánh.'
  },
  {
    id: 'cn3-b10-3', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-b10',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Hành động nào sau đây VI PHẠM thông điệp 4Đ khi chơi đồ chơi?',
    options: ['Thả diều gần đường dây điện cao thế hoặc chơi ô tô điều khiển dưới trời mưa ngập nước', 'Chơi cờ vua cùng bạn vào giờ ra chơi', 'Cất gọn đồ chơi sau khi chơi xong', 'Chơi lắp ráp đúng thời gian quy định'],
    correctIndex: 0,
    explanation: 'Thả diều gần đường dây điện hoặc chơi đồ chơi dùng điện nơi ẩm ướt cực kì nguy hiểm (vi phạm Đúng chỗ, Đúng cách).'
  },

  // === CÂU HỎI NÂNG CAO CÔNG NGHỆ 3 ===
  {
    id: 'cn3-adv-1', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-adv',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Năm 2009, kĩ sư người Anh Giêm Đai-sơn (James Dyson) đã chế tạo ra loại quạt đặc biệt nào rất an toàn cho trẻ nhỏ và dễ vệ sinh?',
    options: ['Quạt không cánh (động cơ và cánh quạt nhỏ giấu kín bên trong thân quạt)', 'Quạt trần 10 cánh bằng sắt', 'Quạt hơi nước khổng lồ', 'Quạt nan bằng giấy'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 3 - Thông tin mở rộng): Kĩ sư James Dyson chế tạo "quạt không cánh" năm 2009.'
  },
  {
    id: 'cn3-adv-2', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-adv',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Nếu thấy một người bị điện giật trong nhà, hành động ĐẦU TIÊN và quan trọng nhất để cứu người mà không bị giật theo là gì?',
    options: ['Lập tức chạy lại ôm chặt nạn nhân kéo ra', 'Ngắt nguồn điện ngay (tắt cầu dao/aptomat hoặc dùng vật khô cách điện tách dây điện) rồi gọi cấp cứu 115', 'Tạt một xô nước vào người bị điện giật', 'Chỉ đứng nhìn không gọi ai'],
    correctIndex: 1,
    explanation: 'SGK Công nghệ 3 (Bài 6): Khi có sự cố điện giật phải ngắt các nguồn điện trước, tuyệt đối không chạm tay trần hay tạt nước, sau đó gọi 115.'
  },
  {
    id: 'cn3-adv-3', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-adv',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] Khi tính toán chi phí làm xe đồ chơi (Bài 10), thứ tự 4 bước tính chi phí đúng là gì?',
    options: ['Liệt kê tên & số lượng vật liệu → Tìm giá tiền từng loại → Tính tiền mua từng loại theo số lượng → Tính tổng số tiền tất cả', 'Tính tổng tiền trước rồi mới liệt kê vật liệu', 'Mua xong hết rồi mới hỏi giá tiền', 'Chỉ tính tiền 1 vật liệu đắt nhất'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 10): 4 bước tính chi phí: Liệt kê tên & số lượng → Tìm đơn giá → Tính thành tiền từng loại → Cộng tổng số tiền.'
  },
  {
    id: 'cn3-adv-4', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-adv',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Theo mục thông tin mở rộng Bài 9, biển báo giao thông đường bộ đầu tiên trên thế giới xuất hiện ở đâu cách đây hơn 2.000 năm?',
    options: ['Ở Rô-ma (Roma) — các cột trụ ghi khoảng cách đến Nghị viện Rô-ma', 'Ở Mỹ vào năm 1990', 'Ở Nhật Bản vào năm 2005', 'Ở Úc vào năm 1950'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 9): Biển báo giao thông đường bộ đầu tiên xuất hiện ở Rô-ma cách đây hơn 2.000 năm.'
  },
  {
    id: 'cn3-adv-5', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-adv',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Buổi phát sóng thử nghiệm đầu tiên của Đài Truyền hình Việt Nam diễn ra vào ngày nào?',
    options: ['Ngày 7 tháng 9 năm 1970', 'Ngày 2 tháng 9 năm 1945', 'Ngày 1 tháng 1 năm 2000', 'Ngày 30 tháng 4 năm 1985'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 5): Ngày 7/9/1970 diễn ra buổi phát sóng thử nghiệm đầu tiên của Đài Truyền hình Việt Nam.'
  },
  {
    id: 'cn3-adv-6', subject: 'cong-nghe', grade: 3, lessonId: 'cn3-adv',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] Em muốn cải tiến chiếc xe đồ chơi bằng pho-mếch (Bài 10) để xe có thể TỰ CHUYỂN ĐỘNG tiến về phía trước mà không cần đẩy tay. Ý tưởng nào sau đây là khả thi nhất?',
    options: ['Gắn một quả bóng bay nối với ống hút lên thân xe, thổi căng bóng rồi thả tay để luồng khí đẩy xe chạy', 'Dán thêm thật nhiều đất nặn lên bánh xe', 'Dán băng dính chặt 4 bánh xe vào thân xe', 'Bỏ bớt 2 bánh xe phía sau'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 3 (Bài 10 - Gợi ý sáng tạo): Lắp thêm bóng bay và ống hút tạo lực đẩy phản lực giúp xe đồ chơi tự chuyển động!'
  },
];
