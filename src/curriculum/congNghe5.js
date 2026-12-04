// SGK Công nghệ 5 — Bộ sách Kết nối tri thức với cuộc sống (NXB Giáo dục Việt Nam)
export const CONG_NGHE_5_LESSONS = [
  { id: 'cn5-b01', number: 1, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 1: Vai trò của công nghệ', theme: 'cyber' },
  { id: 'cn5-b02', number: 2, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 2: Nhà sáng chế', theme: 'gold' },
  { id: 'cn5-b03', number: 3, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 3: Tìm hiểu thiết kế', theme: 'workshop' },
  { id: 'cn5-b04', number: 4, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 4: Thiết kế sản phẩm', theme: 'workshop' },
  { id: 'cn5-b05', number: 5, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 5: Sử dụng điện thoại', theme: 'cyber' },
  { id: 'cn5-b06', number: 6, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 6: Sử dụng tủ lạnh', theme: 'grass' },
  { id: 'cn5-b07', number: 7, topic: 'Phần 2. Thủ công kĩ thuật', title: 'Bài 7: Lắp ráp mô hình xe điện chạy bằng pin', theme: 'lava' },
  { id: 'cn5-b08', number: 8, topic: 'Phần 2. Thủ công kĩ thuật', title: 'Bài 8: Mô hình máy phát điện gió', theme: 'garden' },
  { id: 'cn5-b09', number: 9, topic: 'Phần 2. Thủ công kĩ thuật', title: 'Bài 9: Mô hình điện mặt trời', theme: 'gold' },
];

export const CONG_NGHE_5_QUESTIONS = [
  // Bài 1: Vai trò của công nghệ
  {
    id: 'cn5-b01-1', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b01',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Vai trò tích cực của sản phẩm công nghệ trong đời sống là gì?',
    options: ['Mang lại sự tiện nghi, tăng năng suất lao động và giúp cải thiện, xử lí các vấn đề môi trường', 'Chỉ dùng để chơi trò chơi giải trí', 'Làm giảm năng suất lao động', 'Không có vai trò gì trong nông nghiệp'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 1): Sản phẩm công nghệ đáp ứng nhu cầu đa dạng, nâng cao năng suất lao động và giúp cải thiện môi trường.'
  },
  {
    id: 'cn5-b01-2', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b01',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Những "mặt trái" nào có thể xảy ra nếu con người sử dụng công nghệ không đúng cách và không hợp lí?',
    options: ['Lệ thuộc vào công nghệ, hạn chế giao tiếp trực tiếp, ảnh hưởng sức khoẻ và gây mất an toàn thông tin', 'Giúp mọi người khoẻ mạnh hơn', 'Tăng cường giao tiếp trực tiếp gia đình', 'Không bao giờ có mặt trái'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 1): Dùng công nghệ không hợp lí dẫn tới lệ thuộc (giảm tư duy), ít giao tiếp trực tiếp, hại sức khoẻ, mất an toàn thông tin và ô nhiễm nếu thải chất thải chưa xử lí.'
  },
  {
    id: 'cn5-b01-3', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b01',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trong quy trình sản xuất giấy ở Bài 1, nếu nước thải sau bước "Ngâm hoá chất" xả thẳng ra môi trường mà CHƯA QUA XỬ LÍ sẽ gây ra hậu quả gì?',
    options: ['Gây ô nhiễm nguồn nước và môi trường sống', 'Làm nước sông sạch hơn', 'Giúp cá sinh sôi nhanh hơn', 'Không ảnh hưởng gì'],
    correctIndex: 0,
    explanation: 'Nước thải chứa hoá chất chưa qua xử lí xả ra môi trường sẽ gây ô nhiễm nguồn nước nghiêm trọng.'
  },

  // Bài 2: Nhà sáng chế
  {
    id: 'cn5-b02-1', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b02',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Nhà sáng chế Tô-mát Ê-đi-xơn (Thomas Edison) nổi tiếng với sáng chế nào được cấp bằng sáng chế năm 1879?',
    options: ['Bóng đèn sợi đốt (bóng đèn điện)', 'Động cơ hơi nước', 'Chiếc ô tô chạy xăng', 'Chiếc điện thoại'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 2): Thomas Edison (1847–1931) nhận bằng sáng chế bóng đèn sợi đốt năm 1879.'
  },
  {
    id: 'cn5-b02-2', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b02',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Cặp ghép NÀO sau đây giữa Nhà sáng chế và Sáng chế tiêu biểu là CHÍNH XÁC?',
    options: ['Giêm Oát — Động cơ hơi nước (1784); A-lếch-xan-đơ Gra-ham Beo — Điện thoại (1876); Các Ben — Ô tô (1886)', 'Giêm Oát — Điện thoại; Các Ben — Bóng đèn điện', 'Gra-ham Beo — Ô tô; Tô-mát Ê-đi-xơn — Động cơ hơi nước', 'Các Ben — Động cơ hơi nước; Giêm Oát — Ô tô'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 2): James Watt (động cơ hơi nước, 1784), Alexander Graham Bell (điện thoại, 1876), Thomas Edison (bóng đèn sợi đốt, 1879), Karl Benz (ô tô, 1886).'
  },
  {
    id: 'cn5-b02-3', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b02',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Đức tính nào sau đây KHÔNG PHẢI là đức tính cần có của nhà sáng chế?',
    options: ['Nóng vội, dễ bỏ cuộc khi gặp thất bại', 'Kiên trì, nhẫn nại, không ngại thất bại', 'Tò mò khoa học, chịu khó quan sát', 'Ham học hỏi, đam mê, sáng tạo'],
    correctIndex: 0,
    explanation: 'Nhà sáng chế cần kiên trì, ham tìm tòi, tò mò khoa học, chịu khó quan sát và không ngại thất bại — không được nóng vội.'
  },

  // Bài 3: Tìm hiểu thiết kế
  {
    id: 'cn5-b03-1', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b03',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Muốn tạo ra một sản phẩm công nghệ mới, hoạt động nào cần được thực hiện ĐẦU TIÊN?',
    options: ['Thiết kế sản phẩm', 'Vận hành, sử dụng', 'Bảo dưỡng, sửa chữa', 'Bán ra thị trường'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 3): Muốn tạo ra sản phẩm công nghệ cần bắt đầu từ việc thiết kế sản phẩm; thiết kế là quá trình sáng tạo.'
  },
  {
    id: 'cn5-b03-2', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b03',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Thứ tự đúng của 4 công việc chính khi thiết kế một sản phẩm là gì?',
    options: ['(1) Hình thành ý tưởng → (2) Vẽ phác thảo và lựa chọn vật liệu, dụng cụ → (3) Làm sản phẩm mẫu → (4) Đánh giá và hoàn thiện sản phẩm', 'Làm sản phẩm mẫu → Hình thành ý tưởng → Đánh giá → Vẽ phác thảo', 'Đánh giá sản phẩm → Làm sản phẩm mẫu → Vẽ phác thảo', 'Chỉ cần làm sản phẩm mẫu không cần ý tưởng'],
    correctIndex: 0,
    explanation: '4 bước chính của thiết kế: Hình thành ý tưởng → Vẽ phác thảo & chọn vật liệu/dụng cụ → Làm sản phẩm mẫu → Đánh giá và hoàn thiện.'
  },
  {
    id: 'cn5-b03-3', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b03',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Vì sao cùng là đồng hồ xem giờ nhưng lại có rất nhiều kiểu dáng, màu sắc khác nhau (đồng hồ đeo tay, treo tường, để bàn, đồng hồ cát)?',
    options: ['Nhờ hoạt động thiết kế sáng tạo để đáp ứng nhu cầu và sở thích đa dạng của con người', 'Vì nhà máy làm nhầm kích thước', 'Vì chỉ có một loại vật liệu duy nhất', 'Vì không có bản vẽ thiết kế'],
    correctIndex: 0,
    explanation: 'Thiết kế sáng tạo tạo nên sự phong phú về kiểu dáng, màu sắc và công năng của sản phẩm.'
  },

  // Bài 4: Thiết kế sản phẩm
  {
    id: 'cn5-b04-1', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b04',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Trên bản vẽ phác thảo thiết kế đồng hồ đeo tay đồ chơi (Bài 4), ngoài hình vẽ còn cần mô tả những thông tin gì?',
    options: ['Yêu cầu sản phẩm (đúng hình dạng, chắc chắn, thẩm mĩ), vật liệu (giấy bìa) và dụng cụ (kéo, hồ dán, màu vẽ)', 'Chỉ cần ghi ngày tháng năm', 'Giá bán của đồng hồ thật ngoài cửa hàng', 'Tên các loại pin điện thoại'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 4): Bản vẽ phác thảo gồm hình vẽ các bộ phận, mô tả yêu cầu sản phẩm, vật liệu và dụng cụ.'
  },
  {
    id: 'cn5-b04-2', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b04',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Bốn bước làm sản phẩm mẫu đồng hồ đeo tay đồ chơi theo thiết kế ở Bài 4 là gì?',
    options: ['Bước 1: Làm mặt số → Bước 2: Làm quai đeo và núm vặn → Bước 3: Làm bộ kim đồng hồ → Bước 4: Gắn các bộ phận hoàn thiện', 'Gắn hết trước rồi mới cắt mặt số', 'Chỉ vẽ lên tay không cần giấy bìa', 'Làm quai đeo rồi bỏ qua mặt số'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 4): Làm mặt số → Làm quai đeo và núm vặn → Làm bộ kim đồng hồ → Gắn các bộ phận để hoàn thiện.'
  },
  {
    id: 'cn5-b04-3', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b04',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Ba tiêu chí trong Phiếu đánh giá sản phẩm đồng hồ đồ chơi ở Bài 4 là gì?',
    options: ['Đúng hình dạng, Chắc chắn, Thẩm mĩ', 'Chạy bằng xăng, Nặng cân, Phát nhạc', 'Đắt tiền, To lớn, Làm bằng sắt', 'Chỉ cần vẽ màu đỏ'],
    correctIndex: 0,
    explanation: 'Phiếu đánh giá sản phẩm mẫu Bài 4 gồm 3 tiêu chí: Đúng hình dạng, Chắc chắn và Thẩm mĩ.'
  },

  // Bài 5: Sử dụng điện thoại
  {
    id: 'cn5-b05-1', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b05',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Các số điện thoại khẩn cấp tại Việt Nam: 111, 112, 113, 114, 115 tương ứng với dịch vụ nào?',
    options: ['111: Bảo vệ trẻ em; 112: Tìm kiếm cứu nạn; 113: Công an; 114: Cứu hoả; 115: Cấp cứu y tế', '111: Cứu hoả; 113: Cấp cứu y tế; 115: Công an', 'Tất cả 5 số đều gọi về cùng một nơi', 'Dùng để gọi điện nghe nhạc giải trí'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 5): 111 (Tổng đài Quốc gia bảo vệ trẻ em), 112 (Tìm kiếm cứu nạn), 113 (Công an), 114 (Cứu hoả), 115 (Cấp cứu y tế). Chỉ gọi khi thực sự cần thiết!'
  },
  {
    id: 'cn5-b05-2', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b05',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Lưu ý nào sau đây giúp sử dụng điện thoại AN TOÀN và TIẾT KIỆM?',
    options: ['Không sử dụng khi đang sạc pin và khi pin yếu; dùng thời gian vừa phải; bảo mật thông tin', 'Vừa cắm sạc pin vừa chơi game liên tục nhiều giờ', 'Nói chuyện thật to ở nơi công cộng', 'Đăng địa chỉ nhà và mật khẩu lên mạng xã hội'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 5): Không dùng khi đang sạc hoặc pin yếu, chỉ dùng khi cần thiết, thời gian vừa phải và bảo mật thông tin.'
  },
  {
    id: 'cn5-b05-3', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b05',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trên thanh trạng thái điện thoại di động, khi xuất hiện biểu tượng HÌNH CHIẾC MÁY BAY (Chế độ máy bay), em có thực hiện được cuộc gọi điện thoại di động bình thường không?',
    options: ['Không thể thực hiện cuộc gọi thông thường vì chế độ máy bay đã ngắt sóng di động', 'Gọi bình thường và sóng còn mạnh hơn', 'Pin tự động sạc đầy ngay', 'Camera không mở được'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 5 - Hình 4): Khi bật Chế độ máy bay hoặc mất cột sóng di động thì không thực hiện được cuộc gọi bình thường.'
  },

  // Bài 6: Sử dụng tủ lạnh
  {
    id: 'cn5-b06-1', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b06',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Tủ lạnh gia đình thường gồm hai khoang chính nào và vai trò của mỗi khoang là gì?',
    options: ['Khoang cấp đông (nhiệt độ dưới 0 °C, làm đá và bảo quản đông lạnh lâu dài) và Khoang làm lạnh (1 °C đến 7 °C, bảo quản lạnh thực phẩm)', 'Khoang nấu chín và Khoang rửa sạch', 'Khoang phơi đồ và Khoang sấy nóng', 'Cả hai khoang đều có nhiệt độ 30 °C'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 6): Khoang cấp đông (dưới 0 °C) để làm đá, đông lạnh thịt cá vài tuần–vài tháng; Khoang làm lạnh (1–7 °C) bảo quản lạnh.'
  },
  {
    id: 'cn5-b06-2', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b06',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Cách sắp xếp, bảo quản thực phẩm trong tủ lạnh nào sau đây là ĐÚNG CÁCH?',
    options: ['Để nguội thức ăn trước khi cất, dùng hộp đậy kín/màng bọc thực phẩm và không chứa quá đầy tủ', 'Cho đĩa thức ăn còn đang bốc khói nóng hổi ngay vào tủ lạnh', 'Xếp thực phẩm sống lẫn lộn không bọc kín với thức ăn chín', 'Nhồi nhét kín mít không còn khe thoáng'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 6): Không để thực phẩm còn nóng vào tủ lạnh, không chứa quá nhiều, bọc màng bọc/hộp kín và phân khoang đúng cách.'
  },
  {
    id: 'cn5-b06-3', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b06',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Để khử mùi hôi tự nhiên trong tủ lạnh, SGK Công nghệ 5 gợi ý đặt nguyên liệu nào vào trong tủ lạnh?',
    options: ['Quả chanh, vỏ cam quýt hoặc bã cà phê', 'Nước mắm hoặc hành tỏi băm để hở', 'Xăng dầu hoặc xà phòng giặt', 'Đá sỏi ngoài sân'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 6): Đặt quả chanh, vỏ cam quýt, bã cà phê vào tủ lạnh để khử mùi hôi, và vệ sinh tủ thường xuyên.'
  },

  // Bài 7: Lắp ráp mô hình xe điện chạy bằng pin
  {
    id: 'cn5-b07-1', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b07',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Mô hình xe điện chạy bằng pin (Bài 7) gồm 4 bộ phận chính nào?',
    options: ['Khung xe, Trục và bánh xe, Động cơ và hệ truyền động, Nguồn điện (giá pin & 2 pin tiểu 1,5 V)', 'Cánh quạt, Đèn LED và Tấm pin mặt trời', 'Bàn phím, Chuột và Màn hình', 'Quai xách, Lồng đèn và Đất nặn'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 7): Xe điện chạy bằng pin gồm Khung xe, Trục và bánh xe, Động cơ và hệ truyền động (puli, bánh đai, đai truyền), Nguồn điện.'
  },
  {
    id: 'cn5-b07-2', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b07',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Khi nối dây điện từ giá 2 pin tiểu vào 2 cực của động cơ xe điện, cần tuân thủ lưu ý nào về màu dây?',
    options: ['Nối dây màu đỏ vào cực dương (+), nối dây màu đen vào cực âm (–) của động cơ', 'Nối cả hai dây đỏ và đen vào chung một cực', 'Cắt bỏ dây màu đen đi', 'Không cần lắp pin vào giá pin'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 7 - Bước 2): Nối dây điện màu đỏ vào cực dương, dây màu đen vào cực âm của động cơ; khi lắp pin cần mở công tắc và lắp đúng cực.'
  },
  {
    id: 'cn5-b07-3', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b07',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trong mô hình xe điện chạy bằng pin, bộ phận nào truyền chuyển động quay từ trục động cơ sang trục bánh xe?',
    options: ['Hệ truyền động gồm puli, bánh đai và dây đai truyền', 'Tấm lớn làm khung xe', 'Băng dính hai mặt', 'Vỏ hộp pin'],
    correctIndex: 0,
    explanation: 'Hệ truyền động gồm puli (gắn trục động cơ), bánh đai (gắn trục bánh xe) và đai truyền nối giữa chúng.'
  },

  // Bài 8: Mô hình máy phát điện gió
  {
    id: 'cn5-b08-1', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b08',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Máy phát điện gió có chức năng biến đổi dạng năng lượng nào thành năng lượng điện?',
    options: ['Biến đổi năng lượng gió thành năng lượng điện', 'Biến đổi năng lượng điện thành gió mát như quạt điện', 'Biến đổi nhiệt năng của than đá thành điện', 'Biến đổi xăng thành điện'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 8): Gió làm quay cánh quạt của máy phát điện; khi cánh quạt chuyển động, máy phát điện gió biến đổi năng lượng gió thành năng lượng điện.'
  },
  {
    id: 'cn5-b08-2', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b08',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 130,
    question: 'Khi nối dây dẫn điện của máy phát điện gió với ĐÈN LED (Bước 2), ta nối đúng cực như thế nào để đèn LED phát sáng?',
    options: ['Dây màu đỏ nối với chân DÀI của đèn LED, dây màu đen nối với chân NGẮN của đèn LED', 'Dây màu đỏ nối với chân ngắn, dây đen nối với chân dài', 'Nối dây đỏ và dây đen chạm thẳng vào nhau', 'Cắt cụt cả hai chân đèn LED'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 8 - Bước 2): Dây dẫn màu đỏ (cực dương) nối với chân dài của đèn LED, dây màu đen (cực âm) nối với chân ngắn của đèn LED.'
  },
  {
    id: 'cn5-b08-3', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b08',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Khi kiểm tra mô hình máy phát điện gió với tốc độ gió khác nhau (không gió → ít gió → gió mạnh), trạng thái đèn LED thay đổi như thế nào?',
    options: ['Không gió: đèn tắt; Ít gió: đèn sáng yếu; Gió mạnh: đèn sáng mạnh hơn', 'Gió càng mạnh đèn càng tắt', 'Độ sáng đèn LED luôn không đổi dù không có gió', 'Đèn LED phát ra tiếng kêu'],
    correctIndex: 0,
    explanation: 'Tốc độ gió càng lớn thì cánh quạt quay càng nhanh, tạo ra dòng điện mạnh hơn nên đèn LED sáng rõ hơn.'
  },

  // Bài 9: Mô hình điện mặt trời
  {
    id: 'cn5-b09-1', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b09',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Tấm pin mặt trời hoạt động theo nguyên lí chuyển đổi năng lượng nào?',
    options: ['Hấp thụ ánh sáng mặt trời và biến đổi năng lượng ánh sáng mặt trời thành năng lượng điện', 'Biến đổi năng lượng gió thành điện', 'Dùng điện để tạo ra ánh sáng mặt trời', 'Biến đổi nước chảy thành điện'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 9): Pin mặt trời được dùng để biến đổi năng lượng ánh sáng mặt trời thành năng lượng điện.'
  },
  {
    id: 'cn5-b09-2', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b09',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Bốn bộ phận chính của mô hình điện mặt trời (Bài 9) gồm những gì?',
    options: ['Tấm pin mặt trời, khung giá đỡ, dây dẫn điện và thiết bị tiêu thụ năng lượng điện (đèn LED)', 'Động cơ, puli, đai truyền và 4 bánh xe', 'Cánh quạt gió và mô-tơ', 'Tủ lạnh và điện thoại'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 9): Mô hình điện mặt trời gồm tấm pin mặt trời, khung giá đỡ, dây dẫn điện và đèn LED (thiết bị tiêu thụ điện).'
  },
  {
    id: 'cn5-b09-3', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-b09',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Khi kiểm tra mô hình điện mặt trời với điều kiện ánh sáng khác nhau (không có ánh sáng → ít ánh sáng → nhiều ánh sáng), độ sáng đèn LED ra sao?',
    options: ['Không có ánh sáng: đèn tắt; Ít ánh sáng: đèn sáng yếu; Nhiều ánh sáng: đèn sáng mạnh rõ', 'Trong bóng tối đèn LED sáng rực nhất', 'Ánh sáng chiếu vào càng mạnh đèn càng mờ', 'Đèn không phụ thuộc vào ánh sáng'],
    correctIndex: 0,
    explanation: 'Cường độ ánh sáng chiếu vào tấm pin mặt trời càng lớn thì điện năng tạo ra càng nhiều, làm đèn LED sáng mạnh hơn.'
  },

  // === CÂU HỎI NÂNG CAO CÔNG NGHỆ 5 ===
  {
    id: 'cn5-adv-1', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-adv',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] Theo mục "Thông tin cho em" Bài 2, chiếc máy tính điện tử có thể lập trình đầu tiên (hoàn thành năm 1946, thực hiện 5 000 phép cộng/giây) có tên là gì?',
    options: ['ENIAC', 'SCRATCH', 'WINDOWS', 'ROBOT-1'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 2, tr. 13): ENIAC (hoàn thành năm 1946 tại Đại học Pennsylvania, Mỹ) là chiếc máy tính điện tử đầu tiên.'
  },
  {
    id: 'cn5-adv-2', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-adv',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] So sánh sự khác nhau cơ bản về chức năng giữa MÁY PHÁT ĐIỆN GIÓ và QUẠT ĐIỆN gia đình?',
    options: ['Máy phát điện gió biến năng lượng gió thành điện năng; còn Quạt điện ngược lại, dùng điện năng làm quay cánh quạt tạo ra gió', 'Cả hai đều tiêu thụ điện để tạo gió', 'Cả hai đều tạo ra điện từ gió', 'Máy phát điện gió chỉ chạy khi cắm ổ điện 220V'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 8): Máy phát điện gió chuyển cơ năng (gió) → điện năng; Quạt điện chuyển điện năng → cơ năng (gió).'
  },
  {
    id: 'cn5-adv-3', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-adv',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] Điện năng lượng mặt trời là nguồn năng lượng tái tạo sạch, tuy nhiên SGK Công nghệ 5 (Bài 9) lưu ý hạn chế nào cần quan tâm?',
    options: ['Tấm pin mặt trời có thể chứa chất độc hại cần quản lí chặt khi sản xuất/thay thế, và chi phí lưu trữ điện mặt trời còn rất cao', 'Pin mặt trời chỉ hoạt động được vào ban đêm', 'Pin mặt trời phát ra nhiều khói bụi khi dùng', 'Pin mặt trời không thể dùng trên vệ tinh vũ trụ'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 9, tr. 45): Các tấm pin mặt trời có thể làm từ chất độc hại cần xử lí đúng cách khi thay thế và chi phí lưu trữ điện cao.'
  },
  {
    id: 'cn5-adv-4', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-adv',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Khi ở nhà một mình và có người lạ gọi điện đến máy cố định hỏi "Bố mẹ cháu có nhà không?", cách ứng xử lịch sự và AN TOÀN nhất là gì?',
    options: ['Lịch sự nói "Dạ, bố mẹ cháu đang bận không nghe máy được, bác cho cháu xin tên và số điện thoại để bố mẹ gọi lại ạ" — không nói mình ở nhà một mình', 'Nói ngay là bố mẹ đi vắng cả ngày, cháu ở nhà một mình', 'Đọc luôn địa chỉ nhà cho người lạ', 'Quát mắng rồi cúp máy cái rụp'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 5): Vừa tuân thủ quy tắc giao tiếp lịch sự, vừa bảo mật thông tin an toàn (không tiết lộ đang ở nhà một mình).'
  },
  {
    id: 'cn5-adv-5', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-adv',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] Sau khi lắp xong mô hình máy phát điện gió (hoặc điện mặt trời), cánh quạt quay rất nhanh nhưng ĐÈN LED KHÔNG SÁNG. Nguyên nhân kĩ thuật dễ xảy ra nhất là gì?',
    options: ['Nối ngược cực dây điện với 2 chân đèn LED (dây đỏ phải nối chân dài, dây đen nối chân ngắn) hoặc mối nối bị lỏng', 'Vì khung giá đỡ có màu xanh lá', 'Vì dùng quá ít băng dính hai mặt', 'Vì gió thổi quá mạnh'],
    correctIndex: 0,
    explanation: 'Đèn LED là đi-ốt phát quang chỉ cho dòng điện đi qua đúng chiều: cực dương (dây đỏ) vào chân dài, cực âm (dây đen) vào chân ngắn!'
  },
  {
    id: 'cn5-adv-6', subject: 'cong-nghe', grade: 5, lessonId: 'cn5-adv',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Em phát hiện tủ lạnh ở nhà có các biểu hiện: phát tiếng kêu rất to bất thường, bị chảy nước ra sàn, ngăn đá đóng tuyết dày bất thường hoặc có mùi hôi nặng. Em cần làm gì?',
    options: ['Thông báo ngay cho bố mẹ/người lớn biết để kiểm tra, xử lí kịp thời', 'Tự lấy dao nhọn đục mạnh vào lớp tuyết trong ngăn đá', 'Rút dây điện bằng tay ướt', 'Kệ đó không cần nói với ai'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 5 (Bài 6): Khi tủ lạnh có 4 biểu hiện bất thường (tiếng ồn lớn, mùi hôi, đóng tuyết dày, rò nước), cần báo ngay cho người lớn giải quyết.'
  },
];
