import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Users,
  BookOpen,
  FileSpreadsheet,
  Trophy,
  LogOut,
  Plus,
  Search,
  Edit3,
  Trash2,
  Download,
  Printer,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Award,
  Sparkles,
  X,
  Wifi,
  Database,
  RotateCcw,
  Swords,
  ClipboardList,
  Flag,
  Wand2,
  Copy,
  Image as ImageIcon,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import AvatarBadge from './AvatarBadge';
import BossRaidTeacher from './BossRaidTeacher';
import BulkQuestionModal from './BulkQuestionModal';
import TeacherAssignmentsPanel from './TeacherAssignmentsPanel';
import { TeamBattleTeacher } from './TeamBattlePanel';
import AiQuestionModal from './AiQuestionModal';
import { generateTT27Comment } from '../utils/aiTeacherHelper';
import {
  awardBonusPointsRealtime,
  bulkCreateStudentsInFirestore,
  bulkSaveQuestionsRealtime,
  computeAnalytics,
  computeClassLeaderboard,
  computeLeaderboard,
  createStudentInFirestore,
  deleteQuestionRealtime,
  deleteStudentInFirestore,
  generatePin,
  saveQuestionRealtime,
  seedCurriculumQuestionsIfEmpty,
  updateStudentInFirestore,
} from '../firebase/realtimeService';

const EVAL_BADGE = {
  'Hoàn thành tốt': 'bg-emerald-100 text-emerald-800 border-emerald-300',
  'Hoàn thành': 'bg-sky-100 text-sky-800 border-sky-300',
  'Cần cố gắng': 'bg-amber-100 text-amber-800 border-amber-300',
  'Chưa tham gia': 'bg-slate-100 text-slate-600 border-slate-300',
};

