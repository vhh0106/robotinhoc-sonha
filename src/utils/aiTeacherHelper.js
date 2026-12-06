// Gói 9: Smart Teacher Assistant — Automated TT27 Pedagogical Comments & SGK Question Generator

/**
 * Generate a personalized, warm, Thông tư 27-compliant pedagogical comment for any elementary student.
 */
export function generateTT27Comment(report, studentObj = null) {
  const name = report.fullName || 'Em';
  const shortName = name.split(' ').slice(-1)[0] || name;
  const acc = Number(report.accuracy) || 0;
  const att = Number(report.attemptsCount) || 0;
  const stars = Number(report.stars) || 0;
  const streak = studentObj?.engagement?.streakCount || 0;
  const stagesDone = Number(report.stagesCompleted) || 0;

  if (att === 0) {
    return `Em ${shortName} cần tích cực tham gia luyện tập các ải Tin học & Công nghệ 3D để củng cố kiến thức SGK và nâng cao kỹ năng thực hành.`;
  }

  if (acc >= 85 && stagesDone >= 2) {
    return `Hoàn thành tốt: Em ${shortName} nắm vững kiến thức trọng tâm SGK, trả lời chính xác ${acc}% (${stars} sao${streak >= 3 ? `, duy trì chuỗi học tập ${streak} ngày rất chăm chỉ` : ''}). Có tinh thần tự giác và tư duy công nghệ tốt, tiếp tục phát huy!`;
  }

  if (acc >= 80) {
    return `Hoàn thành tốt: Em ${shortName} tiếp thu bài nhanh, đạt độ chính xác ${acc}% qua ${att} lượt thử thách 3D. Khuyến khích em chinh phục thêm các ải Nâng cao để mở rộng kiến thức.`;
  }

  if (acc >= 60) {
    return `Hoàn thành: Em ${shortName} nắm được các kiến thức cơ bản trong SGK (đạt ${acc}%, hoàn thành ${stagesDone} ải). Em cần đọc kỹ câu hỏi và ôn lại mục Sổ tay câu sai để đạt kết quả cao hơn.`;
  }

  if (acc >= 50) {
    return `Hoàn thành: Em ${shortName} đã có cố gắng tham gia vượt ải (${acc}% chính xác). Thầy/cô khuyến khích em ôn kỹ phần Ghi nhớ SGK trước khi làm bài để cải thiện độ chính xác.`;
  }

  return `Cần cố gắng: Em ${shortName} hiện đạt ${acc}% độ chính xác qua ${att} lượt làm bài. Cần ôn tập lại các khái niệm cơ bản trong SGK, sử dụng tính năng Giọng đọc câu hỏi và luyện tập thêm trong Sổ tay câu sai.`;
}

/**
 * Smart Vietnamese SGK Question Generator:
 * - Works 100% instantly without needing an API key by analyzing pasted SGK textbook sentences
 *   OR generating structured review questions for the chosen lesson.
 * - Optionally calls Gemini API directly if the teacher provides their own Gemini API key.
 */
