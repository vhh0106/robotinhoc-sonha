import { TIN_HOC_3_LESSONS, TIN_HOC_3_QUESTIONS } from './tinHoc3.js';
import { TIN_HOC_4_LESSONS, TIN_HOC_4_QUESTIONS } from './tinHoc4.js';
import { TIN_HOC_5_LESSONS, TIN_HOC_5_QUESTIONS } from './tinHoc5.js';
import { CONG_NGHE_3_LESSONS, CONG_NGHE_3_QUESTIONS } from './congNghe3.js';
import { CONG_NGHE_4_LESSONS, CONG_NGHE_4_QUESTIONS } from './congNghe4.js';
import { CONG_NGHE_5_LESSONS, CONG_NGHE_5_QUESTIONS } from './congNghe5.js';

export const SUBJECTS = [
  {
    id: 'tin-hoc',
    name: 'Tin học',
    fullName: 'Môn Tin học Tiểu học',
    bookSeries: 'SGK Kết nối tri thức với cuộc sống (Lớp 3, 4, 5)',
    icon: '💻',
    color: '#0ea5e9',
    gradient: 'from-sky-500 via-blue-600 to-indigo-700',
    description: 'Khám phá máy tính, Internet, cây thư mục, Word, PowerPoint, Paint và lập trình Scratch 3D!',
  },
  {
    id: 'cong-nghe',
    name: 'Công nghệ',
    fullName: 'Môn Công nghệ Tiểu học',
    bookSeries: 'SGK Kết nối tri thức với cuộc sống (Lớp 3, 4, 5)',
    icon: '🔧',
    color: '#10b981',
    gradient: 'from-emerald-500 via-teal-600 to-cyan-700',
    description: 'Làm chủ đồ dùng công nghệ, trồng chăm sóc hoa cây cảnh, lắp ghép rô-bốt, xe điện và năng lượng xanh!',
  },
];

const THEME_PALETTES = {
  grass: { skyColor: '#5ec8ff', fogColor: '#bfe9ff', accentColor: '#22c55e' },
  cyber: { skyColor: '#1e1b4b', fogColor: '#312e81', accentColor: '#38bdf8' },
  lava: { skyColor: '#451a03', fogColor: '#7c2d12', accentColor: '#f97316' },
  garden: { skyColor: '#7dd3fc', fogColor: '#d9f99d', accentColor: '#10b981' },
  workshop: { skyColor: '#1e293b', fogColor: '#334155', accentColor: '#f59e0b' },
  gold: { skyColor: '#2e1065', fogColor: '#4c1d95', accentColor: '#facc15' },
};

const TIN_HOC_MONSTER_NAMES = [
  ['Slime Bit Nhỏ', 'Kẻ phá hoại Dữ liệu', '#22c55e', '#86efac', 'slime'],
  ['Bot Lỗi Phím', 'Robot Rối Loạn', '#06b6d4', '#67e8f9', 'bot'],
  ['Virus Cú Pháp', 'Kẻ Gây Nhiễu Mạng', '#a855f7', '#e879f9', 'spiky'],
  ['Golem Thư Mục', 'Vệ Binh Cây Dữ Liệu', '#f97316', '#fde047', 'bot'],
  ['Bóng Ma Bug', 'Kẻ Ẩn Nấp Mã Nguồn', '#6366f1', '#c084fc', 'spiky'],
];

const CONG_NGHE_MONSTER_NAMES = [
  ['Sâu Ăn Lá Đột Biến', 'Kẻ Phá Vườn Hoa', '#22c55e', '#bef264', 'slime'],
  ['Bot Ốc Vít Rỉ Sét', 'Robot Lắp Sai Khớp', '#f59e0b', '#fef08a', 'bot'],
  ['Quái Chập Mạch', 'Kẻ Gây Mất An Toàn', '#ef4444', '#fca5a5', 'spiky'],
  ['Golem Rác Thải', 'Kẻ Gây Ô Nhiễm', '#64748b', '#cbd5e1', 'bot'],
  ['Cơn Lốc Nhiễu Sóng', 'Kẻ Phá Tín Hiệu', '#06b6d4', '#67e8f9', 'spiky'],
];

