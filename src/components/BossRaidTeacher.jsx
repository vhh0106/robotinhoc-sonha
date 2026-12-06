import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Swords,
  Play,
  Square,
  Trash2,
  Users,
  Trophy,
  Plus,
  Flame,
  Monitor,
  Sparkles,
  BookOpen,
  Search,
  CheckCircle2,
  Eye,
  Shuffle,
  X,
  CheckSquare,
  ListChecks,
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import BossPreview3D from './BossPreview3D';
import BossRaidLobby3D from './BossRaidLobby3D';
import {
  createRaidRoomRealtime,
  deleteRaidRoomRealtime,
  updateRaidQuestionsRealtime,
  updateRaidStatusRealtime,
} from '../firebase/realtimeService';

const BOSS_PRESETS = [
  { name: 'Đại Ma Vương Virus Đỏ', color: '#dc2626' },
  { name: 'Rồng Sấm Sét Công Nghệ', color: '#7c3aed' },
  { name: 'Golem Khói Lửa Cyber', color: '#ea580c' },
  { name: 'Chúa Tể Lỗi Phần Mềm', color: '#0284c7' },
];

function shuffleArr(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function BossRaidTeacher({
  user,
  raids = [],
  questions = [],
  lessons = [],
  classList = [],
  onToast,
}) {
  const [selectedRaidId, setSelectedRaidId] = useState(null);
  const [creating, setCreating] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(() => !raids.some((r) => r.status !== 'ended'));
  const [projectorMode, setProjectorMode] = useState(false);

  const [form, setForm] = useState({
    title: 'Đấu Trùm Ôn Tập Cuối Tiết!',
    subject: 'all',
    grade: 0,
    lessonId: 'all',
    difficulty: 'all',
    classFilter: 'all',
    bossName: BOSS_PRESETS[0].name,
    bossColor: BOSS_PRESETS[0].color,
    bossMaxHp: 1500,
    rewardCoins: 100,
  });

  // Question Picker State for Creating a Boss Room
  const [pickMode, setPickMode] = useState('auto'); // 'auto' | 'manual'
  const [qSearch, setQSearch] = useState('');
  const [selectedQIds, setSelectedQIds] = useState([]);
  const [showCreatePreview, setShowCreatePreview] = useState(true);

  // Active Raid Question Inspector / Editor Modal
  const [inspectModalOpen, setInspectModalOpen] = useState(false);
  const [editingActiveIds, setEditingActiveIds] = useState(null); // null = view mode, array = edit mode
  const [editFilterSearch, setEditFilterSearch] = useState('');
  const [savingActiveQs, setSavingActiveQs] = useState(false);

  // Available lessons matching form.subject + form.grade
  const availableLessons = useMemo(() => {
    return lessons.filter((l) => {
      const matchS = form.subject === 'all' || l.subject === form.subject;
      const matchG = Number(form.grade) === 0 || Number(l.grade) === Number(form.grade);
      return matchS && matchG;
    });
  }, [lessons, form.subject, form.grade]);

  // Filtered candidate questions for the Boss Room
  const candidateQuestions = useMemo(() => {
    const kw = qSearch.trim().toLowerCase();
    return questions.filter((q) => {
      const matchS = form.subject === 'all' || (q.subject || 'tin-hoc') === form.subject;
      const matchG = Number(form.grade) === 0 || Number(q.grade) === Number(form.grade);
      const matchL =
        form.lessonId === 'all' ||
        (form.lessonId === 'advanced-only'
          ? Boolean(q.isAdvanced) || q.difficulty === 'Khó'
          : q.lessonId === form.lessonId);
      const matchD = form.difficulty === 'all' || q.difficulty === form.difficulty;
      const matchKw =
        !kw ||
        String(q.question || '').toLowerCase().includes(kw) ||
        String(q.lessonName || '').toLowerCase().includes(kw) ||
        String(q.topic || '').toLowerCase().includes(kw);
      return matchS && matchG && matchL && matchD && matchKw;
    });
  }, [questions, form.subject, form.grade, form.lessonId, form.difficulty, qSearch]);

  // Effective question IDs that will be attached to the Boss when clicking Create
  const effectiveCreateQuestionIds = useMemo(() => {
    if (pickMode === 'manual') return selectedQIds.slice(0, 100);
    return candidateQuestions.slice(0, 60).map((q) => q.id);
  }, [pickMode, selectedQIds, candidateQuestions]);

  const toggleQuestionId = (qId) => {
    setSelectedQIds((prev) => {
      if (prev.includes(qId)) return prev.filter((id) => id !== qId);
      if (prev.length >= 100) {
        onToast?.('⚠️ Tối đa 100 câu hỏi cho mỗi phòng Đấu Trùm!');
        return prev;
      }
      return [...prev, qId];
    });
  };

  const handleSelectAllFiltered = () => {
    const merged = [...new Set([...selectedQIds, ...candidateQuestions.map((q) => q.id)])].slice(0, 100);
    setSelectedQIds(merged);
  };

  const handlePickRandom = (count) => {
    const picked = shuffleArr(candidateQuestions)
      .slice(0, count)
      .map((q) => q.id);
    setSelectedQIds(picked);
    setPickMode('manual');
    onToast?.(`🎲 Đã chọn ngẫu nhiên ${picked.length} câu hỏi phù hợp!`);
  };

  // Auto-select latest non-ended raid if none selected
  const activeRaid = useMemo(() => {
    if (selectedRaidId) {
      const found = raids.find((r) => r.id === selectedRaidId);
      if (found) return found;
    }
    return raids.find((r) => r.status !== 'ended') || raids[0] || null;
  }, [raids, selectedRaidId]);

  // Resolve exact question objects currently used by activeRaid
  const activeRaidQuestions = useMemo(() => {
    if (!activeRaid) return [];
    if (Array.isArray(activeRaid.questionIds) && activeRaid.questionIds.length > 0) {
      const byId = new Map(questions.map((q) => [q.id, q]));
      return activeRaid.questionIds.map((id) => byId.get(id)).filter(Boolean);
    }
    return questions.filter((q) => {
      const matchS = activeRaid.subject === 'all' || (q.subject || 'tin-hoc') === activeRaid.subject;
      const matchG = !activeRaid.grade || Number(q.grade) === Number(activeRaid.grade);
      return matchS && matchG;
    });
  }, [activeRaid, questions]);

  const prevHpRef = useRef(null);
  const [hitPulse, setHitPulse] = useState(0);
  useEffect(() => {
    if (!activeRaid) return;
    if (prevHpRef.current !== null && activeRaid.bossHp < prevHpRef.current) {
      setHitPulse((n) => n + 1);
    }
    prevHpRef.current = activeRaid.bossHp;
  }, [activeRaid?.bossHp]);

  const handleCreateRaid = async (e) => {
    e.preventDefault();
    if (pickMode === 'manual' && selectedQIds.length === 0) {
      alert('Thầy/cô vui lòng tích chọn ít nhất 1 câu hỏi cho Boss (hoặc bấm "Chọn ngẫu nhiên 10 câu" / chuyển sang chế độ Tự động lấy theo bộ lọc)!');
      return;
    }
    if (effectiveCreateQuestionIds.length === 0) {
      alert('Không có câu hỏi nào khớp với bộ lọc hiện tại! Vui lòng mở rộng bộ lọc môn/khối/bài học.');
      return;
    }

    setCreating(true);
    try {
      const created = await createRaidRoomRealtime({
        hostName: user?.fullName || 'Giáo viên',
        title: form.title,
        subject: form.subject,
        grade: Number(form.grade),
        classFilter: form.classFilter,
        bossName: form.bossName,
        bossColor: form.bossColor,
        bossMaxHp: Number(form.bossMaxHp) || 1500,
        questionIds: effectiveCreateQuestionIds,
        rewardCoins: Number(form.rewardCoins) || 100,
      });
      setSelectedRaidId(created.id);
      setShowCreateForm(false);
      onToast?.(
        `🚀 Đã tạo phòng Đấu Trùm mã ${created.code} với ${effectiveCreateQuestionIds.length} câu hỏi!`
      );
    } catch (err) {
      alert('Lỗi tạo phòng Đấu Trùm: ' + err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleSaveActiveRaidQuestions = async () => {
    if (!activeRaid || !editingActiveIds) return;
    if (editingActiveIds.length === 0) {
      alert('Cần chọn ít nhất 1 câu hỏi cho phòng Đấu Trùm!');
      return;
    }
    setSavingActiveQs(true);
    try {
      await updateRaidQuestionsRealtime(activeRaid.id, editingActiveIds);
      setEditingActiveIds(null);
      onToast?.(`✅ Đã cập nhật ${editingActiveIds.length} câu hỏi cho phòng #${activeRaid.code}!`);
    } catch (err) {
      alert('Lỗi cập nhật câu hỏi: ' + err.message);
    } finally {
      setSavingActiveQs(false);
    }
  };

  const handleStatus = async (raidId, status) => {
    try {
      await updateRaidStatusRealtime(raidId, status);
      onToast?.(
        status === 'active'
          ? '🔥 Trận Đấu Trùm Cả Lớp ĐÃ BẮT ĐẦU!'
          : '🏁 Đã kết thúc phòng Đấu Trùm!'
      );
    } catch (err) {
      alert('Lỗi cập nhật trạng thái: ' + err.message);
    }
  };

  const handleDelete = async (raidId) => {
    if (!window.confirm('Xóa phòng Đấu Trùm này khỏi Firebase?')) return;
    try {
      await deleteRaidRoomRealtime(raidId);
      if (selectedRaidId === raidId) setSelectedRaidId(null);
      onToast?.('🗑️ Đã xóa phòng Đấu Trùm!');
    } catch (err) {
      alert('Lỗi xóa phòng: ' + err.message);
    }
  };

  const playersList = activeRaid
    ? Object.values(activeRaid.players || {}).sort((a, b) => b.damage - a.damage)
    : [];
  const hpPct = activeRaid
    ? Math.round(((activeRaid.bossHp || 0) / Math.max(1, activeRaid.bossMaxHp || 1)) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <Swords className="w-7 h-7 text-rose-600" /> Đấu Trùm Cả Lớp Realtime (Màn Chiếu 3D)
          </h1>
          <p className="text-sm text-slate-500 font-semibold">
            Chọn chính xác bộ câu hỏi SGK cho Trùm, mở Sảnh Chờ 3D để cả lớp tương tác rồi cùng bắn hạ Trùm khổng lồ!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {activeRaid && (
            <button
              type="button"
              onClick={() => setProjectorMode((v) => !v)}
              className={`px-3.5 py-2 rounded-xl font-extrabold text-xs md:text-sm flex items-center gap-1.5 cursor-pointer border transition ${
                projectorMode
                  ? 'bg-slate-900 text-yellow-300 border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {projectorMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              {projectorMode ? 'Thoát chế độ Máy chiếu' : '🖥️ Chế độ Máy chiếu'}
            </button>
          )}
          {!projectorMode && activeRaid && (
            <button
              type="button"
              onClick={() => setShowCreateForm((v) => !v)}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs md:text-sm flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" />
              {showCreateForm ? 'Thu gọn form tạo phòng' : 'Tạo phòng mới'}
              {showCreateForm ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>

      {/* ACTIVE ROOM PROJECTOR STAGE FIRST (so teacher NEVER has to scroll past create form to project!) */}
      {activeRaid && (
        <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-rose-950 text-white border-2 border-rose-500/60 p-5 md:p-6 shadow-2xl space-y-5">
          {/* Projector Top Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-2 rounded-2xl bg-yellow-400 text-slate-950 font-black text-2xl tracking-widest shadow-lg flex items-center gap-2">
                <Monitor className="w-6 h-6" /> MÃ: {activeRaid.code}
              </div>
              <div>
                <div className="text-xs font-extrabold text-rose-300 uppercase">
                  {activeRaid.status === 'active'
                    ? '🔥 TRẬN ĐẤU ĐANG DIỄN RA'
                    : activeRaid.status === 'victory'
                    ? '🏆 CẢ LỚP CHIẾN THẮNG!'
                    : activeRaid.status === 'ended'
                    ? '🏁 ĐÃ KẾT THÚC'
                    : '⏳ SẢNH CHỜ CHUNG 3D — HỌC SINH ĐANG VÀO'}
                </div>
                <h2 className="text-xl md:text-2xl font-black text-white">{activeRaid.title}</h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditingActiveIds(null);
                  setInspectModalOpen(true);
                }}
                className="px-4 py-2.5 rounded-xl bg-sky-500/25 hover:bg-sky-500/40 border border-sky-400/50 text-sky-200 font-extrabold text-sm flex items-center gap-1.5 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" /> Câu hỏi Boss ({activeRaidQuestions.length})
              </button>

              {activeRaid.status === 'waiting' && (
                <button
                  onClick={() => handleStatus(activeRaid.id, 'active')}
                  className="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-sm flex items-center gap-1.5 cursor-pointer shadow-lg animate-pulse"
                >
                  <Play className="w-4 h-4 fill-slate-950" /> BẮT ĐẦU TRẬN ĐẤU!
                </button>
              )}
              {activeRaid.status === 'active' && (
                <button
                  onClick={() => handleStatus(activeRaid.id, 'ended')}
                  className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Square className="w-4 h-4 fill-slate-950" /> Kết thúc trận
                </button>
              )}
              <button
                onClick={() => handleDelete(activeRaid.id)}
                className="px-4 py-2.5 rounded-xl bg-rose-500/25 hover:bg-rose-500/40 border border-rose-400/50 text-rose-200 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" /> Xóa phòng
              </button>
            </div>
          </div>

          {/* Boss Giant HP Bar */}
          <div>
            <div className="flex justify-between items-center text-base font-black mb-2">
              <span className="text-yellow-300">👹 {activeRaid.bossName}</span>
              <span className="text-rose-200">
                {activeRaid.bossHp} / {activeRaid.bossMaxHp} HP ({hpPct}%)
              </span>
            </div>
            <div className="h-8 rounded-full bg-slate-950/90 border-2 border-rose-400/60 p-1 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-rose-600 via-orange-500 to-yellow-400 transition-all duration-300"
                style={{ width: `${hpPct}%` }}
              />
            </div>
          </div>

          {/* Projector Body: Live 3D Shared Waiting Lobby while waiting, or 3-Column Boss Battle while active/victory */}
          {activeRaid.status === 'waiting' ? (
            <BossRaidLobby3D raid={activeRaid} user={user} isSpectator={true} height={projectorMode ? 520 : 430} />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-5 bg-slate-950/50 rounded-2xl border border-white/10 p-4 flex flex-col items-center justify-center">
                <BossPreview3D
                  bossColor={activeRaid.bossColor || '#dc2626'}
                  accentColor="#facc15"
                  hitPulse={hitPulse}
                  defeated={activeRaid.status === 'victory' || activeRaid.bossHp <= 0}
                  height={270}
                />
                <div className="mt-2 flex items-center gap-4 text-xs font-bold text-slate-300">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-sky-400" /> {playersList.length} HS tham chiến
                  </span>
                  <span className="text-yellow-300">🎁 Thưởng +{activeRaid.rewardCoins} Xu/HS</span>
                </div>
              </div>

              {/* Live Hits Ticker */}
              <div className="lg:col-span-3 bg-slate-950/50 rounded-2xl border border-white/10 p-4 flex flex-col">
                <h3 className="text-sm font-black text-sky-300 flex items-center gap-1.5 mb-3">
                  <Sparkles className="w-4 h-4" /> Nhật Ký Tấn Công Live
                </h3>
                <div className="space-y-2 flex-1 max-h-64 overflow-y-auto">
                  {(activeRaid.recentHits || []).length === 0 ? (
                    <div className="text-xs text-slate-400 text-center py-8">
                      Chưa có đòn đánh nào. Hãy bấm Bắt đầu để học sinh tấn công Trùm!
                    </div>
                  ) : (
                    (activeRaid.recentHits || []).map((h) => (
                      <div
                        key={h.id}
                        className="px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-400/30 text-xs"
                      >
                        <div className="font-extrabold text-white">
                          ⚔️ {h.studentName} ({h.classCode})
                        </div>
                        <div className="text-yellow-300 font-black">Gây -{h.damage} HP chí mạng!</div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* MVP Leaderboard */}
              <div className="lg:col-span-4 bg-slate-950/50 rounded-2xl border border-white/10 p-4 flex flex-col">
                <h3 className="text-sm font-black text-yellow-300 flex items-center gap-1.5 mb-3">
                  <Trophy className="w-4 h-4" /> Bảng Vàng MVP Sát Thương ({playersList.length})
                </h3>
                <div className="space-y-2 flex-1 max-h-64 overflow-y-auto">
                  {playersList.length === 0 ? (
                    <div className="text-xs text-slate-400 text-center py-8">
                      Chưa có học sinh nào vào phòng. Hãy chiếu mã{' '}
                      <strong className="text-yellow-300">{activeRaid.code}</strong> lên màn hình!
                    </div>
                  ) : (
                    playersList.map((p, idx) => (
                      <div
                        key={p.studentId}
                        className={`px-3 py-2 rounded-xl flex items-center justify-between text-xs font-bold ${
                          idx === 0
                            ? 'bg-yellow-400/20 border border-yellow-400/50 text-yellow-200'
                            : 'bg-white/5 text-slate-200'
                        }`}
                      >
                        <div className="truncate">
                          <span className="font-black mr-1.5">
                            {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                          </span>
                          {p.name} ({p.classCode})
                        </div>
                        <span className="font-black text-amber-300 shrink-0 ml-2">
                          {p.damage} DMG ({p.correct}/{p.answered})
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Create New Boss Raid Form (Visible when no active room OR toggled open; hidden in Projector Mode) */}
      {!projectorMode && (!activeRaid || showCreateForm) && (
      <form
        onSubmit={handleCreateRaid}
        className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-black text-slate-900 flex items-center gap-2">
            <Plus className="w-5 h-5 text-emerald-600" /> Tạo Phòng Đấu Trùm Mới
          </h2>
          <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-extrabold">
            📚 Bộ câu hỏi sẽ dùng cho Trùm: <strong>{effectiveCreateQuestionIds.length} câu</strong>
          </span>
        </div>

        {/* Basic Settings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="md:col-span-2">
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Tên trận đấu</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Lớp tham gia</label>
            <select
              value={form.classFilter}
              onChange={(e) => setForm((p) => ({ ...p, classFilter: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            >
              <option value="all">Tất cả các lớp</option>
              {classList.map((c) => (
                <option key={c} value={c}>
                  Chỉ Lớp {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Chọn Trùm 3D</label>
            <select
              value={form.bossName}
              onChange={(e) => {
                const preset = BOSS_PRESETS.find((b) => b.name === e.target.value) || BOSS_PRESETS[0];
                setForm((p) => ({ ...p, bossName: preset.name, bossColor: preset.color }));
              }}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            >
              {BOSS_PRESETS.map((b) => (
                <option key={b.name} value={b.name}>
                  👹 {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Máu Trùm (HP)</label>
            <select
              value={form.bossMaxHp}
              onChange={(e) => setForm((p) => ({ ...p, bossMaxHp: Number(e.target.value) }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            >
              <option value={500}>500 HP (Nhóm nhỏ ~5 HS)</option>
              <option value={1500}>1.500 HP (Lớp ~15–25 HS)</option>
              <option value={3000}>3.000 HP (Cả lớp ~30–40 HS)</option>
              <option value={5000}>5.000 HP (Siêu Trùm Toàn Khối)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Xu thưởng khi hạ Trùm</label>
            <select
              value={form.rewardCoins}
              onChange={(e) => setForm((p) => ({ ...p, rewardCoins: Number(e.target.value) }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            >
              <option value={50}>+50 Xu / học sinh</option>
              <option value={100}>+100 Xu / học sinh</option>
              <option value={150}>+150 Xu / học sinh</option>
              <option value={200}>+200 Xu / học sinh (Sự kiện)</option>
            </select>
          </div>

          <div className="md:col-span-2 flex items-end">
            <button
              type="submit"
              disabled={creating || effectiveCreateQuestionIds.length === 0}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 hover:from-rose-700 hover:to-orange-600 text-white font-black text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
            >
              <Flame className="w-4 h-4" />
              {creating
                ? 'Đang mở phòng...'
                : `MỞ PHÒNG ĐẤU TRÙM (${effectiveCreateQuestionIds.length} CÂU HỎI)`}
            </button>
          </div>
        </div>

        {/* BOSS QUESTION PICKER & PREVIEW PANEL */}
        <div className="rounded-2xl border-2 border-indigo-200 bg-slate-50 p-4 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              <h3 className="font-black text-slate-900 text-sm md:text-base">
                Chọn & Xem Trước Bộ Câu Hỏi Của Boss
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center bg-white border border-slate-300 rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => {
                    setPickMode('manual');
                    setShowCreatePreview(true);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer flex items-center gap-1 ${
                    pickMode === 'manual' ? 'bg-indigo-600 text-white' : 'text-slate-600'
                  }`}
                >
                  <CheckSquare className="w-3.5 h-3.5" /> Tự chọn từng câu ({selectedQIds.length})
                </button>
                <button
                  type="button"
                  onClick={() => setPickMode('auto')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer flex items-center gap-1 ${
                    pickMode === 'auto' ? 'bg-indigo-600 text-white' : 'text-slate-600'
                  }`}
                >
                  <ListChecks className="w-3.5 h-3.5" /> Tự động theo bộ lọc (
                  {Math.min(60, candidateQuestions.length)})
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowCreatePreview((v) => !v)}
                className="px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-extrabold cursor-pointer flex items-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" />
                {showCreatePreview ? 'Thu gọn danh sách' : 'Xem danh sách câu hỏi'}
              </button>
            </div>
          </div>

          {/* Filter Bar: Subject, Grade, Lesson, Difficulty, Search */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
            <select
              value={form.subject}
              onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value, lessonId: 'all' }))}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
            >
              <option value="all">Cả 2 môn (Tin + Công nghệ)</option>
              <option value="tin-hoc">💻 Chỉ Môn Tin học</option>
              <option value="cong-nghe">🔧 Chỉ Môn Công nghệ</option>
            </select>

            <select
              value={form.grade}
              onChange={(e) => setForm((p) => ({ ...p, grade: Number(e.target.value), lessonId: 'all' }))}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
            >
              <option value={0}>Tất cả Khối 3–5</option>
              <option value={3}>Khối Lớp 3</option>
              <option value={4}>Khối Lớp 4</option>
              <option value={5}>Khối Lớp 5</option>
            </select>

            <select
              value={form.lessonId}
              onChange={(e) => setForm((p) => ({ ...p, lessonId: e.target.value }))}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
            >
              <option value="all">📖 Tất cả bài học SGK</option>
              <option value="advanced-only">🔥 Chỉ câu hỏi Nâng cao</option>
              {availableLessons.map((l) => (
                <option key={l.id} value={l.id}>
                  [{l.subject === 'cong-nghe' ? 'CN' : 'TH'}
                  {l.grade}] {l.title}
                </option>
              ))}
            </select>

            <select
              value={form.difficulty}
              onChange={(e) => setForm((p) => ({ ...p, difficulty: e.target.value }))}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
            >
              <option value="all">Mọi độ khó</option>
              <option value="Dễ">Dễ</option>
              <option value="Trung bình">Trung bình</option>
              <option value="Khó">Khó</option>
            </select>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={qSearch}
                onChange={(e) => setQSearch(e.target.value)}
                placeholder="Tìm nội dung câu hỏi..."
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
              />
            </div>
          </div>

          {/* Quick Selection Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="font-bold text-slate-600">
              Tìm thấy <strong className="text-indigo-700">{candidateQuestions.length}</strong> câu hỏi khớp bộ lọc
              {pickMode === 'manual' && (
                <span className="ml-2 text-emerald-700">
                  • Đã tích chọn: <strong>{selectedQIds.length}/100</strong> câu
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => handlePickRandom(10)}
                className="px-2.5 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 font-extrabold cursor-pointer flex items-center gap-1"
              >
                <Shuffle className="w-3.5 h-3.5" /> Chọn nhanh 10 câu
              </button>
              <button
                type="button"
                onClick={() => handlePickRandom(20)}
                className="px-2.5 py-1.5 rounded-lg bg-sky-100 hover:bg-sky-200 text-sky-900 font-extrabold cursor-pointer flex items-center gap-1"
              >
                <Shuffle className="w-3.5 h-3.5" /> Chọn nhanh 20 câu
              </button>
              {pickMode === 'manual' && (
                <>
                  <button
                    type="button"
                    onClick={handleSelectAllFiltered}
                    className="px-2.5 py-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-extrabold cursor-pointer"
                  >
                    ✓ Chọn hết đang lọc
                  </button>
                  {selectedQIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedQIds([])}
                      className="px-2.5 py-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 font-extrabold cursor-pointer"
                    >
                      ✕ Bỏ chọn hết
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Question List with Correct Answer Preview */}
          {showCreatePreview && (
            <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
              {candidateQuestions.length === 0 ? (
                <div className="text-center py-6 text-slate-400 text-xs font-bold bg-white rounded-xl border border-slate-200">
                  Không có câu hỏi nào khớp với bộ lọc hiện tại.
                </div>
              ) : (
                candidateQuestions.map((q, idx) => {
                  const isChecked =
                    pickMode === 'manual'
                      ? selectedQIds.includes(q.id)
                      : idx < 60;
                  const correctText = q.options?.[q.correctIndex] || '';
                  return (
                    <div
                      key={q.id}
                      onClick={() => {
                        if (pickMode === 'manual') toggleQuestionId(q.id);
                      }}
                      className={`block p-3 rounded-xl border transition ${
                        pickMode === 'manual' ? 'cursor-pointer select-none' : ''
                      } ${
                        isChecked
                          ? 'bg-indigo-50/80 border-indigo-400 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {pickMode === 'manual' ? (
                          <input
                            type="checkbox"
                            checked={isChecked}
                            readOnly
                            className="mt-1 w-4 h-4 accent-indigo-600 shrink-0 pointer-events-none"
                          />
                        ) : (
                          <span className="mt-0.5 px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 text-[10px] font-black shrink-0">
                            #{idx + 1}
                          </span>
                        )}
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                            <span
                              className={`px-2 py-0.5 rounded font-black ${
                                q.subject === 'cong-nghe'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-sky-100 text-sky-800'
                              }`}
                            >
                              {q.subject === 'cong-nghe' ? '🔧 CN' : '💻 TH'} Lớp {q.grade}
                            </span>
                            {q.lessonName && (
                              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-bold truncate max-w-[260px]">
                                {q.lessonName}
                              </span>
                            )}
                            <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">
                              {q.difficulty}
                            </span>
                          </div>
                          <div className="font-extrabold text-slate-900 text-xs md:text-sm leading-snug">
                            {q.question}
                          </div>
                          <div className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            <span>
                              Đáp án đúng ({['A', 'B', 'C', 'D'][q.correctIndex]}): {correctText}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      </form>
      )}

      {/* List of existing rooms */}
      {raids.length > 1 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
          <h3 className="text-sm font-black text-slate-700">Các phòng Đấu Trùm đã tạo ({raids.length})</h3>
          <div className="flex flex-wrap gap-2">
            {raids.map((r) => (
              <button
                key={r.id}
                onClick={() => setSelectedRaidId(r.id)}
                className={`px-3.5 py-2 rounded-xl border text-xs font-extrabold cursor-pointer transition ${
                  activeRaid?.id === r.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                #{r.code} • {r.title} ({r.status})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* MODAL: INSPECT / EDIT QUESTIONS OF THE ACTIVE BOSS ROOM */}
      {inspectModalOpen && activeRaid && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-4xl max-h-[88vh] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden">
            <div className="px-6 py-4 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-yellow-300">
                  MÃ PHÒNG #{activeRaid.code} • {activeRaid.bossName}
                </div>
                <h3 className="text-lg font-black">
                  {editingActiveIds
                    ? `✏️ Chỉnh sửa bộ câu hỏi phòng này (${editingActiveIds.length} câu đã chọn)`
                    : `📚 Bộ Câu Hỏi Của Boss (${activeRaidQuestions.length} câu)`}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {activeRaid.status === 'waiting' && !editingActiveIds && (
                  <button
                    onClick={() => {
                      setEditingActiveIds(activeRaidQuestions.map((q) => q.id));
                      setEditFilterSearch('');
                    }}
                    className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs cursor-pointer"
                  >
                    ✏️ Đổi bộ câu hỏi
                  </button>
                )}
                {editingActiveIds && (
                  <button
                    disabled={savingActiveQs}
                    onClick={handleSaveActiveRaidQuestions}
                    className="px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs cursor-pointer disabled:opacity-50"
                  >
                    {savingActiveQs ? 'Đang lưu...' : `💾 Lưu (${editingActiveIds.length} câu)`}
                  </button>
                )}
                <button
                  onClick={() => {
                    setInspectModalOpen(false);
                    setEditingActiveIds(null);
                  }}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {editingActiveIds ? (
              <div className="p-5 flex-1 overflow-y-auto space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative flex-1 min-w-[220px]">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      value={editFilterSearch}
                      onChange={(e) => setEditFilterSearch(e.target.value)}
                      placeholder="Tìm câu hỏi hoặc bài học để thêm/bớt..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingActiveIds([])}
                    className="px-3 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-extrabold cursor-pointer"
                  >
                    Bỏ chọn hết
                  </button>
                </div>

                <div className="space-y-2">
                  {questions
                    .filter((q) => {
                      const kw = editFilterSearch.trim().toLowerCase();
                      if (!kw) return true;
                      return (
                        String(q.question || '').toLowerCase().includes(kw) ||
                        String(q.lessonName || '').toLowerCase().includes(kw)
                      );
                    })
                    .map((q) => {
                      const checked = editingActiveIds.includes(q.id);
                      return (
                        <div
                          key={q.id}
                          onClick={() =>
                            setEditingActiveIds((prev) =>
                              prev.includes(q.id)
                                ? prev.filter((id) => id !== q.id)
                                : prev.length < 100
                                ? [...prev, q.id]
                                : prev
                            )
                          }
                          className={`block p-3 rounded-xl border cursor-pointer select-none ${
                            checked ? 'bg-indigo-50 border-indigo-400' : 'bg-white border-slate-200'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <input
                              type="checkbox"
                              checked={checked}
                              readOnly
                              className="mt-1 w-4 h-4 accent-indigo-600 shrink-0 pointer-events-none"
                            />
                            <div className="space-y-1">
                              <div className="text-[11px] font-bold text-slate-500">
                                {q.subject === 'cong-nghe' ? '🔧 Công nghệ' : '💻 Tin học'} Lớp {q.grade}
                                {q.lessonName ? ` • ${q.lessonName}` : ''} • {q.difficulty}
                              </div>
                              <div className="font-extrabold text-slate-900 text-sm">{q.question}</div>
                              <div className="text-xs font-bold text-emerald-700">
                                ✓ Đáp án đúng: {q.options?.[q.correctIndex]}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            ) : (
              <div className="p-5 flex-1 overflow-y-auto space-y-3">
                {activeRaidQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2 py-0.5 rounded-md bg-slate-900 text-white font-black">
                        Câu {idx + 1}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md font-black ${
                          q.subject === 'cong-nghe'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-sky-100 text-sky-800'
                        }`}
                      >
                        {q.subject === 'cong-nghe' ? '🔧 Công nghệ' : '💻 Tin học'} Lớp {q.grade}
                      </span>
                      {q.lessonName && (
                        <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 font-bold">
                          {q.lessonName}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 font-bold">
                        {q.difficulty}
                      </span>
                    </div>

                    <div className="font-extrabold text-slate-900 text-sm md:text-base">
                      {q.question}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {(q.options || []).map((opt, oi) => {
                        const isCorrect = oi === q.correctIndex;
                        return (
                          <div
                            key={oi}
                            className={`px-3 py-2 rounded-xl text-xs md:text-sm border flex items-center gap-2 ${
                              isCorrect
                                ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-extrabold'
                                : 'bg-white border-slate-200 text-slate-700'
                            }`}
                          >
                            <span className="font-black">{['A', 'B', 'C', 'D'][oi]}.</span>
                            <span>{opt}</span>
                            {isCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 ml-auto shrink-0" />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {q.explanation && (
                      <div className="text-xs text-slate-600 bg-sky-50 px-3 py-2 rounded-xl border border-sky-100">
                        <strong className="text-sky-800">Ghi nhớ SGK:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