export async function generateQuestionsSmart({
  subject = 'tin-hoc',
  grade = 3,
  lessonTitle = '',
  topic = '',
  sourceText = '',
  count = 5,
  geminiApiKey = '',
}) {
  // 1. Optional live Gemini API path if teacher pasted a key
  if (geminiApiKey && geminiApiKey.trim().length > 15) {
    const prompt = `Bạn là giáo viên Tin học & Công nghệ tiểu học (bộ SGK Kết nối tri thức với cuộc sống).
Hãy tạo đúng ${count} câu hỏi trắc nghiệm 4 đáp án (A, B, C, D) cho môn ${subject === 'cong-nghe' ? 'Công nghệ' : 'Tin học'} Lớp ${grade}, bài "${lessonTitle}".
${sourceText ? `Dựa trên nội dung sau:\n${sourceText.slice(0, 1500)}` : ''}
Trả về JSON array thuần (không markdown), mỗi phần tử có:
{"question":"...","options":["...","...","...","..."],"correctIndex":0,"difficulty":"Dễ|Trung bình|Khó","explanation":"..."}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiApiKey.trim())}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.6 },
        }),
      }
    );
    if (res.ok) {
      const json = await res.json();
      const raw = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const clean = raw.replace(/```json|```/g, '').trim();
      const arr = JSON.parse(clean);
      if (Array.isArray(arr) && arr.length > 0) {
        return arr.slice(0, count).map((q) => ({
          question: String(q.question || '').trim(),
          options: Array.isArray(q.options) ? q.options.slice(0, 4).map(String) : ['A', 'B', 'C', 'D'],
          correctIndex: Math.min(3, Math.max(0, Number(q.correctIndex) || 0)),
          difficulty: ['Dễ', 'Trung bình', 'Khó'].includes(q.difficulty) ? q.difficulty : 'Dễ',
          explanation: String(q.explanation || '').trim(),
        }));
      }
    }
  }

  // 2. Instant Built-in Smart Vietnamese SGK Analyzer (Zero API Key Required!)
  const subjName = subject === 'cong-nghe' ? 'Công nghệ' : 'Tin học';
  const cleanTitle = lessonTitle || `Kiến thức ${subjName} Lớp ${grade}`;
  const sentences = String(sourceText || '')
    .split(/[.!?\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 18);

  const generated = [];

  // Extract fact-based questions from pasted SGK sentences
  sentences.slice(0, count).forEach((sent, idx) => {
    const colonIdx = sent.indexOf(':');
    const isIdx = sent.toLowerCase().indexOf(' là ');
    if (isIdx > 4 && isIdx < sent.length - 8) {
      const subjPart = sent.slice(0, isIdx).trim();
      const defPart = sent.slice(isIdx + 4).trim();
      generated.push({
        question: `Theo nội dung bài "${cleanTitle}", ${subjPart} là gì?`,
        options: [
          defPart,
          'Là một trò chơi giải trí không liên quan đến bài học',
          'Chỉ sử dụng được khi tắt nguồn hoàn toàn',
          'Không có tác dụng trong thực tế cuộc sống',
        ],
        correctIndex: 0,
        difficulty: idx === 0 ? 'Dễ' : 'Trung bình',
        explanation: sent + '.',
      });
    } else if (colonIdx > 4 && colonIdx < sent.length - 8) {
      const head = sent.slice(0, colonIdx).trim();
      const body = sent.slice(colonIdx + 1).trim();
      generated.push({
        question: `Phát biểu nào sau đây đúng nhất về "${head}"?`,
        options: [
          'Không cần tuân thủ hướng dẫn trong SGK',
          body,
          'Thực hiện ngược lại hoàn toàn với quy trình',
          'Bỏ qua bước kiểm tra an toàn',
        ],
        correctIndex: 1,
        difficulty: 'Trung bình',
        explanation: sent + '.',
      });
    } else {
      generated.push({
        question: `Nội dung nào sau đây là kiến thức ĐÚNG trong bài "${cleanTitle}"?`,
        options: [
          'Không cần lưu ý an toàn hay quy trình khi thực hành',
          'Chỉ học lý thuyết mà không áp dụng vào thực tế',
          sent,
          'Tất cả các thao tác đều làm ngẫu nhiên không theo thứ tự',
        ],
        correctIndex: 2,
        difficulty: 'Dễ',
        explanation: `Ghi nhớ SGK: ${sent}.`,
      });
    }
  });

  // Fill remaining slots with structured pedagogical templates for the chosen lesson
  const templates = [
    {
      question: `Mục tiêu chính khi học bài "${cleanTitle}" (Môn ${subjName} Lớp ${grade}) là gì?`,
      options: [
        `Hiểu và vận dụng được kiến thức của bài "${cleanTitle}" vào học tập và đời sống`,
        'Chỉ để xem hình ảnh minh họa cho vui',
        'Không cần ghi nhớ các bước thực hành',
        'Thay đổi toàn bộ quy tắc an toàn đã học',
      ],
      correctIndex: 0,
      difficulty: 'Dễ',
      explanation: `Bài "${cleanTitle}" thuộc chủ đề "${topic || subjName}" giúp học sinh Lớp ${grade} nắm vững kiến thức và áp dụng thực tế.`,
    },
    {
      question: `Khi thực hành các nội dung của bài "${cleanTitle}", thái độ nào sau đây là ĐÚNG?`,
      options: [
        'Làm vội vàng, bỏ qua bước kiểm tra',
        'Thực hiện cẩn thận, đúng quy trình và đảm bảo an toàn',
        'Không cần lắng nghe hướng dẫn của thầy cô',
        'Tự ý nghịch phá thiết bị của lớp',
      ],
      correctIndex: 1,
      difficulty: 'Dễ',
      explanation: 'Luôn thực hành cẩn thận, đúng quy trình và giữ an toàn trong phòng Tin học/Công nghệ.',
    },
    {
      question: `Nếu gặp khó khăn khi làm bài tập thực hành "${cleanTitle}", em nên làm gì trước tiên?`,
      options: [
        'Bỏ dở không làm nữa',
        'Tắt máy ngay lập tức mà không lưu bài',
        'Xem lại phần Ghi nhớ SGK hoặc nhờ thầy cô, bạn bè hướng dẫn',
        'Nhấn bừa các nút trên thiết bị',
      ],
      correctIndex: 2,
      difficulty: 'Trung bình',
      explanation: 'Xem lại kiến thức SGK và trao đổi với thầy cô giúp em hiểu sâu và nhớ lâu hơn.',
    },
    {
      question: `Cách tốt nhất để ghi nhớ lâu kiến thức bài "${cleanTitle}" là gì?`,
      options: [
        'Không bao giờ mở lại bài cũ',
        'Chỉ đọc lướt tiêu đề bài học',
        'Chép lại mà không hiểu nghĩa',
        'Kết hợp ôn câu hỏi trắc nghiệm và thực hành thường xuyên',
      ],
      correctIndex: 3,
      difficulty: 'Trung bình',
      explanation: 'Học đi đôi với hành giúp học sinh tiểu học làm chủ kiến thức Tin học và Công nghệ.',
    },
    {
      question: `Trong chủ đề "${topic || cleanTitle}", điều nào giúp em học tập hiệu quả và an toàn nhất?`,
      options: [
        'Tuân thủ quy định phòng học, giữ tư thế ngồi đúng và hợp tác cùng bạn bè',
        'Ngồi thật sát màn hình liên tục nhiều giờ không nghỉ',
        'Chia sẻ mật khẩu tài khoản cho người lạ',
        'Vừa ăn uống vừa sử dụng thiết bị điện',
      ],
      correctIndex: 0,
      difficulty: 'Khó',
      explanation: 'Giữ tư thế đúng, bảo vệ thiết bị và tuân thủ quy tắc an toàn là kỹ năng cốt lõi ở tiểu học.',
    },
  ];

  let tIdx = 0;
  while (generated.length < count) {
    generated.push(templates[tIdx % templates.length]);
    tIdx += 1;
  }

  return generated.slice(0, count);
}
