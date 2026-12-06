import React, { useMemo, useState } from 'react';
import {
  ClipboardList,
  Plus,
  Clock,
  Trash2,
  Download,
  Lock,
  Unlock,
  CheckCircle2,
  Shuffle,
  Users,
} from 'lucide-react';
import {
  createAssignmentRealtime,
  deleteAssignmentRealtime,
  updateAssignmentStatusRealtime,
} from '../firebase/realtimeService';

function shuffle(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

export default function TeacherAssignmentsPanel({
  user,
  assignments = [],
  submissions = [],
  questions = [],
  lessons = [],
  classList = [],
  onToast,
}) {
  const [creating, setCreating] = useState(false);
  const [selectedAssignId, setSelectedAssignId] = useState(null);
  const [form, setForm] = useState({
    title: 'Kiểm tra 15 phút — Tin học & Công nghệ',
    description: 'Các em đọc kỹ câu hỏi SGK và hoàn thành trước khi hết giờ nhé!',
    classFilter: 'all',
    subject: 'all',
    grade: 0,
    lessonId: 'all',
    durationMinutes: 15,
    dueDate: '',
    showAnswersAfterSubmit: true,
  });
  const [selectedQIds, setSelectedQIds] = useState([]);

  const candidateQs = useMemo(() => {
    return questions.filter((q) => {
      const matchS = form.subject === 'all' || (q.subject || 'tin-hoc') === form.subject;
      const matchG = Number(form.grade) === 0 || Number(q.grade) === Number(form.grade);
      const matchL = form.lessonId === 'all' || q.lessonId === form.lessonId;
      return matchS && matchG && matchL;
    });
  }, [questions, form.subject, form.grade, form.lessonId]);

  const availableLessons = useMemo(
    () =>
      lessons.filter(
        (l) =>
          (form.subject === 'all' || l.subject === form.subject) &&
          (Number(form.grade) === 0 || Number(l.grade) === Number(form.grade))
      ),
    [lessons, form.subject, form.grade]
  );

  const effectiveQIds = useMemo(
    () => (selectedQIds.length > 0 ? selectedQIds : candidateQs.slice(0, 10).map((q) => q.id)),
    [selectedQIds, candidateQs]
  );

  const activeAssign = useMemo(() => {
    if (selectedAssignId) {
      const f = assignments.find((a) => a.id === selectedAssignId);
      if (f) return f;
    }
    return assignments[0] || null;
  }, [assignments, selectedAssignId]);

  const activeSubs = useMemo(
    () => (activeAssign ? submissions.filter((s) => s.assignmentId === activeAssign.id) : []),
    [submissions, activeAssign]
  );

  const handleCreate = async (e) => {
    e.preventDefault();
    if (effectiveQIds.length === 0) {
      alert('Không có câu hỏi nào phù hợp với bộ lọc!');
      return;
    }
    setCreating(true);
    try {
      const created = await createAssignmentRealtime({
        ...form,
        hostName: user?.fullName || 'Giáo viên',
        questionIds: effectiveQIds,
      });
      setSelectedAssignId(created.id);
      setSelectedQIds([]);
      onToast?.(`📝 Đã giao bài "${created.title}" (${effectiveQIds.length} câu, ${created.durationMinutes} phút)!`);
    } catch (err) {
      alert('Lỗi giao bài: ' + err.message);
    } finally {
      setCreating(false);
    }
  };

  const exportAssignCsv = () => {
    if (!activeAssign) return;
    const headers = ['STT', 'Họ và tên', 'Lớp', 'Đúng / Tổng', 'Điểm (Thang 10)', 'Thời gian (giây)', 'Xếp loại (TT27)', 'Thời điểm nộp'];
    const lines = [
      headers.join(','),
      ...activeSubs.map((s, idx) =>
        [
          idx + 1,
          `"${s.studentName}"`,
          s.classCode,
          `"${s.correctCount}/${s.totalQuestions}"`,
          s.score10,
          s.durationSeconds || 0,
          `"${s.evaluation || ''}"`,
          `"${new Date(s.submittedAt).toLocaleString('vi-VN')}"`,
        ].join(',')
      ),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BangDiem_${activeAssign.title.replace(/[^a-zA-Z0-9\u00C0-\u1EF9]+/g, '_')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onToast?.('📥 Đã xuất bảng điểm kiểm tra chuẩn Excel (.CSV)!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
          <ClipboardList className="w-7 h-7 text-indigo-600" /> Giao Bài Tập & Kiểm Tra 15 Phút (Chấm Thang 10)
        </h1>
        <p className="text-sm text-slate-500 font-semibold">
          Tạo phiếu kiểm tra có đồng hồ đếm ngược, tự động chấm điểm thang 10 chuẩn Thông tư 27 và tổng hợp kết quả Realtime.
        </p>
      </div>

      {/* Create Assignment Form */}
      <form
        onSubmit={handleCreate}
        className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-black text-slate-900 flex items-center gap-2">
            <Plus className="w-5 h-5 text-emerald-600" /> Tạo Phiếu Giao Bài / Đề Kiểm Tra Mới
          </h2>
          <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-extrabold">
            📚 Đề gồm: {effectiveQIds.length} câu hỏi
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="md:col-span-2">
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Tiêu đề bài kiểm tra / bài tập *</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Giao cho Lớp</label>
            <select
              value={form.classFilter}
              onChange={(e) => setForm((p) => ({ ...p, classFilter: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            >
              <option value="all">Toàn trường</option>
              {classList.map((c) => (
                <option key={c} value={c}>
                  Lớp {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Thời gian làm bài</label>
            <select
              value={form.durationMinutes}
              onChange={(e) => setForm((p) => ({ ...p, durationMinutes: Number(e.target.value) }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            >
              <option value={5}>5 phút (Khởi động)</option>
              <option value={10}>10 phút</option>
              <option value={15}>15 phút (KT 15p chuẩn)</option>
              <option value={20}>20 phút</option>
              <option value={35}>35 phút (KT cuối kì)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Môn học</label>
            <select
              value={form.subject}
              onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value, lessonId: 'all' }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            >
              <option value="all">Cả 2 môn</option>
              <option value="tin-hoc">💻 Tin học</option>
              <option value="cong-nghe">🔧 Công nghệ</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Khối lớp</label>
            <select
              value={form.grade}
              onChange={(e) => setForm((p) => ({ ...p, grade: Number(e.target.value), lessonId: 'all' }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            >
              <option value={0}>Khối 3–5</option>
              <option value={3}>Lớp 3</option>
              <option value={4}>Lớp 4</option>
              <option value={5}>Lớp 5</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Bài học SGK</label>
            <select
              value={form.lessonId}
              onChange={(e) => setForm((p) => ({ ...p, lessonId: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            >
              <option value="all">Tất cả bài học</option>
              {availableLessons.map((l) => (
                <option key={l.id} value={l.id}>
                  [{l.subject === 'cong-nghe' ? 'CN' : 'TH'}{l.grade}] {l.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Hạn nộp (tùy chọn)</label>
            <input
              type="date"
              value={form.dueDate}
              onChange={(e) => setForm((p) => ({ ...p, dueDate: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            />
          </div>
        </div>

        {/* Quick Question Picker */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="font-bold text-slate-600">
            Có <strong className="text-indigo-700">{candidateQs.length}</strong> câu khớp bộ lọc •{' '}
            {selectedQIds.length > 0
              ? `Đang dùng ${selectedQIds.length} câu đã chọn`
              : `Tự động lấy ${Math.min(10, candidateQs.length)} câu đầu tiên`}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[5, 10, 15, 20].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  const picked = shuffle(candidateQs).slice(0, n).map((q) => q.id);
                  setSelectedQIds(picked);
                  onToast?.(`🎲 Đã chọn ngẫu nhiên ${picked.length} câu hỏi cho đề!`);
                }}
                className="px-2.5 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 font-extrabold cursor-pointer flex items-center gap-1"
              >
                <Shuffle className="w-3 h-3" /> Chọn {n} câu
              </button>
            ))}
            <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={form.showAnswersAfterSubmit}
                onChange={(e) => setForm((p) => ({ ...p, showAnswersAfterSubmit: e.target.checked }))}
              />
              Xem đáp án sau khi nộp
            </label>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={creating}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm flex items-center gap-2 cursor-pointer shadow-sm disabled:opacity-50"
          >
            <ClipboardList className="w-4 h-4" />
            {creating ? 'Đang giao bài...' : `GIAO BÀI KIỂM TRA (${effectiveQIds.length} CÂU)`}
          </button>
        </div>
      </form>

      {/* Active Assignments & Realtime Grading Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-4 space-y-2.5">
          <h3 className="font-black text-slate-800 text-sm">Danh sách phiếu đã giao ({assignments.length})</h3>
          {assignments.length === 0 ? (
            <div className="p-6 rounded-2xl bg-white border border-slate-200 text-center text-xs text-slate-400 font-bold">
              Chưa có phiếu kiểm tra nào. Hãy tạo phiếu đầu tiên ở trên!
            </div>
          ) : (
            assignments.map((a) => {
              const subCount = submissions.filter((s) => s.assignmentId === a.id).length;
              const isSelected = activeAssign?.id === a.id;
              return (
                <div
                  key={a.id}
                  onClick={() => setSelectedAssignId(a.id)}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition space-y-2 ${
                    isSelected
                      ? 'bg-indigo-50 border-indigo-500 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-black ${
                        a.status === 'open'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {a.status === 'open' ? '🟢 Đang mở' : '🔒 Đã đóng'}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {a.durationMinutes}p • {a.questionIds?.length || 0} câu
                    </span>
                  </div>
                  <div className="font-black text-slate-900 text-sm leading-snug">{a.title}</div>
                  <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                    <span>Lớp: {a.classFilter === 'all' ? 'Toàn trường' : a.classFilter}</span>
                    <span className="text-indigo-700 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" /> {subCount} bài nộp
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="lg:col-span-8">
          {activeAssign ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-black text-slate-900">{activeAssign.title}</h3>
                  <div className="text-xs text-slate-500 font-bold">
                    {activeSubs.length} học sinh đã nộp • Thời gian: {activeAssign.durationMinutes} phút
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={exportAssignCsv}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> Xuất Excel
                  </button>
                  <button
                    onClick={() =>
                      updateAssignmentStatusRealtime(
                        activeAssign.id,
                        activeAssign.status === 'open' ? 'closed' : 'open'
                      ).then(() => onToast?.('Đã cập nhật trạng thái phiếu bài tập!'))
                    }
                    className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-extrabold flex items-center gap-1 cursor-pointer"
                  >
                    {activeAssign.status === 'open' ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                    {activeAssign.status === 'open' ? 'Đóng đề' : 'Mở lại đề'}
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Xóa phiếu "${activeAssign.title}"?`)) {
                        deleteAssignmentRealtime(activeAssign.id).then(() => {
                          setSelectedAssignId(null);
                          onToast?.('🗑️ Đã xóa phiếu giao bài!');
                        });
                      }
                    }}
                    className="px-3 py-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-700 text-xs font-extrabold flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Xóa
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-extrabold">
                    <tr>
                      <th className="py-3 px-4">Học sinh</th>
                      <th className="py-3 px-3">Lớp</th>
                      <th className="py-3 px-3">Đúng</th>
                      <th className="py-3 px-3">Điểm (10)</th>
                      <th className="py-3 px-3">Xếp loại TT27</th>
                      <th className="py-3 px-4">Thời gian</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeSubs.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-slate-400 text-xs font-bold">
                          Chưa có học sinh nào nộp bài cho phiếu này.
                        </td>
                      </tr>
                    ) : (
                      activeSubs.map((s) => (
                        <tr key={s.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-4 font-extrabold text-slate-900">{s.studentName}</td>
                          <td className="py-2.5 px-3 font-bold text-indigo-700">{s.classCode}</td>
                          <td className="py-2.5 px-3 font-bold text-emerald-700">
                            {s.correctCount}/{s.totalQuestions}
                          </td>
                          <td className="py-2.5 px-3 font-black text-lg text-indigo-700">{s.score10}</td>
                          <td className="py-2.5 px-3">
                            <span
                              className={`px-2 py-0.5 rounded-lg text-xs font-extrabold ${
                                s.evaluation === 'Hoàn thành tốt'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : s.evaluation === 'Hoàn thành'
                                  ? 'bg-sky-100 text-sky-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {s.evaluation}
                            </span>
                          </td>
                          <td className="py-2.5 px-4 text-xs text-slate-500">{s.durationSeconds}s</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="p-10 rounded-2xl bg-white border border-slate-200 text-center text-slate-400 text-sm font-bold">
              Chọn 1 phiếu bên trái để xem bảng điểm Realtime!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
