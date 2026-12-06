import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Swords,
  Users,
  Trophy,
  Volume2,
  CheckCircle2,
  XCircle,
  Gift,
  Sparkles,
  LogOut,
  Flame,
  Clock,
} from 'lucide-react';
import BossPreview3D from './BossPreview3D';
import BossRaidLobby3D from './BossRaidLobby3D';
import {
  claimRaidRewardRealtime,
  joinRaidRealtime,
  submitRaidHitRealtime,
} from '../firebase/realtimeService';
import { sound } from '../utils/sound';
import { speech } from '../utils/speech';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function BossRaidStudent({ user, raids = [], duels = [], questions = [] }) {
  const [activeRaidId, setActiveRaidId] = useState(null);
  const [roomCodeInput, setRoomCodeInput] = useState('');
  const [joinError, setJoinError] = useState('');
  const [joining, setJoining] = useState(false);

  // Battle state
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [hitFeedback, setHitFeedback] = useState(null);
  const [combo, setCombo] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [claiming, setClaiming] = useState(false);
  const [claimMsg, setClaimMsg] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const openRaids = useMemo(
    () =>
      raids.filter(
        (r) =>
          (r.status === 'waiting' || r.status === 'active' || r.status === 'victory') &&
          (r.classFilter === 'all' || r.classFilter === user?.classCode)
      ),
    [raids, user?.classCode]
  );

  const activeRaid = useMemo(
    () => raids.find((r) => r.id === activeRaidId) || null,
    [raids, activeRaidId]
  );

  // Track boss HP drops to trigger 3D hit shake & explosion
  const prevHpRef = useRef(null);
  const [hitPulse, setHitPulse] = useState(0);
  useEffect(() => {
    if (!activeRaid) return;
    if (prevHpRef.current !== null && activeRaid.bossHp < prevHpRef.current) {
      setHitPulse((n) => n + 1);
    }
    prevHpRef.current = activeRaid.bossHp;
  }, [activeRaid?.bossHp]);

  useEffect(() => {
    return () => speech.stop();
  }, []);

  // Build shuffled question deck for the active raid
  const raidQuestions = useMemo(() => {
    if (!activeRaid) return [];
    let pool = [];
    if (Array.isArray(activeRaid.questionIds) && activeRaid.questionIds.length > 0) {
      const idSet = new Set(activeRaid.questionIds);
      pool = questions.filter((q) => idSet.has(q.id));
    }
    if (pool.length === 0) {
      pool = questions.filter((q) => {
        const matchS = activeRaid.subject === 'all' || (q.subject || 'tin-hoc') === activeRaid.subject;
        const matchG = !activeRaid.grade || Number(q.grade) === Number(activeRaid.grade);
        return matchS && matchG;
      });
    }
    if (pool.length === 0) pool = questions;
    return shuffle(pool);
  }, [activeRaid?.id, questions.length]);

  const currentQuestion = raidQuestions.length > 0 ? raidQuestions[qIdx % raidQuestions.length] : null;

  const handleJoinRaid = async (raid) => {
    if (!raid) return;
    setJoining(true);
    setJoinError('');
    try {
      await joinRaidRealtime(raid.id, user);
      sound.victory();
      setActiveRaidId(raid.id);
      setQIdx(0);
      setSelectedOpt(null);
      setHitFeedback(null);
      setCombo(0);
      setClaimMsg('');
    } catch (err) {
      setJoinError(err.message || 'Không thể vào phòng Đấu Trùm!');
    } finally {
      setJoining(false);
    }
  };

  const handleJoinByCode = async (e) => {
    e.preventDefault();
    const clean = roomCodeInput.trim();
    const found = raids.find((r) => String(r.code) === clean && r.status !== 'ended');
    if (!found) {
      setJoinError(`Không tìm thấy phòng Đấu Trùm mã "${clean}" đang mở!`);
      sound.wrong();
      return;
    }
    await handleJoinRaid(found);
  };

  const handleAnswer = async (optIdx) => {
    if (selectedOpt !== null || submitting || !currentQuestion || !activeRaid || activeRaid.status !== 'active') {
      return;
    }
    speech.stop();
    setIsSpeaking(false);
    setSelectedOpt(optIdx);
    setSubmitting(true);

    const isCorrect = optIdx === currentQuestion.correctIndex;
    const nextCombo = isCorrect ? combo + 1 : 0;
    setCombo(nextCombo);
    const dmg = isCorrect ? 100 + Math.min(nextCombo - 1, 5) * 20 : 0;

    if (isCorrect) {
      sound.attack();
      setTimeout(() => sound.correct(), 100);
    } else {
      sound.wrong();
    }

    try {
      await submitRaidHitRealtime(activeRaid.id, user, { damage: dmg, isCorrect });
      setHitFeedback({
        correct: isCorrect,
        damage: dmg,
        explanation: currentQuestion.explanation,
      });
    } catch (err) {
      setHitFeedback({
        correct: false,
        damage: 0,
        explanation: err.message || 'Trận đấu đã kết thúc!',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleNextQ = () => {
    speech.stop();
    setIsSpeaking(false);
    setSelectedOpt(null);
    setHitFeedback(null);
    setQIdx((i) => i + 1);
  };

  const handleClaimReward = async () => {
    if (!activeRaid || claiming) return;
    setClaiming(true);
    try {
      const res = await claimRaidRewardRealtime(activeRaid.id, user, activeRaid.rewardCoins || 100);
      sound.victory();
      setClaimMsg(
        res.claimed
          ? `🎉 Đã nhận +${res.bonusCoins} Xu, +${res.bonusCoins * 2} Điểm, +150 XP & Huy hiệu Anh Hùng Đấu Trùm!`
          : 'Em đã nhận phần thưởng trận này rồi!'
      );
    } catch (err) {
      setClaimMsg(err.message || 'Lỗi nhận thưởng');
    } finally {
      setClaiming(false);
    }
  };

  // ==================== ROOM LIST / CODE JOIN VIEW ====================
  if (!activeRaid) {
    return (
      <div className="space-y-6">
        <div className="rounded-3xl bg-gradient-to-r from-rose-700 via-red-700 to-purple-800 border-2 border-rose-400/50 p-6 blox-card flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-400 text-slate-950 text-xs font-black">
              <Swords className="w-3.5 h-3.5" /> CHẾ ĐỘ NHIỀU NGƯỜI CHƠI REALTIME
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white">
              ⚔️ Đấu Trùm Cả Lớp 3D (Classroom Boss Raid)
            </h2>
            <p className="text-sm text-rose-100 font-semibold">
              Cả lớp cùng trả lời nhanh câu hỏi SGK để bắn sập thanh máu Trùm khổng lồ ngay trên màn chiếu của thầy/cô!
            </p>
          </div>

          <form onSubmit={handleJoinByCode} className="flex items-center gap-2 w-full md:w-auto shrink-0">
            <input
              type="text"
              maxLength={6}
              value={roomCodeInput}
              onChange={(e) => {
                setRoomCodeInput(e.target.value.replace(/\D/g, ''));
                setJoinError('');
              }}
              placeholder="Nhập mã 4 số..."
              className="w-full md:w-44 px-4 py-3 rounded-2xl bg-slate-950/75 border-2 border-yellow-300/60 text-yellow-300 font-black text-lg text-center tracking-widest focus:outline-none focus:border-yellow-300"
            />
            <button
              type="submit"
              disabled={joining || !roomCodeInput.trim()}
              className="blox-btn px-5 py-3.5 rounded-2xl bg-yellow-400 text-slate-950 font-black text-sm cursor-pointer disabled:opacity-50 shrink-0"
            >
              VÀO PHÒNG
            </button>
          </form>
        </div>

        {joinError && (
          <div className="p-3.5 rounded-2xl bg-rose-500/20 border border-rose-400 text-rose-200 font-bold text-sm">
            ⚠️ {joinError}
          </div>
        )}

        <div className="bg-slate-900/90 border-2 border-white/15 rounded-3xl p-6 blox-card space-y-4">
          <h3 className="text-lg font-black text-sky-300 flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-400" /> Phòng Đấu Trùm Đang Mở ({openRaids.length})
          </h3>

          {openRaids.length === 0 ? (
            <div className="text-center py-12 space-y-2 text-slate-400">
              <div className="text-5xl">🐉</div>
              <div className="font-black text-white text-lg">Hiện chưa có phòng Đấu Trùm nào mở!</div>
              <div className="text-sm">
                Khi thầy/cô mở phòng Đấu Trùm trên lớp, phòng sẽ tự động hiện ngay tại đây (Realtime 100%)!
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {openRaids.map((r) => {
                const playerCount = Object.keys(r.players || {}).length;
                const hpPct = Math.round(((r.bossHp || 0) / Math.max(1, r.bossMaxHp || 1)) * 100);
                return (
                  <div
                    key={r.id}
                    className="rounded-2xl border-2 border-rose-400/45 bg-gradient-to-br from-slate-800 to-slate-950 p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-yellow-400/20 border border-yellow-400/50 text-yellow-300 text-xs font-black tracking-wider">
                          MÃ PHÒNG: {r.code}
                        </span>
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-black ${
                            r.status === 'active'
                              ? 'bg-emerald-500 text-slate-950 animate-pulse'
                              : r.status === 'victory'
                              ? 'bg-amber-400 text-slate-950'
                              : 'bg-sky-500/25 text-sky-300'
                          }`}
                        >
                          {r.status === 'active'
                            ? '🔥 ĐANG CHIẾN ĐẤU'
                            : r.status === 'victory'
                            ? '🏆 ĐÃ HẠ TRÙM'
                            : '⏳ ĐANG CHỜ VÀO PHÒNG'}
                        </span>
                      </div>

                      <h4 className="text-xl font-black text-white">{r.title}</h4>
                      <div className="text-xs text-slate-300 font-bold">
                        👹 Trùm: <strong className="text-rose-300">{r.bossName}</strong> • Chủ phòng: {r.hostName}
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-bold text-rose-200 mb-1">
                          <span>Máu Trùm</span>
                          <span>
                            {r.bossHp} / {r.bossMaxHp} HP ({hpPct}%)
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-slate-950 overflow-hidden border border-white/15">
                          <div
                            className="h-full bg-gradient-to-r from-rose-500 to-amber-400"
                            style={{ width: `${hpPct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      <div className="text-xs font-bold text-slate-300 flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4 text-sky-400" /> {playerCount} bạn
                        </span>
                        <span className="text-yellow-300">🎁 +{r.rewardCoins || 100} Xu</span>
                      </div>
                      <button
                        disabled={joining}
                        onClick={() => handleJoinRaid(r)}
                        className="blox-btn px-4 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 text-white font-black text-xs cursor-pointer"
                      >
                        THAM CHIẾN NGAY ⚔️
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==================== INSIDE LIVE RAID ROOM ====================
  const playersList = Object.values(activeRaid.players || {}).sort((a, b) => b.damage - a.damage);
  const myRaidStats = activeRaid.players?.[user.id];
  const hpPct = Math.round(((activeRaid.bossHp || 0) / Math.max(1, activeRaid.bossMaxHp || 1)) * 100);

  return (
    <div className="space-y-5">
      {/* Top Room Header + Shared Boss HP */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-rose-950/90 to-indigo-950 border-2 border-rose-400/50 p-5 blox-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-yellow-400 text-slate-950 text-xs font-black tracking-wider">
                MÃ PHÒNG: {activeRaid.code}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-bold">
                👥 {playersList.length} chiến binh đang online
              </span>
            </div>
            <h2 className="text-2xl font-black text-white mt-1.5">
              👹 {activeRaid.bossName} — {activeRaid.title}
            </h2>
          </div>

          <button
            onClick={() => {
              speech.stop();
              setActiveRaidId(null);
            }}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Rời phòng
          </button>
        </div>

        {/* Giant Shared Boss HP Bar */}
        <div>
          <div className="flex justify-between text-sm font-black mb-1.5">
            <span className="text-rose-300">❤️ THANH MÁU TRÙM CHUNG CẢ LỚP</span>
            <span className="text-yellow-300">
              {activeRaid.bossHp} / {activeRaid.bossMaxHp} HP ({hpPct}%)
            </span>
          </div>
          <div className="h-6 rounded-full bg-slate-950 overflow-hidden border-2 border-rose-400/50 p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-rose-600 via-orange-500 to-yellow-400 transition-all duration-300"
              style={{ width: `${hpPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* FULL-WIDTH 3D MULTIPLAYER WAITING LOBBY */}
      {activeRaid.status === 'waiting' ? (
        <div className="space-y-3">
          <div className="rounded-2xl bg-sky-500/15 border border-sky-400/40 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-sky-200">
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-yellow-300 animate-spin" />
              Em đã vào Sảnh Chờ Chung 3D! Dùng phím WASD / mũi tên để chạy nhảy, vẫy tay & trò chuyện cùng các bạn trong lúc chờ thầy/cô bấm Bắt Đầu!
            </span>
            <span className="text-yellow-300 font-black">
              Kéo chuột xoay góc nhìn 360° • Phím Space để Nhảy
            </span>
          </div>
          <BossRaidLobby3D raid={activeRaid} user={user} duels={duels} questions={questions} isSpectator={false} height={470} />
        </div>
      ) : (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: 3D Boss + Live Feed + MVP */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-3xl bg-slate-900/90 border border-white/15 p-4 text-center">
            <BossPreview3D
              bossColor={activeRaid.bossColor || '#dc2626'}
              accentColor="#facc15"
              hitPulse={hitPulse}
              defeated={activeRaid.status === 'victory' || activeRaid.bossHp <= 0}
              height={220}
            />
            <div className="mt-2 p-2.5 rounded-2xl bg-slate-800/80 text-xs font-bold flex items-center justify-around">
              <div>
                <div className="text-slate-400">Sát thương của em</div>
                <div className="text-lg font-black text-amber-300">{myRaidStats?.damage || 0} DMG</div>
              </div>
              <div>
                <div className="text-slate-400">Combo hiện tại</div>
                <div className="text-lg font-black text-orange-400">🔥 x{combo}</div>
              </div>
            </div>
          </div>

          {/* Live MVP Ranking */}
          <div className="rounded-3xl bg-slate-900/90 border border-white/15 p-4 space-y-2.5">
            <h3 className="text-sm font-black text-yellow-300 flex items-center gap-1.5">
              <Trophy className="w-4 h-4" /> Top Gây Sát Thương (MVP)
            </h3>
            <div className="space-y-1.5 max-h-56 overflow-y-auto">
              {playersList.slice(0, 8).map((p, idx) => (
                <div
                  key={p.studentId}
                  className={`px-3 py-2 rounded-xl flex items-center justify-between text-xs font-bold ${
                    p.studentId === user.id
                      ? 'bg-sky-500/25 border border-sky-400/50 text-white'
                      : 'bg-slate-800/75 text-slate-200'
                  }`}
                >
                  <span className="truncate">
                    #{idx + 1} {p.name} ({p.classCode})
                  </span>
                  <span className="text-amber-300 font-black shrink-0 ml-2">{p.damage} DMG</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Active Question / Victory */}
        <div className="lg:col-span-8">

          {activeRaid.status === 'active' && currentQuestion && (
            <div className="rounded-3xl bg-slate-900/95 border-2 border-amber-400/50 p-5 md:p-6 space-y-4 blox-card">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <span className="px-3 py-1 rounded-full bg-indigo-500/25 text-indigo-200">
                  ⚔️ Đợt tấn công #{qIdx + 1} • {currentQuestion.subject === 'cong-nghe' ? '🔧 Công nghệ' : '💻 Tin học'} Lớp {currentQuestion.grade}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (isSpeaking) {
                      speech.stop();
                      setIsSpeaking(false);
                    } else {
                      setIsSpeaking(true);
                      speech.speakQuestion(currentQuestion, () => setIsSpeaking(false));
                    }
                  }}
                  className={`px-3 py-1 rounded-xl font-extrabold flex items-center gap-1 cursor-pointer border ${
                    isSpeaking
                      ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                      : 'bg-sky-500/20 text-sky-200 border-sky-400/40'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" /> {isSpeaking ? 'Đang đọc...' : 'Đọc câu hỏi'}
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/90 border border-white/10 text-white text-base md:text-lg font-extrabold leading-relaxed space-y-3">
                <div>{currentQuestion.question}</div>
                {currentQuestion.imageUrl && (
                  <img
                    src={currentQuestion.imageUrl}
                    alt="Minh họa câu hỏi"
                    className="max-h-48 mx-auto rounded-xl border border-white/15 object-contain bg-white/5"
                  />
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQuestion.options.map((opt, i) => {
                  const letters = ['A', 'B', 'C', 'D'];
                  const isChosen = selectedOpt === i;
                  const isCorrectOpt = i === currentQuestion.correctIndex;
                  let cls =
                    'bg-slate-800 hover:bg-rose-600/30 border-slate-600 hover:border-amber-400 text-slate-100';
                  if (selectedOpt !== null) {
                    if (isCorrectOpt) cls = 'bg-emerald-500/25 border-emerald-400 text-emerald-200';
                    else if (isChosen) cls = 'bg-rose-500/25 border-rose-400 text-rose-200';
                    else cls = 'bg-slate-800/50 border-slate-700 text-slate-400 opacity-60';
                  }
                  return (
                    <button
                      key={i}
                      disabled={selectedOpt !== null || submitting}
                      onClick={() => handleAnswer(i)}
                      className={`p-3.5 rounded-2xl border-2 text-left flex items-start gap-3 transition cursor-pointer ${cls}`}
                    >
                      <span className="w-7 h-7 rounded-xl bg-white/15 flex items-center justify-center font-black text-sm shrink-0">
                        {letters[i]}
                      </span>
                      <span className="font-bold text-sm md:text-base">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {hitFeedback && (
                <div
                  className={`p-4 rounded-2xl border-2 flex flex-wrap items-center justify-between gap-3 ${
                    hitFeedback.correct
                      ? 'bg-emerald-950/75 border-emerald-400/60'
                      : 'bg-rose-950/75 border-rose-400/60'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="font-black text-base flex items-center gap-2">
                      {hitFeedback.correct ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                          <span className="text-emerald-300">
                            CHÍ MẠNG! Bắn trúng Trùm -{hitFeedback.damage} HP!
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-rose-400" />
                          <span className="text-rose-300">Trượt mất rồi! Hãy thử đòn tiếp theo!</span>
                        </>
                      )}
                    </div>
                    {hitFeedback.explanation && (
                      <div className="text-xs text-slate-200">{hitFeedback.explanation}</div>
                    )}
                  </div>
                  <button
                    onClick={handleNextQ}
                    className="blox-btn px-5 py-2.5 rounded-xl bg-yellow-400 text-slate-950 font-black text-sm cursor-pointer shrink-0"
                  >
                    BẮN TIẾP ⚔️
                  </button>
                </div>
              )}
            </div>
          )}

          {(activeRaid.status === 'victory' || activeRaid.status === 'ended') && (
            <div className="rounded-3xl bg-gradient-to-b from-amber-900/70 via-indigo-950 to-slate-950 border-2 border-yellow-400 p-8 text-center space-y-5 blox-card">
              <div className="text-6xl">{activeRaid.status === 'victory' ? '🏆' : '🏁'}</div>
              <h3 className="text-3xl font-black text-yellow-300">
                {activeRaid.status === 'victory'
                  ? 'CẢ LỚP ĐÃ HẠ GỤC ĐẠI MA VƯƠNG!'
                  : 'TRẬN ĐẤU TRÙM ĐÃ KẾT THÚC!'}
              </h3>
              <p className="text-sky-100 font-bold">
                Em đã đóng góp <strong className="text-yellow-300">{myRaidStats?.damage || 0} sát thương</strong> (đúng {myRaidStats?.correct || 0}/{myRaidStats?.answered || 0} câu)!
              </p>

              {activeRaid.status === 'victory' && (
                <div>
                  {myRaidStats?.rewardClaimed || claimMsg ? (
                    <div className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 font-black text-sm">
                      <Sparkles className="w-5 h-5" />
                      {claimMsg || 'Em đã nhận thưởng chiến thắng trận này!'}
                    </div>
                  ) : (
                    <button
                      disabled={claiming}
                      onClick={handleClaimReward}
                      className="blox-btn px-7 py-4 rounded-2xl bg-gradient-to-r from-yellow-400 to-amber-400 text-slate-950 font-black text-base inline-flex items-center gap-2 cursor-pointer animate-bounce"
                    >
                      <Gift className="w-5 h-5" />
                      NHẬN +{activeRaid.rewardCoins || 100} XU & HUY HIỆU ⚔️
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      )}
    </div>
  );
}
