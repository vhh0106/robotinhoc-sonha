// SGK Công nghệ 4 — Bộ sách Kết nối tri thức với cuộc sống (NXB Giáo dục Việt Nam)
export const CONG_NGHE_4_LESSONS = [
  { id: 'cn4-b01', number: 1, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 1: Lợi ích của hoa, cây cảnh đối với đời sống', theme: 'garden' },
  { id: 'cn4-b02', number: 2, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 2: Một số loại hoa, cây cảnh phổ biến', theme: 'garden' },
  { id: 'cn4-b03', number: 3, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 3: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu', theme: 'garden' },
  { id: 'cn4-b04', number: 4, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 4: Gieo hạt hoa, cây cảnh trong chậu', theme: 'garden' },
  { id: 'cn4-b05', number: 5, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 5: Trồng hoa, cây cảnh trong chậu', theme: 'garden' },
  { id: 'cn4-b06', number: 6, topic: 'Phần 1. Công nghệ và đời sống', title: 'Bài 6: Chăm sóc hoa, cây cảnh trong chậu', theme: 'garden' },
  { id: 'cn4-b07', number: 7, topic: 'Phần 2. Thủ công kĩ thuật', title: 'Bài 7: Giới thiệu bộ lắp ghép mô hình kĩ thuật', theme: 'workshop' },
  { id: 'cn4-b08', number: 8, topic: 'Phần 2. Thủ công kĩ thuật', title: 'Bài 8: Lắp ghép mô hình bập bênh', theme: 'workshop' },
  { id: 'cn4-b09', number: 9, topic: 'Phần 2. Thủ công kĩ thuật', title: 'Bài 9: Lắp ghép mô hình rô-bốt', theme: 'cyber' },
  { id: 'cn4-b10', number: 10, topic: 'Phần 2. Thủ công kĩ thuật', title: 'Bài 10: Đồ chơi dân gian', theme: 'grass' },
  { id: 'cn4-b11', number: 11, topic: 'Phần 2. Thủ công kĩ thuật', title: 'Bài 11: Làm đèn lồng', theme: 'lava' },
  { id: 'cn4-b12', number: 12, topic: 'Phần 2. Thủ công kĩ thuật', title: 'Bài 12: Làm chuồn chuồn thăng bằng', theme: 'grass' },
];

export const CONG_NGHE_4_QUESTIONS = [
  // Bài 1: Lợi ích của hoa, cây cảnh đối với đời sống
  {
    id: 'cn4-b01-1', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b01',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Khi cây xanh quang hợp vào ban ngày, cây hấp thụ khí nào và tạo ra khí nào cho con người hô hấp?',
    options: ['Lấy khí carbon dioxide (CO₂) và tạo ra khí oxygen (O₂)', 'Lấy khí oxygen và thải ra khí độc', 'Chỉ lấy bụi và không thải khí gì', 'Không trao đổi khí với không khí'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 1): Khi quang hợp, cây lấy khí CO₂ từ không khí và tạo ra khí oxygen (O₂) cung cấp cho hô hấp của người và động vật.'
  },
  {
    id: 'cn4-b01-2', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b01',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Vì sao không nên đặt quá nhiều hoa, cây cảnh trong phòng ngủ đóng kín cửa vào ban đêm?',
    options: ['Vì ban đêm đa số hoa và cây cảnh hấp thụ khí oxygen (O₂) và thải ra khí carbon dioxide (CO₂)', 'Vì ban đêm cây sẽ nở hoa làm chói mắt', 'Vì ban đêm cây không cần nước', 'Vì cây sẽ làm phòng lạnh hơn'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 1 - Thông tin cho em): Ban đêm đa số cây hô hấp hấp thụ O₂ và thải CO₂, không nên để nhiều trong phòng ngủ kín.'
  },
  {
    id: 'cn4-b01-3', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b01',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Những cây cảnh nào sau đây nổi tiếng với khả năng hấp thụ khí độc, làm sạch không khí trong nhà?',
    options: ['Cây lưỡi hổ, cây lan ý, cây nha đam, cây vạn niên thanh, cây phát lộc', 'Chỉ có cây hoa nhựa', 'Bàn ghế gỗ', 'Sỏi đá trang trí'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 1): Phát lộc, ngọc ngân, nha đam, lan ý, lưỡi hổ, vạn niên thanh giúp làm sạch không khí.'
  },

  // Bài 2: Một số loại hoa, cây cảnh phổ biến
  {
    id: 'cn4-b02-1', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b02',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Đặc điểm nổi bật của cây HOA HỒNG là gì?',
    options: ['Lá màu xanh có mép hình răng cưa, thân cây có gai, hoa nhiều màu sắc và có hương thơm', 'Sống dưới nước, nở vào mùa hè', 'Thân không có lá, chỉ sống ở sa mạc', 'Hoa chỉ có duy nhất màu vàng và nở vào dịp Tết'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 2): Hoa hồng có lá xanh mép răng cưa, thân có gai, hoa nhiều màu sắc mọc đơn lẻ hoặc thành chùm.'
  },
  {
    id: 'cn4-b02-2', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b02',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Hai loài hoa nở vào mùa xuân, đặc trưng cho dịp Tết Nguyên đán ở miền Bắc và miền Nam lần lượt là gì?',
    options: ['Hoa đào (miền Bắc) và Hoa mai (miền Nam)', 'Hoa sen (miền Bắc) và Hoa phượng (miền Nam)', 'Hoa hướng dương và Hoa cúc', 'Hoa mai (miền Bắc) và Hoa đào (miền Nam)'],
    correctIndex: 0,
    explanation: 'Hoa đào phổ biến ở miền Bắc (đỏ/trắng/hồng nhạt), hoa mai phổ biến ở miền Nam (vàng/trắng), đều nở vào mùa xuân.'
  },
  {
    id: 'cn4-b02-3', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b02',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Loài hoa nào sống dưới nước (ao, đầm, hồ), nở vào mùa hè, có hạt và ngó dùng chế biến món ăn, lá và tâm làm thuốc?',
    options: ['Hoa sen', 'Hoa hồng', 'Hoa đào', 'Cây xương rồng'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 2): Cây hoa sen sống dưới nước, nở vào mùa hè, cánh màu hồng/trắng/vàng, nhị vàng.'
  },

  // Bài 3: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu
  {
    id: 'cn4-b03-1', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b03',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Vì sao dưới đáy chậu trồng hoa, cây cảnh thường có lỗ thoát nước?',
    options: ['Để thoát bớt nước thừa, tránh làm úng thối rễ cây', 'Để giá thể chảy hết ra ngoài', 'Để tiết kiệm nguyên liệu làm chậu', 'Để trang trí cho đẹp đáy chậu'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 3): Dưới đáy chậu có lỗ thoát nước giúp cây không bị ngập úng khi tưới nhiều nước hoặc gặp mưa.'
  },
  {
    id: 'cn4-b03-2', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b03',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Giá thể trồng hoa, cây cảnh trong chậu thường được làm từ những nguyên liệu nào?',
    options: ['Xơ dừa, trấu hun, mùn cưa, than bùn hoặc phối trộn nhiều thành phần', 'Sắt, thép và thuỷ tinh vỡ', 'Mảnh nhựa cứng và nilon', 'Chỉ dùng nước lã'],
    correctIndex: 0,
    explanation: 'Giá thể làm từ xơ dừa, trấu hun, mùn cưa, than bùn... tơi xốp, giữ ẩm tốt cho rễ phát triển.'
  },
  {
    id: 'cn4-b03-3', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b03',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Bộ dụng cụ cơ bản để trồng hoa, cây cảnh trong chậu gồm những gì?',
    options: ['Xẻng nhỏ, găng tay làm vườn, bình tưới cây (vòi hoa sen hoặc bình xịt)', 'Cờ-lê, tua-vít và búa sắt', 'Com pa và thước kẻ', 'Máy sấy tóc và bàn là'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 3): Dụng cụ gồm xẻng nhỏ, găng tay làm vườn và bình tưới cây; dùng xong cần vệ sinh và cất gọn.'
  },

  // Bài 4: Gieo hạt hoa, cây cảnh trong chậu
  {
    id: 'cn4-b04-1', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b04',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Để xử lí hạt giống trước khi gieo, người ta ngâm hạt trong nước ấm pha theo tỉ lệ nào và trong bao lâu?',
    options: ['2 phần nước sôi + 3 phần nước lạnh, ngâm từ 2 đến 5 giờ', '100% nước sôi đang bốc khói trong 1 ngày', 'Nước đá lạnh trong 5 phút', 'Không bao giờ được ngâm hạt'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 4): Ngâm hạt giống trong nước ấm (2 sôi : 3 lạnh) từ 2 giờ đến 5 giờ để kích thích hạt nảy mầm.'
  },
  {
    id: 'cn4-b04-2', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b04',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Khi cho giá thể vào chậu để gieo hạt, mặt giá thể nên cách miệng chậu khoảng bao nhiêu cm?',
    options: ['Cách miệng chậu từ 2 cm đến 5 cm', 'Đổ đầy tràn cao hơn miệng chậu', 'Chỉ đổ 1 cm ở sát đáy chậu', 'Cách miệng chậu 30 cm'],
    correctIndex: 0,
    explanation: 'Cho giá thể vào chậu cách miệng chậu từ 2 cm đến 5 cm để khi tưới nước không bị tràn giá thể và trôi hạt.'
  },
  {
    id: 'cn4-b04-3', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b04',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Sau khi gieo hạt và phủ lớp giá thể mỏng, ta nên tưới nước bằng cách nào và vào thời điểm nào trong ngày?',
    options: ['Tưới nhẹ dạng phun sương mỗi ngày 1–2 lần vào sáng sớm và chiều mát', 'Đổ ào một xô nước mạnh vào giữa trưa nắng gắt', 'Một tháng mới tưới 1 lần', 'Tưới bằng nước nóng'],
    correctIndex: 0,
    explanation: 'Tưới nhẹ dạng phun sương để không làm xói trôi hạt giống, vào sáng sớm và chiều mát.'
  },

  // Bài 5: Trồng hoa, cây cảnh trong chậu
  {
    id: 'cn4-b05-1', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b05',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Ở Bước 2 trồng hoa, cây cảnh trong chậu, vì sao ta đặt tấm lưới nhỏ hoặc viên sỏi lên lỗ thoát nước ở đáy chậu?',
    options: ['Để giữ giá thể không bị rơi trôi ra ngoài mà nước thừa vẫn thoát được', 'Để bịt kín hoàn toàn không cho nước thoát ra', 'Để làm chậu nặng hơn', 'Để thay thế phân bón'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 5): Đặt tấm lưới nhỏ hoặc viên sỏi lớn hơn lỗ thoát nước để đậy bớt lỗ, tránh trôi giá thể.'
  },
  {
    id: 'cn4-b05-2', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b05',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Thứ tự 5 bước trồng hoa, cây cảnh trong chậu đúng chuẩn SGK là gì?',
    options: ['Chuẩn bị → Đậy bớt lỗ thoát nước → Cho giá thể vào chậu → Trồng cây (đặt thẳng giữa chậu, lấp kín gốc rễ, ấn nhẹ) → Tưới nước', 'Tưới nước → Cho giá thể → Đặt cây → Đậy lỗ thoát nước', 'Đặt cây trước rồi không cần cho giá thể', 'Chuẩn bị → Tưới nước → Trồng cây'],
    correctIndex: 0,
    explanation: '5 bước trồng cây trong chậu: Chuẩn bị → Đậy bớt lỗ thoát nước → Cho giá thể → Trồng cây → Tưới nước.'
  },
  {
    id: 'cn4-b05-3', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b05',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Khi đặt cây giống vào chậu và lấp giá thể kín gốc rễ, ta cần ấn nhẹ giá thể xung quanh gốc để làm gì?',
    options: ['Giúp cây đứng thẳng, chắc chắn, rễ tiếp xúc tốt với giá thể', 'Để bóp nát rễ cây', 'Để làm vỡ chậu', 'Để cây nghiêng sang một bên'],
    correctIndex: 0,
    explanation: 'Ấn nhẹ quanh gốc giúp cây đứng thẳng, chắc chắn và nhanh bén rễ.'
  },

  // Bài 6: Chăm sóc hoa, cây cảnh trong chậu
  {
    id: 'cn4-b06-1', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b06',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Nếu hoa, cây cảnh bị THIẾU ÁNH SÁNG trong thời gian dài, cây sẽ có biểu hiện gì?',
    options: ['Cây yếu, vươn dài, dễ đổ; thân và lá nhạt màu hoặc vàng úa', 'Cây ra thật nhiều hoa rực rỡ', 'Thân cây to khoẻ và xanh đậm hơn', 'Lá cây bị cháy xém vì nắng'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 6): Thiếu ánh sáng cây yếu, vươn dài, lá nhạt/vàng úa; ánh sáng quá mạnh có thể làm vàng hoặc cháy lá.'
  },
  {
    id: 'cn4-b06-2', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b06',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Ngoài việc tưới nước và đảm bảo ánh sáng, việc chăm sóc hoa, cây cảnh còn gồm những công việc nào?',
    options: ['Bón phân đúng cách, cắt tỉa cành lá úa/hoa tàn, vệ sinh lá, bắt sâu và bảo vệ khỏi ốc sên/vật nuôi', 'Chỉ cần đặt vào góc tối là đủ', 'Bón thật nhiều phân sát vào thân cây mỗi ngày', 'Không bao giờ cắt tỉa lá úa'],
    correctIndex: 0,
    explanation: 'Chăm sóc hoa, cây cảnh gồm 4 việc chính: Đảm bảo đủ ánh sáng, tưới nước, bón phân, và cắt tỉa/vệ sinh/bắt sâu.'
  },
  {
    id: 'cn4-b06-3', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b06',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Với những cây cảnh trồng trong nhà, làm cách nào để đảm bảo đủ ánh sáng cho cây quang hợp?',
    options: ['Đặt chậu gần cửa sổ đón nắng, định kì mang ra ban công hoặc dùng đèn chiếu sáng phù hợp', 'Che kín chậu cây bằng vải đen', 'Tưới thật nhiều nước thay cho ánh sáng', 'Đặt cây vào trong tủ kín'],
    correctIndex: 0,
    explanation: 'Cây trồng trong nhà cần đặt gần cửa sổ, mang ra ban công hoặc dùng đèn chiếu sáng chuyên dụng phù hợp.'
  },

  // Bài 7: Giới thiệu bộ lắp ghép mô hình kĩ thuật
  {
    id: 'cn4-b07-1', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b07',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Bộ lắp ghép mô hình kĩ thuật lớp 4 gồm 35 chi tiết được chia thành mấy nhóm và có 2 dụng cụ lắp ghép nào?',
    options: ['4 nhóm chi tiết (hình tấm, hình thanh, chuyển động, kết nối) và 2 dụng cụ là cờ-lê, tua-vít', '2 nhóm chi tiết và dụng cụ là kéo, com pa', '6 nhóm chi tiết và dụng cụ là búa, cưa', 'Chỉ có 1 nhóm ốc vít'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 7): Bộ lắp ghép gồm 35 chi tiết chia thành 4 nhóm (hình tấm, hình thanh, chuyển động, kết nối) cùng cờ-lê và tua-vít.'
  },
  {
    id: 'cn4-b07-2', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b07',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Khi lắp mối ghép bằng vít và đai ốc, em phối hợp cờ-lê và tua-vít như thế nào?',
    options: ['Dùng cờ-lê giữ chặt đai ốc, dùng tua-vít vặn vít theo chiều kim đồng hồ để siết chặt', 'Dùng tua-vít đập mạnh vào đai ốc', 'Chỉ vặn bằng tay không cần dụng cụ', 'Dùng cờ-lê cắt thanh thẳng'],
    correctIndex: 0,
    explanation: 'Dùng cờ-lê giữ đai ốc cố định và tua-vít vặn đầu vít giúp mối ghép chắc chắn và an toàn.'
  },
  {
    id: 'cn4-b07-3', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b07',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Bánh xe, bánh đai (ròng rọc), đai truyền và dây sợi thuộc nhóm chi tiết nào trong bộ lắp ghép mô hình kĩ thuật?',
    options: ['Nhóm chi tiết chuyển động', 'Nhóm chi tiết hình tấm', 'Nhóm chi tiết hình thanh', 'Nhóm chi tiết kết nối'],
    correctIndex: 0,
    explanation: '4 chi tiết thuộc nhóm chuyển động: bánh xe, bánh đai (ròng rọc), đai truyền, dây sợi.'
  },

  // Bài 8: Lắp ghép mô hình bập bênh
  {
    id: 'cn4-b08-1', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b08',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Mô hình bập bênh (Bài 8) gồm 3 bộ phận chính nào?',
    options: ['Chân đế, Trục quay, Thanh đòn và ghế ngồi', 'Đầu, Thân và Chân rô-bốt', 'Cánh quạt và Đèn LED', 'Quai xách và Lồng đèn'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 8): Mô hình bập bênh có 3 bộ phận chính: Chân đế, Trục quay, Thanh đòn và ghế ngồi.'
  },
  {
    id: 'cn4-b08-2', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b08',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trong mô hình bập bênh, chi tiết nào được lắp hai bên thanh đòn trên trục quay để giữ thanh đòn không bị trượt sang hai bên mà vẫn bập bênh được?',
    options: ['Vòng hãm (4 vòng hãm)', 'Băng dính hai mặt', 'Đất nặn', 'Dây sợi'],
    correctIndex: 0,
    explanation: 'Dùng 1 trục thẳng ngắn 1 và 4 vòng hãm ở Bước 3 để cố định vị trí thanh đòn trên trục mà vẫn quay bập bênh dễ dàng.'
  },
  {
    id: 'cn4-b08-3', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b08',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Yêu cầu kĩ thuật quan trọng nhất khi kiểm tra hoạt động của mô hình bập bênh sau khi lắp xong là gì?',
    options: ['Đủ bộ phận, mối ghép chắc chắn và thanh đòn cùng ghế ngồi quay (bập bênh) được quanh trục', 'Thanh đòn dính cứng không nhúc nhích được', 'Thiếu một ghế ngồi cũng được', 'Các ốc vít để lỏng hoàn toàn'],
    correctIndex: 0,
    explanation: 'Sản phẩm đạt yêu cầu phải đủ bộ phận, mối ghép đúng vị trí chắc chắn và thanh đòn + ghế ngồi quay được quanh trục.'
  },

  // Bài 9: Lắp ghép mô hình rô-bốt
  {
    id: 'cn4-b09-1', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b09',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Mô hình rô-bốt trong Bài 9 gồm 3 bộ phận chính nào?',
    options: ['Đầu rô-bốt, Thân rô-bốt và Chân rô-bốt', 'Khung xe, Pin và Đèn LED', 'Chân đế và Ghế ngồi', 'Cánh và Đuôi'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 9): Mô hình rô-bốt gồm Đầu rô-bốt, Thân rô-bốt và Chân rô-bốt (có bánh xe chuyển động được).'
  },
  {
    id: 'cn4-b09-2', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b09',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Ở Bước 3 lắp chân rô-bốt, bộ phận nào giúp mô hình rô-bốt có thể di chuyển lăn đi trên mặt bàn?',
    options: ['4 bánh xe lắp trên 2 trục thẳng dài cùng 8 vòng hãm và 1 tấm nhỏ', '2 thanh chữ L ngắn', '1 hộp đựng ốc vít', '2 sợi dây'],
    correctIndex: 0,
    explanation: 'Chân rô-bốt dùng 4 bánh xe, 2 trục thẳng dài, 1 tấm nhỏ và 8 vòng hãm giúp chân rô-bốt chuyển động được.'
  },
  {
    id: 'cn4-b09-3', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b09',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Trên phần ĐẦU rô-bốt mẫu (Bước 1), 2 chi tiết nào được lắp giống như đôi mắt tròn của rô-bốt?',
    options: ['2 bánh đai (ròng rọc)', '2 tấm lớn', '2 tua-vít', '2 đai truyền'],
    correctIndex: 0,
    explanation: 'Bước 1 lắp đầu rô-bốt dùng 1 thanh chữ U dài, 1 tấm 3 lỗ, 2 bánh đai (làm mắt), 3 thanh thẳng 5 lỗ cùng vít và đai ốc.'
  },

  // Bài 10: Đồ chơi dân gian
  {
    id: 'cn4-b10-1', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b10',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Đồ chơi dân gian Việt Nam thường được làm thủ công từ những chất liệu nào?',
    options: ['Chất liệu sẵn có trong tự nhiên và đời sống như mây, tre, nứa, giấy, bột gạo...', 'Vi mạch điện tử và pin lithium', 'Kim loại quý hiếm', 'Chỉ làm bằng nhựa công nghiệp nhập khẩu'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 10): Đồ chơi dân gian (tò he, đèn ông sao, diều giấy, con cù quay, quả còn...) làm từ mây, tre, nứa, giấy, bột gạo...'
  },
  {
    id: 'cn4-b10-2', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b10',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Những đồ chơi nào sau đây đều là ĐỒ CHƠI DÂN GIAN Việt Nam?',
    options: ['Tò he, đèn ông sao, con cù quay, diều giấy, quả còn, chong chóng', 'Máy chơi game cầm tay, rô-bốt điều khiển từ xa', 'Điện thoại thông minh và máy tính bảng', 'Xe điện chạy pin'],
    correctIndex: 0,
    explanation: 'Tò he, đèn ông sao, con cù quay, diều giấy, quả còn, đầu sư tử, cờ cá ngựa, chong chóng là các đồ chơi dân gian quen thuộc.'
  },
  {
    id: 'cn4-b10-3', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b10',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Bài thơ Ghi nhớ Bài 10 nhắc nhở em điều gì khi chơi đồ chơi dân gian?',
    options: ['Chơi an toàn, phù hợp lứa tuổi, ngăn nắp gọn gàng', 'Chơi quay thật gần mặt bạn bè', 'Bày bừa khắp nhà không cần dọn', 'Dùng gậy đánh nhau khi chơi'],
    correctIndex: 0,
    explanation: 'Ghi nhớ: "Đồ chơi dân gian / Em chơi an toàn / Phù hợp lứa tuổi / Ngăn nắp gọn gàng."'
  },

  // Bài 11: Làm đèn lồng
  {
    id: 'cn4-b11-1', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b11',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Chiếc đèn lồng giấy bìa thủ công (Bài 11) gồm hai bộ phận chính nào?',
    options: ['Lồng đèn và Quai xách', 'Đế đèn và Bóng đèn điện', 'Cánh và Đuôi', 'Khung xe và Bánh xe'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 11): Đèn lồng gồm Lồng đèn (giấy bìa 22 cm × 15 cm) và Quai xách (giấy bìa 16 cm × 2 cm).'
  },
  {
    id: 'cn4-b11-2', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b11',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Khi làm lồng đèn ở Bước 1, sau khi gấp đôi tờ bìa theo chiều dọc và kẻ các đường song song cách nhau 1 cm, ta cắt như thế nào?',
    options: ['Cắt theo đường kẻ từ nếp gấp nhưng chừa lại phần lề hai mép bìa để lồng đèn không bị rời ra', 'Cắt đứt rời từng nan giấy ra hết', 'Cắt chéo thành hình tam giác', 'Không cần kẻ đường song song'],
    correctIndex: 0,
    explanation: 'Gấp đôi bìa theo chiều dọc, kẻ song song cách nhau 1 cm và cắt tới vạch giới hạn (không cắt đứt mép ngoài) để khi mở ra cuộn tròn tạo thành lồng đèn phồng đều.'
  },
  {
    id: 'cn4-b11-3', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b11',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 110,
    question: 'Yêu cầu sản phẩm của chiếc đèn lồng tự làm là gì?',
    options: ['Lồng đèn tròn đều, cân đối, quai xách đúng vị trí, màu sắc hài hoà, trang trí đẹp và chắc chắn', 'Chỉ cần cắt thật nhanh không cần cân đối', 'Quai xách gắn lệch hẳn sang một bên', 'Không cần dán hai mép lồng đèn'],
    correctIndex: 0,
    explanation: '5 tiêu chí đánh giá đèn lồng: tròn đều cân đối, quai xách phù hợp, màu sắc hài hoà, trang trí đẹp, chắc chắn.'
  },

  // Bài 12: Làm chuồn chuồn thăng bằng
  {
    id: 'cn4-b12-1', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b12',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Ở Bước 4 làm chuồn chuồn thăng bằng (Bài 12), người ta gắn vật liệu gì vào HAI ĐẦU CÁNH để chuồn chuồn có thể đứng thăng bằng trên đầu ngón tay?',
    options: ['Gắn hai mẩu đất nặn đều nhau vào hai đầu cánh', 'Đổ nước lên cánh', 'Gắn đất nặn vào chóp đuôi', 'Cắt bỏ một bên cánh'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 12): Gắn đất nặn vào hai đầu cánh (hướng về phía trước) giúp hạ và dịch trọng tâm về mỏ chuồn chuồn để đứng thăng bằng.'
  },
  {
    id: 'cn4-b12-2', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b12',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Dễ', isAdvanced: false, points: 100,
    question: 'Chuồn chuồn thăng bằng bằng giấy bìa gồm 2 bộ phận chính nào?',
    options: ['Cánh chuồn chuồn và Thân chuồn chuồn', 'Lồng đèn và Quai xách', 'Bánh xe và Trục quay', 'Chậu và Giá thể'],
    correctIndex: 0,
    explanation: 'Chuồn chuồn thăng bằng gồm Cánh (cắt từ tấm bìa lớn) và Thân (cắt từ tấm bìa nhỏ), gắn lại bằng dập ghim hoặc keo dán.'
  },
  {
    id: 'cn4-b12-3', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-b12',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Trung bình', isAdvanced: false, points: 120,
    question: 'Làng nghề nổi tiếng làm chuồn chuồn tre thăng bằng thủ công ở Hà Nội được giới thiệu trong SGK Công nghệ 4 là làng nào?',
    options: ['Làng Thạch Xá (Hà Nội)', 'Làng gốm Bát Tràng', 'Làng lụa Vạn Phúc', 'Làng tranh Đông Hồ'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 12 - Thông tin cho em): Chuồn chuồn tre Thạch Xá làm từ tre, sơn dầu, đứng thăng bằng trên mỏ nhọn.'
  },

  // === CÂU HỎI NÂNG CAO CÔNG NGHỆ 4 ===
  {
    id: 'cn4-adv-1', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-adv',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Theo thông tin khoa học trong Bài 1 (Hiệp hội Phổi Mỹ), để bù đắp lượng khí oxygen (O₂) một người trưởng thành cần mỗi ngày (hơn 7 000 lít không khí), cần khoảng bao nhiêu cây xanh trưởng thành?',
    options: ['Khoảng 10 cây xanh', 'Khoảng 140 cây xanh trưởng thành', 'Khoảng 2 cây xanh', 'Khoảng 1 000 cây xanh'],
    correctIndex: 1,
    explanation: 'SGK Công nghệ 4 (Bài 1 - Thông tin cho em): Cần khoảng 140 cây xanh trưởng thành để bù đắp lượng oxygen cho một người trưởng thành.'
  },
  {
    id: 'cn4-adv-2', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-adv',
    topic: 'Phần 1. Công nghệ và đời sống', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] Một chậu hoa hồng đặt trong góc phòng ít ánh sáng và mỗi ngày được tưới quá đẫm nước đến mức ngập úng. Điều gì có nguy cơ xảy ra nhất với cây?',
    options: ['Cây bị thối rễ do úng nước, thân vươn dài yếu ớt và lá vàng úa do thiếu ánh sáng quang hợp', 'Cây nở hoa to gấp đôi bình thường', 'Cây tự chuyển thành cây hoa sen sống dưới nước', 'Không có ảnh hưởng gì'],
    correctIndex: 0,
    explanation: 'Thừa nước gây úng thối rễ, còn thiếu ánh sáng khiến cây không quang hợp đủ nên thân yếu, vươn dài và vàng lá.'
  },
  {
    id: 'cn4-adv-3', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-adv',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] Khi thả chuồn chuồn giấy lên đầu ngón tay, em thấy chuồn chuồn bị NGÃ NGỬA VỀ PHÍA ĐUÔI. Cách điều chỉnh nào giúp chuồn chuồn giữ thăng bằng được?',
    options: ['Thêm một chút đất nặn đều vào hai đầu cánh (phía trước) để cân bằng lại với phần đuôi', 'Gắn thêm đất nặn vào đuôi cho nặng hơn nữa', 'Cắt bỏ toàn bộ hai cánh', 'Gấp đôi phần đuôi lên'],
    correctIndex: 0,
    explanation: 'Chuồn chuồn ngã về phía đuôi nghĩa là phía đuôi đang nặng hơn; thêm đều đất nặn vào hai đầu cánh (hướng về trước) sẽ đưa trọng tâm về đúng điểm tựa ở mỏ!'
  },
  {
    id: 'cn4-adv-4', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-adv',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Đèn ông sao 5 cánh trong dịp Tết Trung thu tượng trưng cho điều gì theo SGK Công nghệ 4 (Bài 10)?',
    options: ['Tượng trưng cho ngũ hành, cầu mong bình an và may mắn', 'Tượng trưng cho 5 ngày nghỉ học', 'Chỉ là hình trang trí ngẫu nhiên', 'Tượng trưng cho 5 mùa trong năm'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 10): Đèn ông sao 5 cánh tượng trưng cho ngũ hành, cầu bình an và may mắn; ông tiến sĩ giấy thể hiện mong muốn con cháu thành đạt.'
  },
  {
    id: 'cn4-adv-5', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-adv',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Khó', isAdvanced: true, points: 190,
    question: '[Nâng cao] Khi lắp mô hình bập bênh (Bài 8), bạn Minh siết chặt vít trực tiếp nối thanh đòn với chân đế mà KHÔNG dùng trục quay và vòng hãm. Điều gì xảy ra?',
    options: ['Thanh đòn bị cố định cứng, không thể quay bập bênh lên xuống được', 'Bập bênh quay nhanh gấp 3 lần', 'Bập bênh tự động chạy bằng pin', 'Mô hình nhẹ hơn và bền hơn'],
    correctIndex: 0,
    explanation: 'Bập bênh cần khớp quay tự do quanh trục thẳng ngắn 1 và vòng hãm để thanh đòn quay nhịp nhàng.'
  },
  {
    id: 'cn4-adv-6', subject: 'cong-nghe', grade: 4, lessonId: 'cn4-adv',
    topic: 'Phần 2. Thủ công kĩ thuật', difficulty: 'Khó', isAdvanced: true, points: 180,
    question: '[Nâng cao] Chiếc đèn kéo quân (đèn cù) khổng lồ đầu tiên được coi là to nhất Việt Nam (cao 11 m, đường kính đáy 10 m, nặng hơn 2 tấn) làm dịp Trung thu năm 2010 ở tỉnh nào?',
    options: ['Thanh Hoá', 'Hà Giang', 'Cà Mau', 'Đà Nẵng'],
    correctIndex: 0,
    explanation: 'SGK Công nghệ 4 (Bài 11 - Thông tin cho em): Chiếc đèn kéo quân kỉ lục cao 11 m, nặng hơn 2 tấn làm năm 2010 tại Thanh Hoá.'
  },
];