export default function TeacherDashboard({
  user,
  students = [],
  classes = [],
  teachers = [],
  questions = [],
  attempts = [],
  raids = [],
  assignments = [],
  submissions = [],
  teamBattles = [],
  topics = [],
  topicsBySubject = {},
  lessons = [],
  lastSyncAt,
  onLogout,
}) {
  const [tab, setTab] = useState('overview'); // overview | students | questions | reports | leaderboard | raid
  const [toast, setToast] = useState(null);
  const [busy, setBusy] = useState(false);

  // Filters
  const [subjectScope, setSubjectScope] = useState('all');
  const [stuSearch, setStuSearch] = useState('');
  const [stuClassFilter, setStuClassFilter] = useState('all');
  const [stuPage, setStuPage] = useState(1);
  const STU_PER_PAGE = 30;

  const [qSubjectFilter, setQSubjectFilter] = useState('all');
  const [qGradeFilter, setQGradeFilter] = useState('all');
  const [qLessonFilter, setQLessonFilter] = useState('all');
  const [qDifficultyFilter, setQDifficultyFilter] = useState('all');
  const [qSearch, setQSearch] = useState('');
  const [qPage, setQPage] = useState(1);
  const Q_PER_PAGE = 20;

  const [lbClassFilter, setLbClassFilter] = useState('all');
  const [lbMode, setLbMode] = useState('individual'); // individual | classes
  const [repClassFilter, setRepClassFilter] = useState('all');

  // Modals
  const [studentModal, setStudentModal] = useState(null);
  const [bulkModal, setBulkModal] = useState(false);
  const [bulkText, setBulkText] = useState('Nguyễn Minh Quân, 3A, Nam\nTrần Bảo Ngọc, 4A, Nữ\nLê Hoàng Nam, 5A, Nam');
  const [questionModal, setQuestionModal] = useState(null);
  const [bulkQuestionModal, setBulkQuestionModal] = useState(false);
  const [aiQuestionModal, setAiQuestionModal] = useState(false);

  // Compress uploaded local image cleanly to <= 640px JPEG Data URL for Firestore question attachment (Gói 6)
  const handleQuestionImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const maxW = 640;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL('image/jpeg', 0.72);
        setQuestionModal((m) => ({ ...m, data: { ...m.data, imageUrl: compressed } }));
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast((p) => (p === msg ? null : p)), 3200);
  };

  const classList = useMemo(() => {
    const set = new Set([
      ...classes.map((c) => c.classCode),
      ...students.map((s) => s.classCode),
    ]);
    return [...set].filter(Boolean).sort((a, b) => a.localeCompare(b, 'vi'));
  }, [classes, students]);

  // Pure reactive realtime analytics & leaderboard (no cache!)
  const analytics = useMemo(
    () => computeAnalytics(students, questions, attempts, subjectScope),
    [students, questions, attempts, subjectScope]
  );

  const leaderboard = useMemo(
    () => computeLeaderboard(students, attempts, { className: lbClassFilter, subject: subjectScope }),
    [students, attempts, lbClassFilter, subjectScope]
  );

  const classLeaderboard = useMemo(
    () => computeClassLeaderboard(students, attempts, subjectScope),
    [students, attempts, subjectScope]
  );

  const activeRaidsCount = useMemo(
    () => raids.filter((r) => r.status === 'waiting' || r.status === 'active').length,
    [raids]
  );

  const scopedAttempts = useMemo(
    () =>
      subjectScope === 'all'
        ? attempts
        : attempts.filter((a) => (a.subject || 'tin-hoc') === subjectScope),
    [attempts, subjectScope]
  );

  // ============ STUDENT CRUD HANDLERS (SHARED `students` COLLECTION) ============
  const handleSaveStudent = async (e) => {
    e.preventDefault();
    const { mode, data } = studentModal;
    setBusy(true);
    try {
      if (mode === 'create') {
        await createStudentInFirestore(data, user.fullName);
        showToast(`Đã thêm realtime học sinh "${data.studentName}" lên Firebase!`);
      } else {
        await updateStudentInFirestore(data._orig, data);
        showToast(`Đã cập nhật realtime học sinh "${data.studentName}"!`);
      }
      setStudentModal(null);
    } catch (err) {
      alert('Lỗi Firebase: ' + err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleBulkImport = async () => {
    const lines = bulkText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const items = lines.map((line) => {
      const [studentName, classCode, gender, studentCode, pin] = line.split(',').map((s) => s?.trim());
      return {
        studentName,
        classCode: classCode || '3A',
        gender: gender || 'Nam',
        studentCode,
        pin,
      };
    });
    if (!items.length) return;
    setBusy(true);
    try {
      const created = await bulkCreateStudentsInFirestore(items, user.fullName);
      setBulkModal(false);
      showToast(`Đã thêm realtime ${created.length} học sinh vào Firestore!`);
    } catch (err) {
      alert('Lỗi nhập hàng loạt: ' + err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteStudent = async (stu) => {
    if (!window.confirm(`Xóa học sinh "${stu.fullName}" (${stu.studentCode || stu.classCode}) khỏi Firebase?`)) return;
    try {
      await deleteStudentInFirestore(stu.id);
      showToast(`Đã xóa học sinh ${stu.fullName} (Realtime)`);
    } catch (err) {
      alert('Lỗi xóa học sinh: ' + err.message);
    }
  };

  const handleAwardBonus = async (stu) => {
    try {
      await awardBonusPointsRealtime(stu, 50);
      showToast(`Đã thưởng +50 điểm realtime cho ${stu.fullName}!`);
    } catch (err) {
      alert('Lỗi thưởng điểm: ' + err.message);
    }
  };

  const handleResetAvatar = async (stu) => {
    if (!window.confirm(`Cho phép ${stu.fullName} tạo lại nhân vật 3D từ đầu?`)) return;
    try {
      await updateStudentInFirestore(stu, { resetAvatar: true });
      showToast(`Đã đặt lại nhân vật 3D cho ${stu.fullName}!`);
    } catch (err) {
      alert('Lỗi: ' + err.message);
    }
  };

  // ============ QUESTION CRUD HANDLERS (`robo_questions`) ============
  const handleSaveQuestion = async (e) => {
    e.preventDefault();
    const { mode, data } = questionModal;
    setBusy(true);
    try {
      await saveQuestionRealtime(mode, data);
      setQuestionModal(null);
      showToast(mode === 'create' ? 'Đã thêm câu hỏi mới realtime lên Firebase!' : 'Đã cập nhật câu hỏi realtime!');
    } catch (err) {
      alert('Lỗi lưu câu hỏi: ' + err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteQuestion = async (q) => {
    if (!window.confirm('Xóa câu hỏi này khỏi Firestore?')) return;
    try {
      await deleteQuestionRealtime(q.id);
      showToast('Đã xóa câu hỏi realtime!');
    } catch (err) {
      alert('Lỗi xóa: ' + err.message);
    }
  };

  const handleBulkSaveQuestions = async (items) => {
    setBusy(true);
    try {
      const created = await bulkSaveQuestionsRealtime(items);
      showToast(`🚀 Đã thêm hàng loạt ${created.length} câu hỏi realtime lên Firebase!`);
    } finally {
      setBusy(false);
    }
  };

  const handleSeedQuestions = async () => {
    setBusy(true);
    try {
      const res = await seedCurriculumQuestionsIfEmpty();
      showToast(
        res.seeded
          ? `Đã nạp thành công ${res.count} câu hỏi SGK Kết nối tri thức lên Firestore!`
          : 'Ngân hàng câu hỏi SGK trên Firestore đã có sẵn!'
      );
    } catch (err) {
      alert('Lỗi nạp câu hỏi SGK: ' + err.message);
    } finally {
      setBusy(false);
    }
  };

  // ============ CSV REPORT EXPORT ============
  const exportCSV = () => {
    const rows = (analytics?.studentReports || []).filter(
      (r) => repClassFilter === 'all' || r.className === repClassFilter
    );
    const headers = [
      'STT',
      'Mã HS',
      'Họ và tên',
      'Lớp',
      'Đã tạo nhân vật 3D',
      'Số lượt chơi',
      'Quái đã diệt',
      'Số ải xong',
      'Tổng Sao',
      'Tổng Điểm',
      'Tỷ lệ đúng (%)',
      'Xếp loại (TT27)',
      'Nhận xét gợi ý (TT27)',
    ];
    const csvLines = [
      headers.join(','),
      ...rows.map((r, idx) => {
        const stuObj = students.find((s) => s.id === r.id);
        const comment = generateTT27Comment(r, stuObj).replace(/"/g, '""');
        return [
          idx + 1,
          `"${r.studentCode || ''}"`,
          `"${r.fullName}"`,
          r.className,
          r.avatarCreated ? 'Có' : 'Chưa',
          r.attemptsCount,
          r.monstersDefeated,
          r.stagesCompleted,
          r.stars,
          r.totalScore,
          `${r.accuracy}%`,
          `"${r.evaluation}"`,
          `"${comment}"`,
        ].join(',');
      }),
    ];
    const blob = new Blob(['\uFEFF' + csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `BaoCao_Realtime_SonHa_${subjectScope}_${repClassFilter}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Đã xuất báo cáo CSV chuẩn Excel tiếng Việt!');
  };

  // Filtered lists
  const filteredStudents = useMemo(() => {
    const kw = stuSearch.trim().toLowerCase();
    return students.filter((s) => {
      const matchClass = stuClassFilter === 'all' || s.classCode === stuClassFilter;
      const matchKw =
        !kw ||
        s.fullName.toLowerCase().includes(kw) ||
        String(s.studentCode || '').toLowerCase().includes(kw) ||
        String(s.pin || '').toLowerCase().includes(kw) ||
        s.classCode.toLowerCase().includes(kw);
      return matchClass && matchKw;
    });
  }, [students, stuClassFilter, stuSearch]);

  const totalStuPages = Math.max(1, Math.ceil(filteredStudents.length / STU_PER_PAGE));
  const safeStuPage = Math.min(stuPage, totalStuPages);
  const pagedStudents = filteredStudents.slice(
    (safeStuPage - 1) * STU_PER_PAGE,
    safeStuPage * STU_PER_PAGE
  );

  const filterLessonOptions = lessons.filter((l) => {
    const matchS = qSubjectFilter === 'all' || l.subject === qSubjectFilter;
    const matchG = qGradeFilter === 'all' || String(l.grade) === String(qGradeFilter);
    return matchS && matchG;
  });

  const filteredQuestions = useMemo(() => {
    const kw = qSearch.trim().toLowerCase();
    return questions.filter((q) => {
      const matchS = qSubjectFilter === 'all' || (q.subject || 'tin-hoc') === qSubjectFilter;
      const matchG = qGradeFilter === 'all' || String(q.grade) === String(qGradeFilter);
      const matchL =
        qLessonFilter === 'all' ||
        (qLessonFilter === 'advanced-only'
          ? Boolean(q.isAdvanced) || q.difficulty === 'Khó'
          : q.lessonId === qLessonFilter);
      const matchD = qDifficultyFilter === 'all' || q.difficulty === qDifficultyFilter;
      const matchKw =
        !kw ||
        q.question.toLowerCase().includes(kw) ||
        (q.topic || '').toLowerCase().includes(kw) ||
        (q.lessonName || '').toLowerCase().includes(kw);
      return matchS && matchG && matchL && matchD && matchKw;
    });
  }, [questions, qSubjectFilter, qGradeFilter, qLessonFilter, qDifficultyFilter, qSearch]);

  const totalQPages = Math.max(1, Math.ceil(filteredQuestions.length / Q_PER_PAGE));
  const safeQPage = Math.min(qPage, totalQPages);
  const pagedQuestions = filteredQuestions.slice(
    (safeQPage - 1) * Q_PER_PAGE,
    safeQPage * Q_PER_PAGE
  );

  const filteredReports = (analytics?.studentReports || []).filter(
    (r) => repClassFilter === 'all' || r.className === repClassFilter
  );

  const navItems = [
    { id: 'overview', label: 'Thống kê tổng quan', icon: BarChart3 },
    { id: 'raid', label: `Đấu Trùm Cả Lớp${activeRaidsCount ? ` (${activeRaidsCount})` : ''}`, icon: Swords },
    { id: 'teams', label: 'Đấu Tổ 3D (4 Tổ)', icon: Flag },
    { id: 'assignments', label: `Giao bài & KT 15p (${assignments.length})`, icon: ClipboardList },
    { id: 'students', label: `Quản lý Học sinh (${students.length})`, icon: Users },
    { id: 'questions', label: `Ngân hàng SGK (${questions.length})`, icon: BookOpen },
    { id: 'reports', label: 'Báo cáo & Nhận xét TT27', icon: FileSpreadsheet },
    { id: 'leaderboard', label: 'Xếp Hạng & Thi đua Lớp', icon: Trophy },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col lg:flex-row">
      {/* LEFT SIDEBAR (Sticky full-height on desktop, compact horizontal tab bar on tablet/mobile) */}
      <aside className="no-print w-full lg:w-64 lg:h-screen lg:sticky lg:top-0 bg-slate-900 text-white flex flex-col justify-between shrink-0 z-20">
        <div>
          <div className="px-4 py-3.5 lg:p-5 border-b border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center text-lg shadow-lg shrink-0">
                🧊
              </div>
              <div className="min-w-0">
                <div className="font-game font-bold text-base lg:text-lg leading-tight truncate">
                  RoboTin Học <span className="text-yellow-400">GV</span>
                </div>
                <div className="text-[11px] text-emerald-300 font-bold flex items-center gap-1">
                  <Wifi className="w-3 h-3 animate-pulse shrink-0" /> Trực tuyến • {user.school}
                </div>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="lg:hidden px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" /> Thoát
            </button>
          </div>

          <div className="hidden lg:block px-4 py-3 border-b border-white/10 bg-slate-800/50">
            <div className="text-[11px] text-slate-400 font-bold">Giáo viên phụ trách</div>
            <div className="font-extrabold text-sm text-white truncate">{user.fullName}</div>
            {lastSyncAt && (
              <div className="text-[11px] text-emerald-400 mt-1 font-semibold">
                🟢 Đồng bộ lúc {lastSyncAt.toLocaleTimeString('vi-VN')}
              </div>
            )}
          </div>

          <nav className="p-2.5 lg:p-3 flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible no-scrollbar">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`lg:w-full px-3.5 py-2 lg:py-2.5 rounded-xl font-bold text-xs lg:text-sm flex items-center gap-2 lg:gap-3 transition cursor-pointer shrink-0 whitespace-nowrap ${
                    active
                      ? 'bg-sky-500 text-slate-950 shadow-md'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block p-4 border-t border-white/10 space-y-2">
          <div className="px-3 py-2 rounded-xl bg-slate-800/70 text-[11px] text-slate-300 font-semibold">
            <Database className="w-3.5 h-3.5 inline text-sky-400 mr-1" />
            {teachers.length} GV • {classList.length} lớp • {students.length} HS live
          </div>
          <button
            onClick={onLogout}
            className="w-full py-2.5 px-3 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 text-rose-300 text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Đăng xuất
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-4 md:p-7 overflow-y-auto">
        {toast && (
          <div className="no-print fixed top-4 right-4 z-50 px-5 py-3 rounded-2xl bg-slate-900 text-white font-bold text-sm shadow-2xl border border-emerald-400/50 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            {toast}
          </div>
        )}

        {/* ==================== TAB 1: OVERVIEW ==================== */}
        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl md:text-3xl font-black text-slate-900">
                  Thống Kê Học Tập Realtime — {user.school}
                </h1>
                <p className="text-slate-500 text-sm font-semibold mt-0.5">
                  Dữ liệu cập nhật trực tiếp từ Firebase Firestore (không lưu bộ nhớ đệm), dùng chung danh sách {students.length} học sinh thực tế.
                </p>
              </div>
              <div className="flex items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs">
                {[
                  { id: 'all', label: 'Tất cả 2 môn' },
                  { id: 'tin-hoc', label: '💻 Tin học' },
                  { id: 'cong-nghe', label: '🔧 Công nghệ' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSubjectScope(opt.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                      subjectScope === opt.id
                        ? 'bg-sky-600 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
              {[
                {
                  label: 'Tổng học sinh (Firebase)',
                  val: analytics.summary.totalStudents,
                  sub: `${analytics.summary.studentsWithAvatar} em đã tạo nhân vật 3D`,
                  color: 'border-l-sky-500',
                },
                {
                  label: 'Lượt vượt ải 3D',
                  val: analytics.summary.totalAttempts,
                  sub: 'Ghi nhận realtime',
                  color: 'border-l-indigo-500',
                },
                {
                  label: 'Tỷ lệ đúng TB',
                  val: `${analytics.summary.avgAccuracy}%`,
                  sub: 'Trên các lượt đã chơi',
                  color: 'border-l-emerald-500',
                },
                {
                  label: 'Ngân hàng câu hỏi',
                  val: analytics.summary.totalQuestions,
                  sub: `Tin học: ${analytics.summary.tinHocQuestions} • Công nghệ: ${analytics.summary.congNgheQuestions}`,
                  color: 'border-l-amber-500',
                },
                {
                  label: 'Quái vật đã diệt',
                  val: analytics.summary.totalMonstersDefeated,
                  sub: 'Tổng thành tích toàn trường',
                  color: 'border-l-rose-500',
                },
              ].map((k, i) => (
                <div
                  key={i}
                  className={`bg-white rounded-2xl p-4 shadow-sm border border-slate-200 border-l-4 ${k.color}`}
                >
                  <div className="text-xs font-extrabold uppercase text-slate-500">{k.label}</div>
                  <div className="text-3xl font-black text-slate-900 mt-1">{k.val}</div>
                  <div className="text-xs font-semibold text-slate-500 mt-1">{k.sub}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
                <h2 className="text-base font-black text-slate-900 mb-1">
                  Tỷ lệ trả lời đúng (%) theo Chủ đề / Phần SGK{' '}
                  {subjectScope === 'tin-hoc'
                    ? 'Tin học'
                    : subjectScope === 'cong-nghe'
                    ? 'Công nghệ'
                    : 'Tin học & Công nghệ'}
                </h2>
                <p className="text-xs text-slate-500 mb-4">
                  Tự động cập nhật realtime ngay khi học sinh hoàn thành lượt chơi 3D.
                </p>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={analytics.topicStats} margin={{ top: 5, right: 10, left: -15, bottom: 28 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="shortTopic" tick={{ fontSize: 11 }} angle={-14} textAnchor="end" interval={0} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                      <Tooltip formatter={(v) => [`${v}%`, 'Tỷ lệ đúng']} />
                      <Bar dataKey="accuracy" name="Tỷ lệ đúng (%)" fill="#0284c7" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
                <h2 className="text-base font-black text-slate-900 mb-1">
                  Thống kê Điểm TB & Độ chính xác theo từng Lớp ({classList.length} lớp)
                </h2>
                <p className="text-xs text-slate-500 mb-4">
                  Tổng hợp trực tiếp từ danh sách lớp của Trường {user.school}.
                </p>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={analytics.classStats} margin={{ top: 5, right: 10, left: -10, bottom: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="className" tick={{ fontSize: 11, fontWeight: 700 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="avgScore" name="Điểm TB" fill="#6366f1" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="accuracy" name="Chính xác (%)" fill="#10b981" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
              <h2 className="text-base font-black text-slate-900 flex items-center gap-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                Top câu hỏi học sinh hay trả lời sai (Realtime)
              </h2>
              {analytics.hardestQuestions.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Chưa có câu trả lời sai nào được ghi nhận trên hệ thống realtime mới.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {analytics.hardestQuestions.map((hq, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="flex-1 min-w-[240px]">
                        <div className="text-xs font-bold text-amber-800">
                          {hq.subject === 'cong-nghe' ? '🔧 Công nghệ' : '💻 Tin học'} Lớp {hq.grade}
                          {hq.lessonName ? ` • ${hq.lessonName}` : ''} • {hq.topic}
                        </div>
                        <div className="font-bold text-sm text-slate-900 mt-0.5">{hq.question}</div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-700 font-black text-xs">
                        Sai {hq.wrong}/{hq.total} lượt ({hq.wrongRate}%)
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 2: STUDENT MANAGEMENT (SHARED FIRESTORE `students`) ==================== */}
        {tab === 'students' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-black text-slate-900">
                  Quản Lý Tài Khoản Học Sinh ({students.length} HS trên Firebase)
                </h1>
                <p className="text-sm text-slate-500 font-semibold">
                  Dùng chung trực tiếp collection <code className="bg-slate-200 px-1.5 py-0.5 rounded font-mono text-xs">students</code> — mọi thêm/sửa/xóa đồng bộ realtime ngay lập tức.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setBulkModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Upload className="w-4 h-4" /> Nhập nhanh cả lớp
                </button>
                <button
                  onClick={() =>
                    setStudentModal({
                      mode: 'create',
                      data: {
                        studentName: '',
                        classCode: stuClassFilter === 'all' ? '3A' : stuClassFilter,
                        studentCode: '',
                        gender: 'Nam',
                        pin: generatePin(6),
                        note: '',
                      },
                    })
                  }
                  className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Plus className="w-4 h-4" /> Thêm học sinh
                </button>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  value={stuSearch}
                  onChange={(e) => {
                    setStuSearch(e.target.value);
                    setStuPage(1);
                  }}
                  placeholder="Tìm theo họ tên, mã HS (5B-02), mã PIN hoặc lớp..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>
              <select
                value={stuClassFilter}
                onChange={(e) => {
                  setStuClassFilter(e.target.value);
                  setStuPage(1);
                }}
                className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
              >
                <option value="all">Tất cả các lớp ({students.length} HS)</option>
                {classList.map((c) => (
                  <option key={c} value={c}>
                    Lớp {c} ({students.filter((s) => s.classCode === c).length} HS)
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-extrabold">
                    <tr>
                      <th className="py-3.5 px-4">Học sinh & Nhân vật 3D</th>
                      <th className="py-3.5 px-3">Lớp</th>
                      <th className="py-3.5 px-3">Mã HS / Mã PIN</th>
                      <th className="py-3.5 px-3">Nhân vật 3D</th>
                      <th className="py-3.5 px-3">Thành tích 3D</th>
                      <th className="py-3.5 px-4 text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {pagedStudents.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50/80">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <AvatarBadge avatar={s.avatar} size={40} />
                            <div>
                              <div className="font-extrabold text-slate-900">{s.fullName}</div>
                              <div className="text-xs text-slate-500">
                                {s.avatarCreated ? `🎮 ${s.avatar?.nickname}` : s.gender || 'Chưa tạo biệt danh'}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 font-extrabold text-indigo-700">{s.classCode}</td>
                        <td className="py-3 px-3">
                          <div className="font-mono text-xs font-bold text-slate-800">{s.studentCode || '-'}</div>
                          <div className="font-mono text-[11px] font-bold text-emerald-700">PIN: {s.pin || '-'}</div>
                        </td>
                        <td className="py-3 px-3">
                          {s.avatarCreated ? (
                            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                              Đã tạo 3D
                            </span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                              Chờ tạo lần đầu
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3">
                          <div className="font-black text-slate-900">{s.stats?.totalScore || 0} điểm</div>
                          <div className="text-xs text-slate-500">
                            {s.stats?.stars || 0}⭐ • {s.stats?.monstersDefeated || 0} quái •{' '}
                            {s.stats?.stagesCompleted?.length || 0} ải
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleAwardBonus(s)}
                              className="p-2 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 cursor-pointer"
                              title="Thưởng +50 điểm realtime"
                            >
                              <Sparkles className="w-4 h-4" />
                            </button>
                            {s.avatarCreated && (
                              <button
                                onClick={() => handleResetAvatar(s)}
                                className="p-2 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 cursor-pointer"
                                title="Cho phép tạo lại nhân vật 3D"
                              >
                                <RotateCcw className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              onClick={() =>
                                setStudentModal({
                                  mode: 'edit',
                                  data: {
                                    _orig: s,
                                    studentName: s.fullName,
                                    classCode: s.classCode,
                                    studentCode: s.studentCode,
                                    gender: s.gender || 'Nam',
                                    pin: s.pin,
                                    note: s.note || '',
                                  },
                                })
                              }
                              className="p-2 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 cursor-pointer"
                              title="Sửa thông tin / Đổi mã PIN"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteStudent(s)}
                              className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer"
                              title="Xóa học sinh"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {totalStuPages > 1 && (
                <div className="p-3.5 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-slate-600">
                  <span>
                    Hiển thị {(safeStuPage - 1) * STU_PER_PAGE + 1}–
                    {Math.min(safeStuPage * STU_PER_PAGE, filteredStudents.length)} / {filteredStudents.length} học sinh
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      disabled={safeStuPage <= 1}
                      onClick={() => setStuPage((p) => Math.max(1, p - 1))}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 cursor-pointer"
                    >
                      ← Trang trước
                    </button>
                    <span>
                      Trang {safeStuPage} / {totalStuPages}
                    </span>
                    <button
                      disabled={safeStuPage >= totalStuPages}
                      onClick={() => setStuPage((p) => Math.min(totalStuPages, p + 1))}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 cursor-pointer"
                    >
                      Trang sau →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 3: QUESTION BANK EDITOR (`robo_questions`) ==================== */}
        {tab === 'questions' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-black text-slate-900">
                  Ngân Hàng Câu Hỏi SGK Realtime ({questions.length} câu)
                </h1>
                <p className="text-sm text-slate-500 font-semibold">
                  Lưu trực tiếp trên Firestore <code className="bg-slate-200 px-1.5 py-0.5 rounded font-mono text-xs">robo_questions</code> — chuẩn SGK Kết nối tri thức Tin học & Công nghệ Lớp 3–5.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {questions.length === 0 && (
                  <button
                    disabled={busy}
                    onClick={handleSeedQuestions}
                    className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-sm flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <Database className="w-4 h-4" /> Nạp 282 câu SGK lên Firestore
                  </button>
                )}
                <button
                  onClick={() => setAiQuestionModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Wand2 className="w-4 h-4" /> AI sinh câu hỏi
                </button>
                <button
                  onClick={() => setBulkQuestionModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Upload className="w-4 h-4" /> Nhập nhanh nhiều câu hỏi
                </button>
                <button
                  onClick={() => {
                    const defaultSubj = qSubjectFilter === 'all' ? 'tin-hoc' : qSubjectFilter;
                    const defaultGrade = qGradeFilter === 'all' ? 3 : Number(qGradeFilter);
                    const firstLesson = lessons.find(
                      (l) => l.subject === defaultSubj && Number(l.grade) === defaultGrade
                    );
                    setQuestionModal({
                      mode: 'create',
                      data: {
                        subject: defaultSubj,
                        grade: defaultGrade,
                        lessonId: firstLesson?.id || `${defaultSubj === 'cong-nghe' ? 'cn' : 'th'}${defaultGrade}-b01`,
                        topic: firstLesson?.topic || topicsBySubject[defaultSubj]?.[0] || topics[0] || '',
                        difficulty: 'Dễ',
                        isAdvanced: false,
                        question: '',
                        options: ['', '', '', ''],
                        correctIndex: 0,
                        explanation: '',
                        points: 100,
                      },
                    });
                  }}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Plus className="w-4 h-4" /> Soạn câu hỏi mới
                </button>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  value={qSearch}
                  onChange={(e) => setQSearch(e.target.value)}
                  placeholder="Tìm nội dung câu hỏi hoặc tên bài học..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>
              <select
                value={qSubjectFilter}
                onChange={(e) => {
                  setQSubjectFilter(e.target.value);
                  setQLessonFilter('all');
                }}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
              >
                <option value="all">Cả 2 môn ({questions.length} câu)</option>
                <option value="tin-hoc">💻 Môn Tin học</option>
                <option value="cong-nghe">🔧 Môn Công nghệ</option>
              </select>
              <select
                value={qGradeFilter}
                onChange={(e) => {
                  setQGradeFilter(e.target.value);
                  setQLessonFilter('all');
                }}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
              >
                <option value="all">Tất cả khối</option>
                <option value="3">Lớp 3</option>
                <option value="4">Lớp 4</option>
                <option value="5">Lớp 5</option>
              </select>
              <select
                value={qLessonFilter}
                onChange={(e) => setQLessonFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white max-w-[260px]"
              >
                <option value="all">Tất cả bài học SGK</option>
                <option value="advanced-only">🔥 Chỉ câu hỏi Nâng cao</option>
                {filterLessonOptions.map((l) => (
                  <option key={l.id} value={l.id}>
                    [{l.subject === 'cong-nghe' ? 'CN' : 'TH'}{l.grade}] {l.title}
                  </option>
                ))}
              </select>
              <select
                value={qDifficultyFilter}
                onChange={(e) => setQDifficultyFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
              >
                <option value="all">Mọi độ khó</option>
                <option value="Dễ">Dễ</option>
                <option value="Trung bình">Trung bình</option>
                <option value="Khó">Khó</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500">
              <span>
                Đang hiển thị <strong className="text-slate-900">{filteredQuestions.length}</strong> / {questions.length} câu hỏi realtime
                {totalQPages > 1 && ` (Trang ${safeQPage}/${totalQPages})`}
              </span>
              {totalQPages > 1 && (
                <div className="flex items-center gap-1.5">
                  <button
                    disabled={safeQPage <= 1}
                    onClick={() => setQPage((p) => Math.max(1, p - 1))}
                    className="px-3 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                  >
                    ← Trang trước
                  </button>
                  <button
                    disabled={safeQPage >= totalQPages}
                    onClick={() => setQPage((p) => Math.min(totalQPages, p + 1))}
                    className="px-3 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                  >
                    Trang sau →
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {pagedQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:border-sky-300 transition space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-lg text-xs font-black ${
                          q.subject === 'cong-nghe'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-sky-100 text-sky-800'
                        }`}
                      >
                        {q.subject === 'cong-nghe' ? '🔧 Công nghệ' : '💻 Tin học'} Lớp {q.grade}
                      </span>
                      {q.lessonName && (
                        <span className="px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-800 text-xs font-bold">
                          {q.lessonName}
                        </span>
                      )}
                      {q.isAdvanced && (
                        <span className="px-2.5 py-1 rounded-lg bg-fuchsia-100 text-fuchsia-800 text-xs font-black">
                          🔥 Nâng cao
                        </span>
                      )}
                      <span
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                          q.difficulty === 'Dễ'
                            ? 'bg-emerald-100 text-emerald-700'
                            : q.difficulty === 'Trung bình'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {q.difficulty} • +{q.points}đ
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() =>
                          setQuestionModal({
                            mode: 'edit',
                            data: { ...q, options: [...q.options] },
                          })
                        }
                        className="px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Sửa
                      </button>
                      <button
                        onClick={() => handleDeleteQuestion(q)}
                        className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Xóa
                      </button>
                    </div>
                  </div>

                  <div className="font-extrabold text-slate-900 text-base">
                    Câu {(safeQPage - 1) * Q_PER_PAGE + idx + 1}: {q.question}
                  </div>

                  {q.imageUrl && (
                    <img
                      src={q.imageUrl}
                      alt="Minh họa câu hỏi"
                      className="max-h-44 rounded-xl border border-slate-200 object-contain bg-slate-50"
                    />
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => {
                      const isCorrect = oi === q.correctIndex;
                      return (
                        <div
                          key={oi}
                          className={`px-3.5 py-2 rounded-xl text-sm border flex items-center gap-2 ${
                            isCorrect
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-extrabold'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          <span className="font-black">{['A', 'B', 'C', 'D'][oi]}.</span>
                          <span>{opt}</span>
                          {isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 ml-auto shrink-0" />}
                        </div>
                      );
                    })}
                  </div>

                  {q.explanation && (
                    <div className="text-xs text-slate-600 bg-sky-50/70 px-3.5 py-2 rounded-xl border border-sky-100">
                      <strong className="text-sky-800">Giải thích SGK:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {totalQPages > 1 && (
              <div className="flex items-center justify-between bg-white px-4 py-3 rounded-2xl border border-slate-200 text-xs font-bold">
                <span className="text-slate-500">
                  Hiển thị {(safeQPage - 1) * Q_PER_PAGE + 1}–{Math.min(safeQPage * Q_PER_PAGE, filteredQuestions.length)} trên {filteredQuestions.length} câu hỏi
                </span>
                <div className="flex items-center gap-2">
                  <button
                    disabled={safeQPage <= 1}
                    onClick={() => setQPage((p) => Math.max(1, p - 1))}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 cursor-pointer"
                  >
                    ← Trang trước
                  </button>
                  <span className="text-slate-700">
                    Trang {safeQPage} / {totalQPages}
                  </span>
                  <button
                    disabled={safeQPage >= totalQPages}
                    onClick={() => setQPage((p) => Math.min(totalQPages, p + 1))}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 cursor-pointer"
                  >
                    Trang sau →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 4: REPORTS & EXPORT ==================== */}
        {tab === 'reports' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-black text-slate-900">Báo Cáo Kết Quả Realtime (Chuẩn TT27)</h1>
                <p className="text-sm text-slate-500 font-semibold">
                  Tổng hợp đánh giá từng học sinh {user.school}, hỗ trợ xuất Excel tiếng Việt và in trực tiếp.
                </p>
              </div>
              <div className="no-print flex flex-wrap gap-2">
                <select
                  value={subjectScope}
                  onChange={(e) => setSubjectScope(e.target.value)}
                  className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
                >
                  <option value="all">Tất cả 2 môn</option>
                  <option value="tin-hoc">💻 Môn Tin học</option>
                  <option value="cong-nghe">🔧 Môn Công nghệ</option>
                </select>
                <select
                  value={repClassFilter}
                  onChange={(e) => setRepClassFilter(e.target.value)}
                  className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
                >
                  <option value="all">Toàn trường ({students.length} HS)</option>
                  {classList.map((c) => (
                    <option key={c} value={c}>
                      Lớp {c}
                    </option>
                  ))}
                </select>
                <button
                  onClick={exportCSV}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Download className="w-4 h-4" /> Xuất Excel (.CSV)
                </button>
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Printer className="w-4 h-4" /> In báo cáo
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
              {['Hoàn thành tốt', 'Hoàn thành', 'Cần cố gắng', 'Chưa tham gia'].map((level) => {
                const count = filteredReports.filter((r) => r.evaluation === level).length;
                return (
                  <div key={level} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold border ${EVAL_BADGE[level]}`}>
                      {level}
                    </span>
                    <div className="text-3xl font-black text-slate-900 mt-2">{count}</div>
                    <div className="text-xs text-slate-500 font-semibold">học sinh</div>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="font-black text-slate-900">
                  Bảng tổng hợp ({repClassFilter === 'all' ? 'Toàn trường — Top 100 hiển thị' : `Lớp ${repClassFilter}`})
                </h2>
                <span className="text-xs font-bold text-slate-500">
                  Ngày lập: {new Date().toLocaleDateString('vi-VN')}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-extrabold">
                    <tr>
                      <th className="py-3 px-4">STT</th>
                      <th className="py-3 px-4">Họ và tên</th>
                      <th className="py-3 px-3">Lớp</th>
                      <th className="py-3 px-3">Số lượt</th>
                      <th className="py-3 px-3">Ải xong</th>
                      <th className="py-3 px-3">Tổng điểm</th>
                      <th className="py-3 px-3">Tỷ lệ đúng</th>
                      <th className="py-3 px-4">Đánh giá (TT27)</th>
                      <th className="py-3 px-4">Nhận xét gợi ý TT27 (Gói 9)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredReports.slice(0, repClassFilter === 'all' ? 100 : 200).map((r, i) => {
                      const stuObj = students.find((s) => s.id === r.id);
                      const comment = generateTT27Comment(r, stuObj);
                      return (
                      <tr key={r.id}>
                        <td className="py-3 px-4 font-bold text-slate-500">{i + 1}</td>
                        <td className="py-3 px-4 font-extrabold text-slate-900">{r.fullName}</td>
                        <td className="py-3 px-3 font-bold text-indigo-700">{r.className}</td>
                        <td className="py-3 px-3">{r.attemptsCount}</td>
                        <td className="py-3 px-3">{r.stagesCompleted} ải</td>
                        <td className="py-3 px-3 font-black">{r.totalScore}</td>
                        <td className="py-3 px-3 font-bold text-emerald-700">{r.accuracy}%</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-extrabold border whitespace-nowrap ${
                              EVAL_BADGE[r.evaluation]
                            }`}
                          >
                            {r.evaluation}
                          </span>
                        </td>
                        <td className="py-3 px-4 max-w-xs">
                          <div className="flex items-start gap-1.5">
                            <p className="text-[11px] text-slate-600 leading-snug line-clamp-2">{comment}</p>
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard?.writeText(comment);
                                showToast(`📋 Đã copy nhận xét TT27 của ${r.fullName}!`);
                              }}
                              title="Copy nhận xét vào học bạ"
                              className="p-1.5 rounded-lg bg-slate-100 hover:bg-indigo-100 text-slate-600 hover:text-indigo-700 shrink-0 cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-200">
                <h2 className="font-black text-slate-900">Nhật ký lượt chơi vượt ải 3D gần đây (Realtime)</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-extrabold">
                    <tr>
                      <th className="py-3 px-4">Học sinh</th>
                      <th className="py-3 px-3">Lớp</th>
                      <th className="py-3 px-3">Ải 3D</th>
                      <th className="py-3 px-3">Đúng / Tổng</th>
                      <th className="py-3 px-3">Điểm</th>
                      <th className="py-3 px-3">Thời lượng</th>
                      <th className="py-3 px-4">Thời điểm</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {scopedAttempts.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-6 text-center text-slate-400 font-semibold">
                          Chưa có lượt chơi 3D nào được ghi nhận.
                        </td>
                      </tr>
                    ) : (
                      scopedAttempts.slice(0, 20).map((a) => (
                        <tr key={a.id}>
                          <td className="py-2.5 px-4 font-bold text-slate-900">{a.studentName}</td>
                          <td className="py-2.5 px-3 font-bold text-indigo-700">{a.classCode}</td>
                          <td className="py-2.5 px-3">
                            <span
                              className={`mr-1.5 px-1.5 py-0.5 rounded text-[11px] font-black ${
                                a.subject === 'cong-nghe'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-sky-100 text-sky-800'
                              }`}
                            >
                              {a.subject === 'cong-nghe' ? 'CN' : 'TH'}
                            </span>
                            {a.stageName}
                          </td>
                          <td className="py-2.5 px-3 font-bold text-emerald-700">
                            {a.correctCount}/{a.totalQuestions}
                          </td>
                          <td className="py-2.5 px-3 font-black">{a.score}</td>
                          <td className="py-2.5 px-3 text-slate-500">{a.durationSeconds}s</td>
                          <td className="py-2.5 px-4 text-xs text-slate-500">
                            {new Date(a.createdAt).toLocaleString('vi-VN')}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB: 4-TEAM BATTLE (GÓI 7) ==================== */}
        {tab === 'teams' && (
          <TeamBattleTeacher
            user={user}
            teamBattles={teamBattles}
            questions={questions}
            classList={classList}
            onToast={showToast}
          />
        )}

        {/* ==================== TAB: TIMED ASSIGNMENTS / 15-MIN QUIZZES (GÓI 5) ==================== */}
        {tab === 'assignments' && (
          <TeacherAssignmentsPanel
            user={user}
            assignments={assignments}
            submissions={submissions}
            questions={questions}
            lessons={lessons}
            classList={classList}
            onToast={showToast}
          />
        )}

        {/* ==================== TAB: CLASSROOM BOSS RAID ==================== */}
        {tab === 'raid' && (
          <BossRaidTeacher
            user={user}
            raids={raids}
            questions={questions}
            lessons={lessons}
            classList={classList}
            onToast={showToast}
          />
        )}

        {/* ==================== TAB 5: LEADERBOARD ==================== */}
        {tab === 'leaderboard' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                  <Trophy className="w-7 h-7 text-amber-500" />{' '}
                  {lbMode === 'classes'
                    ? `Thi Đua Giữa Các Lớp Realtime — ${user.school}`
                    : `Bảng Xếp Hạng Realtime — ${user.school}`}
                </h1>
                <p className="text-sm text-slate-500 font-semibold">
                  Cập nhật tức thì từng giây khi học sinh vượt ải hoặc nhận điểm thưởng khen ngợi!
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <div className="flex items-center bg-white border border-slate-300 rounded-xl p-1">
                  <button
                    onClick={() => setLbMode('individual')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                      lbMode === 'individual' ? 'bg-slate-900 text-white' : 'text-slate-600'
                    }`}
                  >
                    👤 Xếp hạng Cá nhân
                  </button>
                  <button
                    onClick={() => setLbMode('classes')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                      lbMode === 'classes' ? 'bg-slate-900 text-white' : 'text-slate-600'
                    }`}
                  >
                    🏫 Thi đua Giữa Các Lớp ({classLeaderboard.length})
                  </button>
                </div>

                <select
                  value={subjectScope}
                  onChange={(e) => setSubjectScope(e.target.value)}
                  className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
                >
                  <option value="all">Tất cả 2 môn</option>
                  <option value="tin-hoc">💻 Môn Tin học</option>
                  <option value="cong-nghe">🔧 Môn Công nghệ</option>
                </select>
                {lbMode === 'individual' && (
                  <select
                    value={lbClassFilter}
                    onChange={(e) => setLbClassFilter(e.target.value)}
                    className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
                  >
                    <option value="all">Toàn trường (Top 50)</option>
                    {classList.map((c) => (
                      <option key={c} value={c}>
                        Lớp {c}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            {lbMode === 'classes' ? (
              <div className="space-y-5">
                {classLeaderboard.length >= 3 && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    {[classLeaderboard[1], classLeaderboard[0], classLeaderboard[2]].map((cls, i) => {
                      const rank = i === 1 ? 1 : i === 0 ? 2 : 3;
                      const styles =
                        rank === 1
                          ? 'bg-gradient-to-b from-amber-50 to-yellow-100 border-amber-400 md:-mt-4 ring-2 ring-amber-300'
                          : rank === 2
                          ? 'bg-gradient-to-b from-slate-50 to-slate-200 border-slate-300'
                          : 'bg-gradient-to-b from-orange-50 to-amber-100 border-orange-300';
                      return (
                        <div
                          key={cls.className}
                          className={`rounded-3xl p-5 border-2 text-center shadow-md space-y-2 ${styles}`}
                        >
                          <div className="text-3xl">{rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉'}</div>
                          <div className="font-black text-2xl text-slate-900">🏫 Lớp {cls.className}</div>
                          <div className="text-2xl font-black text-indigo-700">{cls.totalScore} điểm</div>
                          <div className="text-xs font-bold text-slate-600">
                            {cls.totalStars} ⭐ • {cls.participatingCount}/{cls.studentCount} HS tham gia • TB chính xác {cls.avgAccuracy}%
                          </div>
                          {cls.mvp && (
                            <div className="text-xs font-extrabold text-emerald-700">
                              👑 MVP: {cls.mvp.fullName} ({cls.mvp.totalScore}đ)
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-extrabold">
                        <tr>
                          <th className="py-3.5 px-4">Hạng</th>
                          <th className="py-3.5 px-4">Lớp</th>
                          <th className="py-3.5 px-3">Tham gia / Sĩ số</th>
                          <th className="py-3.5 px-3">TB Chính xác</th>
                          <th className="py-3.5 px-3">Tổng Sao</th>
                          <th className="py-3.5 px-3">Tổng Quái diệt</th>
                          <th className="py-3.5 px-3">Tổng Điểm Lớp</th>
                          <th className="py-3.5 px-4">Học sinh Dẫn đầu (MVP)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {classLeaderboard.map((cls, idx) => (
                          <tr key={cls.className} className="hover:bg-slate-50">
                            <td className="py-3 px-4 font-black text-base text-slate-700">#{idx + 1}</td>
                            <td className="py-3 px-4 font-black text-indigo-700 text-base">
                              🏫 Lớp {cls.className}
                            </td>
                            <td className="py-3 px-3 font-bold">
                              {cls.participatingCount} / {cls.studentCount} HS
                            </td>
                            <td className="py-3 px-3 font-bold text-emerald-700">{cls.avgAccuracy}%</td>
                            <td className="py-3 px-3 font-bold text-amber-600">{cls.totalStars} ⭐</td>
                            <td className="py-3 px-3">{cls.totalMonsters} 👾</td>
                            <td className="py-3 px-3 font-black text-indigo-700 text-base">
                              {cls.totalScore}
                            </td>
                            <td className="py-3 px-4 text-xs font-bold text-slate-700">
                              {cls.mvp ? `👑 ${cls.mvp.fullName} (${cls.mvp.totalScore}đ)` : '-'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : (
              <>
            {leaderboard.length >= 3 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                {[leaderboard[1], leaderboard[0], leaderboard[2]].map((stu, i) => {
                  const rank = i === 1 ? 1 : i === 0 ? 2 : 3;
                  const styles =
                    rank === 1
                      ? 'bg-gradient-to-b from-amber-50 to-yellow-100 border-amber-400 md:-mt-4 ring-2 ring-amber-300'
                      : rank === 2
                      ? 'bg-gradient-to-b from-slate-50 to-slate-200 border-slate-300'
                      : 'bg-gradient-to-b from-orange-50 to-amber-100 border-orange-300';
                  return (
                    <div
                      key={stu.id}
                      className={`rounded-3xl p-5 border-2 text-center shadow-md space-y-2 ${styles}`}
                    >
                      <div className="text-3xl">{rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉'}</div>
                      <div className="flex justify-center">
                        <AvatarBadge avatar={stu.avatar} size={64} />
                      </div>
                      <div className="font-black text-lg text-slate-900">{stu.fullName}</div>
                      <div className="text-xs font-bold text-slate-600">
                        Lớp {stu.className} • {stu.avatar?.nickname}
                      </div>
                      <div className="text-2xl font-black text-indigo-700">{stu.totalScore} điểm</div>
                      <div className="text-xs font-bold text-emerald-700">
                        {stu.stars} ⭐ • Chính xác {stu.accuracy}% • {stu.monstersDefeated} quái
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-extrabold">
                    <tr>
                      <th className="py-3.5 px-4">Hạng</th>
                      <th className="py-3.5 px-4">Học sinh</th>
                      <th className="py-3.5 px-3">Lớp</th>
                      <th className="py-3.5 px-3">Cấp độ</th>
                      <th className="py-3.5 px-3">Quái diệt</th>
                      <th className="py-3.5 px-3">Chính xác</th>
                      <th className="py-3.5 px-3">Sao</th>
                      <th className="py-3.5 px-3">Tổng điểm</th>
                      <th className="py-3.5 px-4 text-right">Khen thưởng</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {leaderboard.slice(0, 50).map((row, idx) => {
                      const stuObj = students.find((s) => s.id === row.id);
                      return (
                        <tr key={row.id} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-black text-base text-slate-700">#{idx + 1}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <AvatarBadge avatar={row.avatar} size={38} />
                              <div>
                                <div className="font-extrabold text-slate-900">{row.fullName}</div>
                                <div className="text-xs text-slate-500">{row.avatar?.nickname}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3 font-bold text-indigo-700">{row.className}</td>
                          <td className="py-3 px-3 font-bold">Lv.{row.level}</td>
                          <td className="py-3 px-3">{row.monstersDefeated} 👾</td>
                          <td className="py-3 px-3 font-bold text-emerald-700">{row.accuracy}%</td>
                          <td className="py-3 px-3 font-bold text-amber-600">{row.stars} ⭐</td>
                          <td className="py-3 px-3 font-black text-indigo-700">{row.totalScore}</td>
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => stuObj && handleAwardBonus(stuObj)}
                              className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Award className="w-3.5 h-3.5" /> +50đ
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
              </>
            )}
          </div>
        )}
      </main>

      {/* ==================== MODAL: CREATE/EDIT STUDENT ==================== */}
      {studentModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveStudent}
            className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-900">
                {studentModal.mode === 'create' ? 'Thêm Học Sinh Lên Firebase' : 'Cập Nhật Học Sinh'}
              </h3>
              <button type="button" onClick={() => setStudentModal(null)} className="p-1.5 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">Họ và tên học sinh *</label>
                <input
                  required
                  value={studentModal.data.studentName}
                  onChange={(e) =>
                    setStudentModal((m) => ({ ...m, data: { ...m.data, studentName: e.target.value } }))
                  }
                  placeholder="Ví dụ: Nguyễn Hoàng Minh"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">Lớp *</label>
                  <input
                    required
                    value={studentModal.data.classCode}
                    onChange={(e) =>
                      setStudentModal((m) => ({ ...m, data: { ...m.data, classCode: e.target.value } }))
                    }
                    placeholder="3A, 4B, 5B..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold uppercase"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">Giới tính</label>
                  <select
                    value={studentModal.data.gender}
                    onChange={(e) =>
                      setStudentModal((m) => ({ ...m, data: { ...m.data, gender: e.target.value } }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold bg-white"
                  >
                    <option value="Nam">Nam</option>
                    <option value="Nữ">Nữ</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">Mã HS</label>
                  <input
                    value={studentModal.data.studentCode}
                    onChange={(e) =>
                      setStudentModal((m) => ({ ...m, data: { ...m.data, studentCode: e.target.value } }))
                    }
                    placeholder="vd: 5B-02"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">Mã PIN *</label>
                  <input
                    required
                    value={studentModal.data.pin}
                    onChange={(e) =>
                      setStudentModal((m) => ({ ...m, data: { ...m.data, pin: e.target.value.toUpperCase() } }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono uppercase"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStudentModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
              >
                Hủy
              </button>
              <button
                disabled={busy}
                type="submit"
                className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm cursor-pointer disabled:opacity-50"
              >
                {busy ? 'Đang lưu...' : 'Lưu lên Firebase'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== MODAL: BULK IMPORT STUDENTS ==================== */}
      {bulkModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-900">Nhập Nhanh Học Sinh Lên Firebase</h3>
              <button onClick={() => setBulkModal(false)} className="p-1.5 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Dán mỗi học sinh 1 dòng theo định dạng: <code className="bg-slate-100 px-1.5 py-0.5 rounded font-bold">Họ và tên, Lớp, Giới tính</code>. Hệ thống tự tạo Mã HS & Mã PIN 6 ký tự chuẩn schema <code className="bg-slate-100 px-1 rounded">students</code>.
            </p>
            <textarea
              rows={6}
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
              className="w-full p-3.5 rounded-2xl border border-slate-300 text-sm font-mono focus:border-indigo-500 focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setBulkModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm"
              >
                Hủy
              </button>
              <button
                disabled={busy}
                onClick={handleBulkImport}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm cursor-pointer disabled:opacity-50"
              >
                {busy ? 'Đang ghi Firebase...' : 'Tạo hàng loạt realtime'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL: AI QUESTION GENERATOR (GÓI 9) ==================== */}
      {aiQuestionModal && (
        <AiQuestionModal
          lessons={lessons}
          topicsBySubject={topicsBySubject}
          defaultSubject={qSubjectFilter === 'all' ? 'tin-hoc' : qSubjectFilter}
          defaultGrade={qGradeFilter === 'all' ? 3 : Number(qGradeFilter)}
          onSaveBulk={handleBulkSaveQuestions}
          onClose={() => setAiQuestionModal(false)}
        />
      )}

      {/* ==================== MODAL: BULK IMPORT QUESTIONS ==================== */}
      {bulkQuestionModal && (
        <BulkQuestionModal
          lessons={lessons}
          topicsBySubject={topicsBySubject}
          defaultSubject={qSubjectFilter === 'all' ? 'tin-hoc' : qSubjectFilter}
          defaultGrade={qGradeFilter === 'all' ? 3 : Number(qGradeFilter)}
          onSaveBulk={handleBulkSaveQuestions}
          onClose={() => setBulkQuestionModal(false)}
        />
      )}

      {/* ==================== MODAL: CREATE/EDIT QUESTION ==================== */}
      {questionModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveQuestion}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-900">
                {questionModal.mode === 'create' ? 'Soạn Câu Hỏi SGK Realtime' : 'Chỉnh Sửa Câu Hỏi'}
              </h3>
              <button type="button" onClick={() => setQuestionModal(null)} className="p-1.5 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">Môn học SGK</label>
                <select
                  value={questionModal.data.subject || 'tin-hoc'}
                  onChange={(e) => {
                    const nextSubj = e.target.value;
                    const g = questionModal.data.grade || 3;
                    const firstL = lessons.find((l) => l.subject === nextSubj && Number(l.grade) === Number(g));
                    setQuestionModal((m) => ({
                      ...m,
                      data: {
                        ...m.data,
                        subject: nextSubj,
                        lessonId: firstL?.id || `${nextSubj === 'cong-nghe' ? 'cn' : 'th'}${g}-adv`,
                        topic: firstL?.topic || topicsBySubject[nextSubj]?.[0] || topics[0],
                      },
                    }));
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
                >
                  <option value="tin-hoc">💻 Tin học</option>
                  <option value="cong-nghe">🔧 Công nghệ</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">Khối lớp</label>
                <select
                  value={questionModal.data.grade}
                  onChange={(e) => {
                    const g = Number(e.target.value);
                    const subj = questionModal.data.subject || 'tin-hoc';
                    const firstL = lessons.find((l) => l.subject === subj && Number(l.grade) === g);
                    setQuestionModal((m) => ({
                      ...m,
                      data: {
                        ...m.data,
                        grade: g,
                        lessonId: firstL?.id || `${subj === 'cong-nghe' ? 'cn' : 'th'}${g}-adv`,
                        topic: firstL?.topic || m.data.topic,
                      },
                    }));
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
                >
                  <option value={3}>Lớp 3</option>
                  <option value={4}>Lớp 4</option>
                  <option value={5}>Lớp 5</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">Độ khó</label>
                <select
                  value={questionModal.data.difficulty}
                  onChange={(e) =>
                    setQuestionModal((m) => ({
                      ...m,
                      data: {
                        ...m.data,
                        difficulty: e.target.value,
                        isAdvanced: e.target.value === 'Khó' ? true : m.data.isAdvanced,
                      },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
                >
                  <option value="Dễ">Dễ</option>
                  <option value="Trung bình">Trung bình</option>
                  <option value="Khó">Khó</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">Điểm thưởng</label>
                <input
                  type="number"
                  min={50}
                  max={500}
                  step={10}
                  value={questionModal.data.points}
                  onChange={(e) =>
                    setQuestionModal((m) => ({ ...m, data: { ...m.data, points: Number(e.target.value) } }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">Bài học SGK (Ải 3D)</label>
                <select
                  value={questionModal.data.lessonId || ''}
                  onChange={(e) => {
                    const lid = e.target.value;
                    const found = lessons.find((l) => l.id === lid);
                    setQuestionModal((m) => ({
                      ...m,
                      data: {
                        ...m.data,
                        lessonId: lid,
                        topic: found?.topic || m.data.topic,
                        isAdvanced: lid.endsWith('-adv') ? true : m.data.isAdvanced,
                      },
                    }));
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
                >
                  <option value={`${questionModal.data.subject === 'cong-nghe' ? 'cn' : 'th'}${questionModal.data.grade}-adv`}>
                    🔥 Đấu trường Nâng cao Lớp {questionModal.data.grade}
                  </option>
                  {lessons
                    .filter(
                      (l) =>
                        l.subject === (questionModal.data.subject || 'tin-hoc') &&
                        Number(l.grade) === Number(questionModal.data.grade)
                    )
                    .map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.title}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">Chủ đề / Phần SGK</label>
                <select
                  value={questionModal.data.topic}
                  onChange={(e) =>
                    setQuestionModal((m) => ({ ...m, data: { ...m.data, topic: e.target.value } }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
                >
                  {(topicsBySubject[questionModal.data.subject || 'tin-hoc'] || topics).map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs font-extrabold text-fuchsia-800 bg-fuchsia-50 border border-fuchsia-200 px-3 py-2 rounded-xl cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(questionModal.data.isAdvanced)}
                onChange={(e) =>
                  setQuestionModal((m) => ({ ...m, data: { ...m.data, isAdvanced: e.target.checked } }))
                }
                className="w-4 h-4 accent-fuchsia-600"
              />
              Đánh dấu câu hỏi Nâng cao (xuất hiện thêm trong Đấu trường Nâng cao Lớp {questionModal.data.grade})
            </label>

            <div>
              <label className="block text-xs font-extrabold text-slate-600 mb-1">Nội dung câu hỏi *</label>
              <textarea
                required
                rows={2}
                value={questionModal.data.question}
                onChange={(e) =>
                  setQuestionModal((m) => ({ ...m, data: { ...m.data, question: e.target.value } }))
                }
                className="w-full p-3 rounded-xl border border-slate-300 text-sm font-semibold"
              />
            </div>

            {/* Question Image Attachment (Gói 6) */}
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-extrabold text-slate-700 flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-sky-600" /> Ảnh minh họa câu hỏi (Word, Scratch, mạch điện...)
                </label>
                <div className="flex items-center gap-2">
                  <label className="px-3 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer">
                    📂 Chọn ảnh từ máy
                    <input type="file" accept="image/*" onChange={handleQuestionImageUpload} className="hidden" />
                  </label>
                  {questionModal.data.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setQuestionModal((m) => ({ ...m, data: { ...m.data, imageUrl: '' } }))}
                      className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                    >
                      Xóa ảnh
                    </button>
                  )}
                </div>
              </div>
              <input
                type="text"
                value={questionModal.data.imageUrl || ''}
                onChange={(e) =>
                  setQuestionModal((m) => ({ ...m, data: { ...m.data, imageUrl: e.target.value } }))
                }
                placeholder="Hoặc dán đường link ảnh (https://...) vào đây..."
                className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-xs bg-white"
              />
              {questionModal.data.imageUrl && (
                <img
                  src={questionModal.data.imageUrl}
                  alt="Xem trước ảnh câu hỏi"
                  className="max-h-36 rounded-xl border border-slate-300 object-contain bg-white"
                />
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-extrabold text-slate-600">
                Các đáp án (Bấm nút tròn bên trái để chọn Đáp án ĐÚNG) *
              </label>
              {questionModal.data.options.map((opt, oi) => (
                <div key={oi} className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="correctOpt"
                    checked={questionModal.data.correctIndex === oi}
                    onChange={() =>
                      setQuestionModal((m) => ({ ...m, data: { ...m.data, correctIndex: oi } }))
                    }
                    className="w-4 h-4 accent-emerald-600 cursor-pointer"
                  />
                  <span className="font-black text-slate-600 w-5">{['A', 'B', 'C', 'D'][oi]}</span>
                  <input
                    required
                    value={opt}
                    onChange={(e) => {
                      const nextOpts = [...questionModal.data.options];
                      nextOpts[oi] = e.target.value;
                      setQuestionModal((m) => ({ ...m, data: { ...m.data, options: nextOpts } }));
                    }}
                    className={`flex-1 px-3 py-2 rounded-xl border text-sm ${
                      questionModal.data.correctIndex === oi
                        ? 'border-emerald-400 bg-emerald-50/50 font-bold'
                        : 'border-slate-300'
                    }`}
                  />
                </div>
              ))}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-600 mb-1">
                Giải thích kiến thức SGK
              </label>
              <textarea
                rows={2}
                value={questionModal.data.explanation}
                onChange={(e) =>
                  setQuestionModal((m) => ({ ...m, data: { ...m.data, explanation: e.target.value } }))
                }
                className="w-full p-3 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setQuestionModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
              >
                Hủy
              </button>
              <button
                disabled={busy}
                type="submit"
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm cursor-pointer disabled:opacity-50"
              >
                {busy ? 'Đang lưu...' : 'Lưu realtime lên Firebase'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