function buildLessonStage(subject, grade, lesson, idx) {
  const palette = THEME_PALETTES[lesson.theme] || THEME_PALETTES.grass;
  const pool = subject === 'tin-hoc' ? TIN_HOC_MONSTER_NAMES : CONG_NGHE_MONSTER_NAMES;
  const m1 = pool[idx % pool.length];
  const m2 = pool[(idx + 2) % pool.length];
  const bossColor = subject === 'tin-hoc' ? '#e11d48' : '#d97706';
  const bossAccent = subject === 'tin-hoc' ? '#38bdf8' : '#facc15';

  return {
    id: `stage-${lesson.id}`,
    subject,
    grade,
    lessonId: lesson.id,
    lessonNumber: lesson.number,
    topic: lesson.topic,
    mode: 'lesson',
    name: lesson.title,
    subtitle: `${subject === 'tin-hoc' ? 'Tin học' : 'Công nghệ'} Lớp ${grade} • ${lesson.topic}`,
    theme: lesson.theme || 'grass',
    ...palette,
    description: `Vượt ải Obby 3D và tiêu diệt 3 quái vật canh giữ kiến thức "${lesson.title}" (SGK Kết nối tri thức).`,
    monsters: [
      {
        id: `${lesson.id}-m1`,
        name: m1[0],
        title: m1[1],
        hp: 100,
        questionsCount: 1,
        color: m1[2],
        accentColor: m1[3],
        scale: 1.05,
        type: m1[4],
        rewardCoins: 35,
        rewardXp: 45,
      },
      {
        id: `${lesson.id}-m2`,
        name: m2[0],
        title: m2[1],
        hp: 100,
        questionsCount: 1,
        color: m2[2],
        accentColor: m2[3],
        scale: 1.2,
        type: m2[4],
        rewardCoins: 45,
        rewardXp: 55,
      },
      {
        id: `${lesson.id}-boss`,
        name: subject === 'tin-hoc' ? `Trùm Bug Bài ${lesson.number}` : `Trùm Kĩ Thuật Bài ${lesson.number}`,
        title: `TRÙM BÀI HỌC — ${lesson.title}`,
        hp: 150,
        questionsCount: 2,
        color: bossColor,
        accentColor: bossAccent,
        scale: 1.55,
        type: 'boss',
        rewardCoins: 90,
        rewardXp: 110,
      },
    ],
  };
}

function buildAdvancedStage(subject, grade) {
  const isIT = subject === 'tin-hoc';
  const lessonId = `${isIT ? 'th' : 'cn'}${grade}-adv`;
  const titles = {
    'tin-hoc': {
      3: 'Đấu Trường Nâng Cao Tin Học 3',
      4: 'Đấu Trường Nâng Cao Tin Học 4',
      5: 'Siêu Pháo Đài Lập Trình & Tư Duy Số 5',
    },
    'cong-nghe': {
      3: 'Đấu Trường Sáng Chế Công Nghệ 3',
      4: 'Đấu Trường Kĩ Sư Nhí Công Nghệ 4',
      5: 'Đấu Trường Năng Lượng & Sáng Chế 5',
    },
  };

  return {
    id: `stage-${lessonId}`,
    subject,
    grade,
    lessonId,
    lessonNumber: 99,
    topic: 'Tổng hợp & Nâng cao',
    mode: 'advanced',
    name: titles[subject][grade],
    subtitle: `🔥 THỬ THÁCH NÂNG CAO • ${isIT ? 'Tin học' : 'Công nghệ'} Lớp ${grade} (x2 Thưởng Xu & Điểm!)`,
    theme: 'gold',
    ...THEME_PALETTES.gold,
    description: `Thử thách vận dụng cao và câu hỏi tổng hợp toàn bộ SGK ${isIT ? 'Tin học' : 'Công nghệ'} ${grade}. Hạ gục 4 quái vật tinh anh và Đại Ma Vương để nhận thưởng gấp đôi!`,
    monsters: [
      {
        id: `${lessonId}-m1`,
        name: isIT ? 'Chiến Binh Lỗi Nhị Phân' : 'Vệ Binh Rô-bốt Thép',
        title: 'Thử thách Vận dụng 1',
        hp: 120,
        questionsCount: 1,
        color: '#f59e0b',
        accentColor: '#fef08a',
        scale: 1.15,
        type: 'bot',
        rewardCoins: 70,
        rewardXp: 90,
      },
      {
        id: `${lessonId}-m2`,
        name: isIT ? 'Bóng Ma Thuật Toán' : 'Quái Vật Đoản Mạch',
        title: 'Thử thách Vận dụng 2',
        hp: 150,
        questionsCount: 2,
        color: '#ec4899',
        accentColor: '#fbcfe8',
        scale: 1.3,
        type: 'spiky',
        rewardCoins: 95,
        rewardXp: 120,
      },
      {
        id: `${lessonId}-m3`,
        name: isIT ? 'Rồng Mã Độc' : 'Hiệp Sĩ Bão Tố',
        title: 'Thử thách Tư duy cao',
        hp: 150,
        questionsCount: 2,
        color: '#8b5cf6',
        accentColor: '#ddd6fe',
        scale: 1.45,
        type: 'spiky',
        rewardCoins: 120,
        rewardXp: 145,
      },
      {
        id: `${lessonId}-boss`,
        name: isIT ? `Đại Ma Vương Code Lớp ${grade}` : `Siêu Trùm Công Nghệ Lớp ${grade}`,
        title: `TRÙM NÂNG CAO LỚP ${grade}`,
        hp: 250,
        questionsCount: 3,
        color: '#dc2626',
        accentColor: '#facc15',
        scale: 1.85,
        type: 'boss',
        rewardCoins: 240,
        rewardXp: 280,
      },
    ],
  };
}

