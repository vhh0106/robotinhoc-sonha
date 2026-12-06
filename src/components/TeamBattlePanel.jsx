import React, { useMemo, useState } from 'react';
import {
  Flag,
  Play,
  Square,
  Trash2,
  Users,
  Trophy,
  Plus,
  CheckCircle2,
  XCircle,
  Volume2,
  LogOut,
} from 'lucide-react';
import {
  createTeamBattleRealtime,
  deleteTeamBattleRealtime,
  joinTeamBattleRealtime,
  submitTeamAnswerRealtime,
  updateTeamBattleStatusRealtime,
} from '../firebase/realtimeService';
import { sound } from '../utils/sound';
import { speech } from '../utils/speech';

function shuffle(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

// =========================================================================
// TEACHER PROJECTOR VIEW: 4-TEAM RACE / TUG-OF-WAR REALTIME
// =========================================================================
export function TeamBattleTeacher({ user, teamBattles = [], questions = [], classList = [], onToast }) {
  const [selectedId, setSelectedId] = useState(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({
    title: 'Đua Xe 4 Tổ — Ôn Tập Tin Học & Công Nghệ!',
    subject: 'all',
    grade: 0,
    classFilter: 'all',
    teamCount: 4,
    targetScore: 1000,
  });

  const activeBattle = useMemo(() => {
    if (selectedId) {
      const f = teamBattles.find((b) => b.id === selectedId);
      if (f) return f;
    }
    return teamBattles.find((b) => b.status !== 'finished') || teamBattles[0] || null;
  }, [teamBattles, selectedId]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      const matching = questions.filter((q) => {
        const ms = form.subject === 'all' || (q.subject || 'tin-hoc') === form.subject;
        const mg = Number(form.grade) === 0 || Number(q.grade) === Number(form.grade);
        return ms && mg;
      });
      const created = await createTeamBattleRealtime({
        ...form,
        hostName: user?.fullName || 'Giáo viên',
        questionIds: shuffle(matching).slice(0, 60).map((q) => q.id),
      });
      setSelectedId(created.id);
      onToast?.(`🏁 Đã mở phòng Đấu ${form.teamCount} Tổ mã #${created.code}!`);
    } catch (err) {
      alert('Lỗi tạo phòng Đấu Tổ: ' + err.message);
    } finally {
      setCreating(false);
    }
  };

  const teamsArr = activeBattle ? Object.values(activeBattle.teams || {}) : [];
  const playersArr = activeBattle ? Object.values(activeBattle.players || {}) : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
          <Flag className="w-7 h-7 text-emerald-600" /> Thi Đấu Chia Tổ 3D Realtime (2–4 Tổ Đối Kháng)
        </h1>
        <p className="text-sm text-slate-500 font-semibold">
          Chia lớp thành Tổ 1–4 đua xe tốc độ trên màn chiếu — tổ nào trả lời đúng nhiều hơn sẽ cán đích vô địch trước!
        </p>
      </div>

      {/* Live Race Track Projector */}
      {activeBattle && (
        <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white border-2 border-emerald-400/50 p-6 shadow-2xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-2xl bg-yellow-400 text-slate-950 font-black text-2xl tracking-widest">
                MÃ: {activeBattle.code}
              </div>
              <div>
                <div className="text-xs font-black text-emerald-300 uppercase">
                  {activeBattle.status === 'active'
                    ? '🔥 ĐƯỜNG ĐUA ĐANG BÙNG NỔ!'
                    : activeBattle.status === 'finished'
                    ? '🏆 ĐÃ TÌM RA TỔ VÔ ĐỊCH!'
                    : '⏳ ĐANG CHỜ HỌC SINH CHỌN TỔ'}
                </div>
                <h2 className="text-xl md:text-2xl font-black">{activeBattle.title}</h2>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {activeBattle.status === 'waiting' && (
                <button
                  onClick={() =>
                    updateTeamBattleStatusRealtime(activeBattle.id, 'active').then(() =>
                      onToast?.('🚀 Cuộc đua 4 Tổ đã bắt đầu!')
                    )
                  }
                  className="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-sm flex items-center gap-1.5 cursor-pointer animate-pulse"
                >
                  <Play className="w-4 h-4 fill-slate-950" /> BẮT ĐẦU ĐUA!
                </button>
              )}
              {activeBattle.status === 'active' && (
                <button
                  onClick={() => updateTeamBattleStatusRealtime(activeBattle.id, 'finished')}
                  className="px-4 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-black text-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Square className="w-4 h-4 fill-slate-950" /> Kết thúc
                </button>
              )}
              <button
                onClick={() => {
                  if (window.confirm('Xóa phòng Đấu Tổ này?')) {
                    deleteTeamBattleRealtime(activeBattle.id).then(() => {
                      setSelectedId(null);
                      onToast?.('🗑️ Đã xóa phòng Đấu Tổ!');
                    });
                  }
                }}
                className="px-4 py-2.5 rounded-xl bg-rose-500/25 border border-rose-400/50 text-rose-200 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" /> Xóa phòng
              </button>
            </div>
          </div>

          {/* Animated Team Race Lanes */}
          <div className="space-y-3.5">
            {teamsArr.map((t) => {
              const pct = Math.min(100, Math.round(((t.score || 0) / Math.max(1, activeBattle.targetScore)) * 100));
              const teamPlayers = playersArr.filter((p) => p.teamId === t.id);
              const isWinner = activeBattle.winnerTeamId === t.id;
              return (
                <div
                  key={t.id}
                  className={`p-4 rounded-2xl border-2 transition ${
                    isWinner
                      ? 'bg-yellow-400/20 border-yellow-400 ring-2 ring-yellow-300'
                      : 'bg-slate-900/80 border-white/10'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-sm font-black">
                    <span className="flex items-center gap-2">
                      <span>{t.emoji}</span>
                      <span>{t.name}</span>
                      <span className="text-xs text-slate-400 font-bold">({teamPlayers.length} bạn)</span>
                      {isWinner && (
                        <span className="px-2 py-0.5 rounded-full bg-yellow-400 text-slate-950 text-xs">
                          👑 VÔ ĐỊCH!
                        </span>
                      )}
                    </span>
                    <span className="text-yellow-300">
                      {t.score || 0} / {activeBattle.targetScore} điểm ({pct}%)
                    </span>
                  </div>
                  <div className="relative h-9 rounded-full bg-slate-950 border border-white/15 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(4, pct)}%`, backgroundColor: t.color }}
                    />
                    <span
                      className="absolute top-1/2 -translate-y-1/2 text-xl transition-all duration-500"
                      style={{ left: `calc(${Math.min(92, pct)}% + 6px)` }}
                    >
                      🏎️
                    </span>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-lg">🏁</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-xs font-bold text-slate-300 flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Users className="w-4 h-4 text-sky-400" /> Tổng {playersArr.length} học sinh đã chọn tổ
            </span>
            <span>Mục tiêu về đích: {activeBattle.targetScore} điểm</span>
          </div>
        </div>
      )}

      {/* Create Team Battle Form */}
      <form
        onSubmit={handleCreate}
        className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4"
      >
        <h2 className="font-black text-slate-900 flex items-center gap-2">
          <Plus className="w-5 h-5 text-emerald-600" /> Mở Phòng Thi Đấu Tổ Mới
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="md:col-span-2">
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Tên cuộc đua</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Số tổ thi đấu</label>
            <select
              value={form.teamCount}
              onChange={(e) => setForm((p) => ({ ...p, teamCount: Number(e.target.value) }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            >
              <option value={2}>2 Tổ (Đỏ vs Xanh)</option>
              <option value={3}>3 Tổ</option>
              <option value={4}>4 Tổ (Tổ 1, 2, 3, 4)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Điểm về đích</label>
            <select
              value={form.targetScore}
              onChange={(e) => setForm((p) => ({ ...p, targetScore: Number(e.target.value) }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            >
              <option value={500}>500 điểm (Nhanh ~3p)</option>
              <option value={1000}>1.000 điểm (Tiêu chuẩn)</option>
              <option value={2000}>2.000 điểm (Cả lớp 35 HS)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Môn học</label>
            <select
              value={form.subject}
              onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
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
              onChange={(e) => setForm((p) => ({ ...p, grade: Number(e.target.value) }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            >
              <option value={0}>Khối 3–5</option>
              <option value={3}>Lớp 3</option>
              <option value={4}>Lớp 4</option>
              <option value={5}>Lớp 5</option>
            </select>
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
          <div className="flex items-end">
            <button
              type="submit"
              disabled={creating}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm cursor-pointer shadow-sm disabled:opacity-50"
            >
              {creating ? 'Đang mở...' : '🏁 MỞ PHÒNG ĐẤU TỔ'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

// =========================================================================
// STUDENT VIEW: JOIN A TEAM (TỔ 1–4) & RACE REALTIME
// =========================================================================
export function TeamBattleStudent({ user, teamBattles = [], questions = [] }) {
  const [activeId, setActiveId] = useState(null);
  const [myTeamId, setMyTeamId] = useState('');
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const openBattles = useMemo(
    () =>
      teamBattles.filter(
        (b) => b.classFilter === 'all' || b.classFilter === user?.classCode
      ),
    [teamBattles, user?.classCode]
  );

  const activeBattle = useMemo(
    () => teamBattles.find((b) => b.id === activeId) || null,
    [teamBattles, activeId]
  );

  const battleQuestions = useMemo(() => {
    if (!activeBattle) return [];
    const byId = new Map(questions.map((q) => [q.id, q]));
    const list = (activeBattle.questionIds || []).map((id) => byId.get(id)).filter(Boolean);
    return shuffle(list.length > 0 ? list : questions);
  }, [activeBattle?.id, questions.length]);

  const currentQ = battleQuestions.length > 0 ? battleQuestions[qIdx % battleQuestions.length] : null;

  const handleJoinTeam = async (battle, teamId) => {
    await joinTeamBattleRealtime(battle.id, user, teamId);
    sound.victory();
    setActiveId(battle.id);
    setMyTeamId(teamId);
    setQIdx(0);
    setSelectedOpt(null);
    setFeedback(null);
  };

  const handleAnswer = async (optIdx) => {
    if (selectedOpt !== null || !currentQ || !activeBattle || activeBattle.status !== 'active') return;
    setSelectedOpt(optIdx);
    const ok = optIdx === currentQ.correctIndex;
    if (ok) sound.correct();
    else sound.wrong();
    await submitTeamAnswerRealtime(activeBattle.id, user, myTeamId, ok, 100).catch(() => {});
    setFeedback({ ok, explanation: currentQ.explanation });
  };

  if (!activeBattle) {
    return (
      <div className="space-y-4">
        <div className="rounded-3xl bg-gradient-to-r from-emerald-700 via-teal-700 to-sky-800 border-2 border-emerald-400/50 p-6 blox-card">
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            <Flag className="w-7 h-7 text-yellow-300" /> 🏁 Đấu Tổ Kéo Co / Đua Xe 4 Tổ Realtime
          </h2>
          <p className="text-sm text-emerald-100 font-semibold mt-1">
            Chọn đúng Tổ của em và trả lời thật nhanh câu hỏi SGK để giúp Tổ mình về đích Vô địch!
          </p>
        </div>

        {openBattles.length === 0 ? (
          <div className="rounded-3xl bg-slate-900/90 border border-white/10 p-12 text-center space-y-2">
            <div className="text-5xl">🏎️</div>
            <div className="text-lg font-black text-white">Chưa có cuộc đua Tổ nào đang mở!</div>
            <div className="text-xs text-slate-400">
              Khi thầy/cô mở phòng Thi Đấu 4 Tổ, cuộc đua sẽ tự động hiện ngay tại đây.
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {openBattles.map((b) => (
              <div
                key={b.id}
                className="rounded-3xl bg-slate-900/90 border-2 border-emerald-400/40 p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-yellow-400 text-slate-950 text-xs font-black">
                      MÃ: {b.code}
                    </span>
                    <h3 className="text-xl font-black text-white mt-1.5">{b.title}</h3>
                  </div>
                  <span className="text-xs font-black px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300">
                    {b.status === 'active' ? '🔥 Đang đua!' : b.status === 'finished' ? '🏆 Đã xong' : '⏳ Chọn tổ vào đua'}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                  {Object.values(b.teams || {}).map((t) => (
                    <button
                      key={t.id}
                      onClick={() => handleJoinTeam(b, t.id)}
                      className="blox-btn p-3.5 rounded-2xl text-white font-black text-sm flex flex-col items-center gap-1 cursor-pointer border-2 border-white/25"
                      style={{ backgroundColor: t.color }}
                    >
                      <span className="text-2xl">{t.emoji}</span>
                      <span>Vào {t.name.split('—')[0]}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const teamsArr = Object.values(activeBattle.teams || {});
  const myTeam = activeBattle.teams?.[myTeamId];

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-slate-900/90 border-2 border-emerald-400/50 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-black text-yellow-300">
              {myTeam?.emoji} Em đang thi đấu cho {myTeam?.name}
            </span>
            <h2 className="text-xl font-black text-white">{activeBattle.title}</h2>
          </div>
          <button
            onClick={() => setActiveId(null)}
            className="px-3.5 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Rời phòng
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {teamsArr.map((t) => (
            <div
              key={t.id}
              className={`p-2.5 rounded-xl border ${
                t.id === myTeamId ? 'border-yellow-400 bg-white/10' : 'border-white/10 bg-slate-950/60'
              }`}
            >
              <div className="text-xs font-black text-white truncate">
                {t.emoji} {t.name.split('—')[0]}
              </div>
              <div className="text-lg font-black text-yellow-300">
                {t.score || 0}/{activeBattle.targetScore}
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeBattle.status === 'waiting' && (
        <div className="rounded-3xl bg-slate-900/90 border border-sky-400/40 p-10 text-center space-y-2">
          <div className="text-5xl animate-bounce">🏎️</div>
          <h3 className="text-2xl font-black text-white">Đã vào {myTeam?.name}! Đang chờ thầy/cô bấm Bắt Đầu Đua...</h3>
        </div>
      )}

      {activeBattle.status === 'active' && currentQ && (
        <div className="rounded-3xl bg-slate-900/95 border-2 border-sky-400/40 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-sky-300">Câu tăng tốc #{qIdx + 1}</span>
            <button
              onClick={() => speech.speakQuestion(currentQ)}
              className="px-3 py-1 rounded-xl bg-sky-500/20 text-sky-200 text-xs font-extrabold flex items-center gap-1 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" /> Đọc câu hỏi
            </button>
          </div>
          <div className="p-4 rounded-2xl bg-slate-800 text-white font-black text-base md:text-lg">
            {currentQ.question}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQ.options.map((opt, oi) => {
              let cls = 'bg-slate-800 hover:bg-emerald-600/30 border-slate-600 text-slate-100';
              if (selectedOpt !== null) {
                if (oi === currentQ.correctIndex) cls = 'bg-emerald-500/25 border-emerald-400 text-emerald-200';
                else if (selectedOpt === oi) cls = 'bg-rose-500/25 border-rose-400 text-rose-200';
              }
              return (
                <button
                  key={oi}
                  disabled={selectedOpt !== null}
                  onClick={() => handleAnswer(oi)}
                  className={`p-3.5 rounded-2xl border-2 text-left font-bold text-sm flex items-center gap-2.5 cursor-pointer ${cls}`}
                >
                  <span className="w-7 h-7 rounded-xl bg-white/15 flex items-center justify-center font-black text-xs shrink-0">
                    {['A', 'B', 'C', 'D'][oi]}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
          {feedback && (
            <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-2xl bg-slate-800 border border-white/15">
              <span className={`font-black text-sm flex items-center gap-1.5 ${feedback.ok ? 'text-emerald-300' : 'text-rose-300'}`}>
                {feedback.ok ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                {feedback.ok ? 'Tăng tốc! +100 điểm cho Tổ của em!' : 'Chưa đúng rồi! Cố câu tiếp theo nhé!'}
              </span>
              <button
                onClick={() => {
                  setSelectedOpt(null);
                  setFeedback(null);
                  setQIdx((i) => i + 1);
                }}
                className="blox-btn px-5 py-2 rounded-xl bg-yellow-400 text-slate-950 font-black text-xs cursor-pointer"
              >
                CÂU TIẾP THEO →
              </button>
            </div>
          )}
        </div>
      )}

      {activeBattle.status === 'finished' && (
        <div className="rounded-3xl bg-gradient-to-b from-amber-900/70 to-slate-950 border-2 border-yellow-400 p-8 text-center space-y-3">
          <Trophy className="w-14 h-14 text-yellow-400 mx-auto" />
          <h3 className="text-3xl font-black text-yellow-300">
            🏆 {activeBattle.teams?.[activeBattle.winnerTeamId]?.name || 'ĐÃ KẾT THÚC CUỘC ĐUA'} VÔ ĐỊCH!
          </h3>
        </div>
      )}
    </div>
  );
}