export const ALL_LESSONS = [
  ...TIN_HOC_3_LESSONS.map((l) => ({ ...l, subject: 'tin-hoc', grade: 3 })),
  ...TIN_HOC_4_LESSONS.map((l) => ({ ...l, subject: 'tin-hoc', grade: 4 })),
  ...TIN_HOC_5_LESSONS.map((l) => ({ ...l, subject: 'tin-hoc', grade: 5 })),
  ...CONG_NGHE_3_LESSONS.map((l) => ({ ...l, subject: 'cong-nghe', grade: 3 })),
  ...CONG_NGHE_4_LESSONS.map((l) => ({ ...l, subject: 'cong-nghe', grade: 4 })),
  ...CONG_NGHE_5_LESSONS.map((l) => ({ ...l, subject: 'cong-nghe', grade: 5 })),
];

export const STAGES = [
  // Tin học 3, 4, 5 — lesson stages + advanced stage
  ...TIN_HOC_3_LESSONS.map((l, i) => buildLessonStage('tin-hoc', 3, l, i)),
  buildAdvancedStage('tin-hoc', 3),
  ...TIN_HOC_4_LESSONS.map((l, i) => buildLessonStage('tin-hoc', 4, l, i)),
  buildAdvancedStage('tin-hoc', 4),
  ...TIN_HOC_5_LESSONS.map((l, i) => buildLessonStage('tin-hoc', 5, l, i)),
  buildAdvancedStage('tin-hoc', 5),
  // Công nghệ 3, 4, 5 — lesson stages + advanced stage
  ...CONG_NGHE_3_LESSONS.map((l, i) => buildLessonStage('cong-nghe', 3, l, i)),
  buildAdvancedStage('cong-nghe', 3),
  ...CONG_NGHE_4_LESSONS.map((l, i) => buildLessonStage('cong-nghe', 4, l, i)),
  buildAdvancedStage('cong-nghe', 4),
  ...CONG_NGHE_5_LESSONS.map((l, i) => buildLessonStage('cong-nghe', 5, l, i)),
  buildAdvancedStage('cong-nghe', 5),
];

export const TOPICS_BY_SUBJECT = {
  'tin-hoc': [
    'Chủ đề 1. Máy tính và em',
    'Chủ đề 2. Mạng máy tính và Internet',
    'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
    'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số',
    'Chủ đề 5. Ứng dụng tin học',
    'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính',
  ],
  'cong-nghe': [
    'Phần 1. Công nghệ và đời sống',
    'Phần 2. Thủ công kĩ thuật',
  ],
};

export const TOPICS = [
  ...TOPICS_BY_SUBJECT['tin-hoc'],
  ...TOPICS_BY_SUBJECT['cong-nghe'],
];

const LESSON_NAME_MAP = Object.fromEntries(ALL_LESSONS.map((l) => [l.id, l.title]));

export const ALL_INITIAL_QUESTIONS = [
  ...TIN_HOC_3_QUESTIONS,
  ...TIN_HOC_4_QUESTIONS,
  ...TIN_HOC_5_QUESTIONS,
  ...CONG_NGHE_3_QUESTIONS,
  ...CONG_NGHE_4_QUESTIONS,
  ...CONG_NGHE_5_QUESTIONS,
].map((q) => ({
  ...q,
  lessonName: LESSON_NAME_MAP[q.lessonId] || (q.isAdvanced ? `Nâng cao Lớp ${q.grade}` : 'Tổng hợp'),
}));
