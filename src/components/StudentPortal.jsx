import React, { useMemo, useState } from 'react';
import {
  Play,
  Trophy,
  Palette,
  LogOut,
  Star,
  Coins,
  Swords,
  Sparkles,
  CheckCircle2,
  Clock,
  Medal,
  Flame,
  BookOpen,
  ArrowLeftRight,
  Cpu,
  Wrench,
  ChevronRight,
  Wifi,
  ShoppingBag,
  Gift,
  Users,
  ClipboardList,
  Gamepad2,
  Flag,
  Music,
} from 'lucide-react';
import AvatarPreview3D from './AvatarPreview3D';
import AvatarBadge from './AvatarBadge';
import AvatarCreator from './AvatarCreator';
import RobloxGame3D from './RobloxGame3D';
import BossRaidStudent from './BossRaidStudent';
import StudentAssignmentsAndReview from './StudentAssignmentsAndReview';
import PracticeMinigames from './PracticeMinigames';
import { TeamBattleStudent } from './TeamBattlePanel';
import {
  QuestsAndBadgesPanel,
  ShopPanel,
  getClaimableQuestsCount,
} from './ShopAndQuestsPanel';
import { getPetById } from '../data/shopCatalog';
import {
  computeClassLeaderboard,
  computeLeaderboard,
  saveAttemptRealtime,
  saveStudentAvatarRealtime,
} from '../firebase/realtimeService';
import { sound } from '../utils/sound';

export default function StudentPortal({
  user,
  students = [],
  questions = [],
  attempts = [],
  raids = [],
  assignments = [],
  submissions = [],
  teamBattles = [],
  duels = [],
  subjects = [],
  stages = [],
  lastSyncAt,
  onLogout,
}) {
  // First login -> create 3D avatar -> choose subject (Tin học / Công nghệ) -> play!
  const [view, setView] = useState(user?.avatarCreated ? 'subject-select' : 'avatar');
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedGrade, setSelectedGrade] = useState(user?.grade || 3);
  const [stageModeFilter, setStageModeFilter] = useState('all');
  const [selectedStage, setSelectedStage] = useState(null);
  const [lbSubjectFilter, setLbSubjectFilter] = useState('all');
  const [lbScope, setLbScope] = useState('class'); // class | all
  const [lbMode, setLbMode] = useState('individual'); // individual | classes
  const [bgmOn, setBgmOn] = useState(sound.bgmPlaying);

  const myAttempts = useMemo(
    () => attempts.filter((a) => a.studentId === user?.id),
    [attempts, user?.id]
  );

  const leaderboard = useMemo(
    () =>
      computeLeaderboard(students, attempts, {
        className: lbScope === 'class' ? user?.classCode : 'all',
        subject: lbSubjectFilter,
      }),
    [students, attempts, lbScope, user?.classCode, lbSubjectFilter]
  );

  const classLeaderboard = useMemo(
    () => computeClassLeaderboard(students, attempts, lbSubjectFilter),
    [students, attempts, lbSubjectFilter]
  );

  const openRaidsCount = useMemo(
    () =>
      raids.filter(
        (r) =>
          (r.status === 'waiting' || r.status === 'active') &&
          (r.classFilter === 'all' || r.classFilter === user?.classCode)
      ).length,
    [raids, user?.classCode]
  );

  const claimableQuests = useMemo(() => getClaimableQuestsCount(user), [user]);
  const equippedPet = useMemo(() => getPetById(user?.avatar?.pet), [user?.avatar?.pet]);

  const pendingAssignmentsCount = useMemo(() => {
    const doneIds = new Set(submissions.filter((s) => s.studentId === user?.id).map((s) => s.assignmentId));
    return assignments.filter(
      (a) =>
        a.status === 'open' &&
        (a.classFilter === 'all' || a.classFilter === user?.classCode) &&
        !doneIds.has(a.id)
    ).length;
  }, [assignments, submissions, user?.id, user?.classCode]);

  const openTeamBattlesCount = useMemo(
    () =>
      teamBattles.filter(
        (b) =>
          (b.status === 'waiting' || b.status === 'active') &&
          (b.classFilter === 'all' || b.classFilter === user?.classCode)
      ).length,
    [teamBattles, user?.classCode]
  );

  const handleSaveAvatar = async (avatar) => {
    await saveStudentAvatarRealtime(user, avatar);
    setView(selectedSubject ? 'lobby' : 'subject-select');
  };

  const handleChooseSubject = (subjectId) => {
    sound.correct();
    setSelectedSubject(subjectId);
    setSelectedGrade(user?.grade || 3);
    setStageModeFilter('all');
    setView('lobby');
  };

  const handleStartStage = (stage) => {
    sound.click();
    setSelectedStage(stage);
    setView('game');
  };

  const handleCompleteStage = async (payload) => {
    await saveAttemptRealtime(user, payload);
  };

  const activeSubjectObj = subjects.find((s) => s.id === selectedSubject) || subjects[0];

  const scopedStages = useMemo(() => {
    if (!selectedSubject) return [];
    return stages.filter(
      (st) => st.subject === selectedSubject && Number(st.grade) === Number(selectedGrade)
    );
  }, [stages, selectedSubject, selectedGrade]);

  const advancedStage = useMemo(
    () => scopedStages.find((s) => s.mode === 'advanced'),
    [scopedStages]
  );

  const lessonStagesByTopic = useMemo(() => {
    const lessons = scopedStages.filter((s) => s.mode !== 'advanced');
    const grouped = [];
    const map = {};
    lessons.forEach((st) => {
      const key = st.topic || 'Nội dung SGK';
      if (!map[key]) {
        map[key] = { topic: key, items: [] };
        grouped.push(map[key]);
      }
      map[key].items.push(st);
    });
    return grouped;
  }, [scopedStages]);

  const bestAttemptByStage = useMemo(() => {
    const map = {};
    myAttempts.forEach((a) => {
      const prev = map[a.stageId];
      if (!prev || (a.stars || 0) > (prev.stars || 0) || (a.score || 0) > (prev.score || 0)) {
        map[a.stageId] = a;
      }
    });
    return map;
  }, [myAttempts]);

  if (!user) return null;

  if (view === 'avatar') {
    return (
      <AvatarCreator
        user={user}
        isFirstLogin={!user.avatarCreated}
        onSave={handleSaveAvatar}
        onCancel={user.avatarCreated ? () => setView(selectedSubject ? 'lobby' : 'subject-select') : undefined}
      />
    );
  }

  if (view === 'game' && selectedStage) {
    return (
      <RobloxGame3D
        user={user}
        stage={selectedStage}
        questions={questions}
        onComplete={handleCompleteStage}
        onExit={() => {
          setSelectedStage(null);
          setView('lobby');
        }}
      />
    );
  }

  const stats = user.stats || {
    totalScore: 0,
    coins: 50,
    xp: 0,
    level: 1,
    stars: 0,
    monstersDefeated: 0,
    stagesCompleted: [],
  };
  const xpInLevel = stats.xp % 200;
  const schoolLeaderboard = computeLeaderboard(students, attempts, { className: 'all', subject: 'all' });
  const myRank = schoolLeaderboard.findIndex((r) => r.id === user.id) + 1;

  // ===================== SUBJECT SELECTION PORTAL =====================
  if (view === 'subject-select') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-sky-950 text-white flex flex-col">
        <header className="bg-slate-950/80 backdrop-blur-xl border-b border-white/10">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center text-lg shadow-lg">
                🧊
              </div>
              <div>
                <div className="font-game font-bold text-lg leading-tight text-white flex items-center gap-2">
                  <span>RoboTin Học</span>
                  <span className="text-yellow-400">& Công Nghệ 3D</span>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-black">
                    <Wifi className="w-3 h-3" /> Realtime
                  </span>
                </div>
                <div className="text-xs text-sky-300 font-bold">
                  Xin chào {user.fullName} ({user.studentCode}) • Lớp {user.className} (Cấp {stats.level})
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {openRaidsCount > 0 && (
                <button
                  onClick={() => {
                    sound.click();
                    setSelectedSubject((s) => s || 'tin-hoc');
                    setView('raid');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 text-white font-black text-sm flex items-center gap-1.5 cursor-pointer animate-pulse shadow-lg"
                >
                  <Swords className="w-4 h-4" /> Đấu Trùm Lớp ({openRaidsCount})
                </button>
              )}
              <button
                onClick={() => {
                  sound.click();
                  setSelectedSubject((s) => s || 'tin-hoc');
                  setView('shop');
                }}
                className="px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 hover:bg-emerald-500/30 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" /> Cửa hàng & Pet
              </button>
              <button
                onClick={() => {
                  sound.click();
                  setView('avatar');
                }}
                className="px-3.5 py-2 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300 hover:bg-amber-400/30 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
              >
                <Palette className="w-4 h-4" /> Tủ đồ 3D
              </button>
              <button
                onClick={onLogout}
                className="px-3 py-2 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 hover:bg-rose-500/30 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-4 h-4" /> Đăng xuất
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 md:py-10 flex flex-col justify-center gap-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 bg-slate-900/80 border-2 border-sky-400/30 rounded-3xl p-5 text-center blox-card">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-xs font-black">
                ✨ Nhân vật 3D của em
              </div>
              <h2 className="text-xl font-black text-white mt-2">
                {user.avatar?.nickname || user.fullName}
              </h2>
              <AvatarPreview3D avatar={user.avatar} height={235} action="celebrate" />
              <div className="grid grid-cols-3 gap-2 mt-2 text-xs">
                <div className="p-2 rounded-xl bg-slate-800/80 border border-white/10">
                  <div className="text-slate-400 font-bold">Điểm</div>
                  <div className="text-sky-300 font-black text-base">{stats.totalScore}</div>
                </div>
                <div className="p-2 rounded-xl bg-slate-800/80 border border-white/10">
                  <div className="text-slate-400 font-bold">Sao</div>
                  <div className="text-amber-300 font-black text-base">{stats.stars} ⭐</div>
                </div>
                <div className="p-2 rounded-xl bg-slate-800/80 border border-white/10">
                  <div className="text-slate-400 font-bold">Xu</div>
                  <div className="text-yellow-300 font-black text-base">{stats.coins}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              {openRaidsCount > 0 && (
                <button
                  onClick={() => {
                    sound.click();
                    setSelectedSubject((s) => s || 'tin-hoc');
                    setView('raid');
                  }}
                  className="w-full text-left rounded-2xl p-4 bg-gradient-to-r from-rose-600 via-red-600 to-orange-500 border-2 border-yellow-300 shadow-xl flex flex-wrap items-center justify-between gap-3 cursor-pointer hover:brightness-105 transition"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl animate-bounce">⚔️</span>
                    <div>
                      <div className="text-xs font-black text-yellow-200 uppercase">
                        🔥 ĐANG MỞ PHÒNG ĐẤU TRÙM CẢ LỚP ({openRaidsCount} PHÒNG)
                      </div>
                      <div className="text-base md:text-lg font-black text-white">
                        Thầy/cô đang mở Sảnh Chờ 3D — Bấm vào gặp gỡ các bạn và diệt Trùm ngay!
                      </div>
                    </div>
                  </div>
                  <span className="px-4 py-2 rounded-xl bg-yellow-400 text-slate-950 font-black text-xs shrink-0">
                    VÀO SẢNH CHỜ 3D →
                  </span>
                </button>
              )}

              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-400/20 border border-emerald-400/40 text-emerald-300 text-xs font-extrabold">
                  📚 Bộ SGK Kết nối tri thức với cuộc sống • Trường Tiểu học Sơn Hạ
                </div>
                <h1 className="text-3xl md:text-4xl font-black text-white mt-2.5 leading-tight">
                  Chọn Môn Học Để Bắt Đầu Vượt Ải 3D! 🚀
                </h1>
                <p className="text-sky-200 text-sm md:text-base font-semibold mt-1.5">
                  Em muốn chinh phục thế giới <strong>Tin học</strong> hay thế giới <strong>Công nghệ</strong> hôm nay? Mọi điểm số và sao thưởng đều lưu trực tiếp Realtime lên Firebase!
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {subjects.map((subj) => {
                  const isIT = subj.id === 'tin-hoc';
                  const subjStages = stages.filter((s) => s.subject === subj.id);
                  const subjLessonsCount = subjStages.filter((s) => s.mode !== 'advanced').length;
                  const subjAdvCount = subjStages.filter((s) => s.mode === 'advanced').length;
                  const subjQCount = questions.filter((q) => (q.subject || 'tin-hoc') === subj.id).length;
                  const completedCount = subjStages.filter((s) =>
                    stats.stagesCompleted?.includes(s.id)
                  ).length;

                  return (
                    <button
                      key={subj.id}
                      onClick={() => handleChooseSubject(subj.id)}
                      className={`group text-left rounded-3xl p-6 border-2 transition-all duration-200 hover:-translate-y-1 cursor-pointer blox-card flex flex-col justify-between bg-gradient-to-br ${
                        isIT
                          ? 'from-sky-600/40 via-blue-900/75 to-indigo-950 border-sky-400/60 hover:border-sky-300'
                          : 'from-emerald-600/40 via-teal-900/75 to-slate-950 border-emerald-400/60 hover:border-emerald-300'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div
                            className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-lg ${
                              isIT
                                ? 'bg-sky-400/25 border border-sky-300/40'
                                : 'bg-emerald-400/25 border border-emerald-300/40'
                            }`}
                          >
                            {isIT ? (
                              <Cpu className="w-8 h-8 text-sky-300" />
                            ) : (
                              <Wrench className="w-8 h-8 text-emerald-300" />
                            )}
                          </div>
                          <span className="px-3 py-1 rounded-full bg-black/35 text-xs font-extrabold text-yellow-300">
                            {subjQCount} câu hỏi live
                          </span>
                        </div>

                        <div>
                          <div className="text-xs font-extrabold uppercase tracking-wider text-white/70">
                            SGK Kết nối tri thức
                          </div>
                          <h3 className="text-2xl font-black text-white mt-0.5">
                            Môn {subj.name}
                          </h3>
                        </div>

                        <p className="text-sm text-slate-200 leading-relaxed">{subj.description}</p>

                        <div className="flex flex-wrap gap-2 text-xs font-bold pt-1">
                          <span className="px-2.5 py-1 rounded-lg bg-white/10 text-white">
                            📖 {subjLessonsCount} bài học
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-amber-400/20 text-amber-300">
                            🔥 {subjAdvCount} ải nâng cao
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-400/20 text-emerald-300">
                            ✅ Đã xong {completedCount}/{subjStages.length}
                          </span>
                        </div>
                      </div>

                      <div
                        className={`mt-5 w-full py-3.5 px-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition ${
                          isIT
                            ? 'bg-gradient-to-r from-sky-400 to-blue-400 text-slate-950 group-hover:from-sky-300 group-hover:to-blue-300'
                            : 'bg-gradient-to-r from-emerald-400 to-teal-300 text-slate-950 group-hover:from-emerald-300 group-hover:to-teal-200'
                        }`}
                      >
                        CHỌN MÔN {subj.name.toUpperCase()}
                        <ChevronRight className="w-5 h-5" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const isIT = selectedSubject === 'tin-hoc';

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-950 via-indigo-950 to-slate-950 text-white">
      <header className="sticky top-0 z-20 bg-slate-950/90 backdrop-blur-xl border-b border-white/10">
        {/* Top Compact Brand + Quick Status Bar */}
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-base shadow-lg shrink-0 bg-gradient-to-br ${
                isIT ? 'from-sky-400 to-indigo-600' : 'from-emerald-400 to-teal-600'
              }`}
            >
              {isIT ? '💻' : '🔧'}
            </div>
            <div className="min-w-0">
              <div className="font-game font-bold text-base md:text-lg leading-tight text-white flex items-center gap-2">
                <span className="truncate">RoboTin Học</span>
                <button
                  onClick={() => {
                    sound.click();
                    setView('subject-select');
                  }}
                  title="Bấm để đổi giữa môn Tin học và Công nghệ"
                  className={`px-2 py-0.5 rounded-lg text-[11px] font-black flex items-center gap-1 cursor-pointer transition hover:brightness-110 shrink-0 ${
                    isIT
                      ? 'bg-sky-500/25 text-sky-300 border border-sky-400/40'
                      : 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/40'
                  }`}
                >
                  <span>{activeSubjectObj?.name}</span>
                  <ArrowLeftRight className="w-3 h-3" />
                </button>
              </div>
              <div className="text-[11px] text-slate-400 font-bold truncate">
                {user.fullName} • Lớp {user.className}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-xs font-black">
              <span className="text-yellow-300 flex items-center gap-1">
                <Coins className="w-3.5 h-3.5" /> {stats.coins}
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-orange-300">🔥 {user.engagement?.streakCount || 0}</span>
            </div>

            <button
              onClick={() => setBgmOn(sound.toggleBgm())}
              className={`p-2 rounded-xl border text-xs font-bold flex items-center gap-1 cursor-pointer transition ${
                bgmOn
                  ? 'bg-emerald-500/25 border-emerald-400 text-emerald-300'
                  : 'bg-slate-800 border-white/10 text-slate-400 hover:text-white'
              }`}
              title={bgmOn ? 'Tắt nhạc nền vui nhộn' : 'Bật nhạc nền vui nhộn'}
            >
              <Music className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                sound.click();
                setView('avatar');
              }}
              className="px-3 py-1.5 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300 hover:bg-amber-400/30 font-bold text-xs md:text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Palette className="w-4 h-4" />
              <span className="hidden sm:inline">Tủ đồ 3D</span>
            </button>

            <button
              onClick={onLogout}
              className="p-2 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 hover:bg-rose-500/30 cursor-pointer"
              title="Đăng xuất"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Clean Single-Row Primary Navigation Bar (horizontally scrollable on mobile, zero awkward wrapping!) */}
        <div className="border-t border-white/5 bg-slate-900/60">
          <div className="max-w-7xl mx-auto px-3 py-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'lobby', label: 'Bản đồ Ải', icon: Swords },
              { id: 'assignments', label: 'Bài tập & Ôn lỗi', icon: ClipboardList, badge: pendingAssignmentsCount },
              { id: 'practice', label: 'Thực hành', icon: Gamepad2 },
              { id: 'shop', label: 'Cửa hàng & Pet', icon: ShoppingBag },
              { id: 'quests', label: 'Nhiệm vụ & Cúp 3D', icon: Gift, badge: claimableQuests },
              { id: 'raid', label: 'Đấu Trùm Lớp', icon: Flame, badge: openRaidsCount, pulse: openRaidsCount > 0 },
              { id: 'teams', label: 'Đấu Tổ', icon: Flag, badge: openTeamBattlesCount, pulse: openTeamBattlesCount > 0 },
              { id: 'leaderboard', label: 'Xếp Hạng', icon: Trophy },
              { id: 'history', label: 'Lịch sử', icon: Clock },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    sound.click();
                    setView(tab.id);
                  }}
                  className={`relative px-3.5 py-2 rounded-xl font-bold text-xs md:text-sm flex items-center gap-1.5 transition cursor-pointer shrink-0 whitespace-nowrap ${
                    view === tab.id
                      ? 'bg-sky-500 text-slate-950 shadow-md'
                      : tab.pulse
                      ? 'bg-gradient-to-r from-rose-600 to-orange-500 text-white animate-pulse'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" /> {tab.label}
                  {tab.badge > 0 && (
                    <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-yellow-400 text-slate-950 text-[10px] font-black leading-none">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-6">
        {view === 'lobby' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Live 3D Avatar Profile Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-20 bg-slate-900/85 border-2 border-sky-400/30 rounded-3xl p-5 flex flex-col justify-between blox-card">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="px-3 py-1 rounded-full bg-indigo-500/30 border border-indigo-400/40 text-indigo-200 text-xs font-extrabold">
                    Cấp độ {stats.level}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-orange-500/25 border border-orange-400/50 text-orange-300 text-xs font-extrabold">
                    🔥 {user.engagement?.streakCount || 0} ngày
                  </span>
                  {myRank > 0 && (
                    <span className="px-2.5 py-1 rounded-full bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-xs font-extrabold">
                      Hạng #{myRank}
                    </span>
                  )}
                </div>

                <h2 className="text-2xl font-black text-center text-yellow-300 mt-3">
                  {user.avatar?.nickname || user.fullName}
                </h2>
                {equippedPet && (
                  <div className="text-center mt-1">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-black">
                      {equippedPet.emoji} {equippedPet.name} • {equippedPet.perk}
                    </span>
                  </div>
                )}

                <AvatarPreview3D avatar={user.avatar} height={245} action="idle" />

                <div className="mt-2">
                  <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                    <span>Kinh nghiệm (XP)</span>
                    <span>{xpInLevel} / 200 XP</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-800 overflow-hidden border border-white/10">
                    <div
                      className="h-full bg-gradient-to-r from-sky-400 to-emerald-400"
                      style={{ width: `${Math.min(100, (xpInLevel / 200) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 mt-4">
                <div className="p-3 rounded-2xl bg-slate-800/80 border border-white/10">
                  <div className="text-xs text-slate-400 font-bold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-sky-400" /> Tổng điểm
                  </div>
                  <div className="text-xl font-black text-white mt-0.5">{stats.totalScore}</div>
                </div>
                <div className="p-3 rounded-2xl bg-slate-800/80 border border-white/10">
                  <div className="text-xs text-slate-400 font-bold flex items-center gap-1">
                    <Coins className="w-3.5 h-3.5 text-yellow-400" /> Xu Roblox
                  </div>
                  <div className="text-xl font-black text-yellow-300 mt-0.5">{stats.coins}</div>
                </div>
                <div className="p-3 rounded-2xl bg-slate-800/80 border border-white/10">
                  <div className="text-xs text-slate-400 font-bold flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400" /> Tổng Sao
                  </div>
                  <div className="text-xl font-black text-amber-300 mt-0.5">{stats.stars} ⭐</div>
                </div>
                <div className="p-3 rounded-2xl bg-slate-800/80 border border-white/10">
                  <div className="text-xs text-slate-400 font-bold flex items-center gap-1">
                    <Swords className="w-3.5 h-3.5 text-rose-400" /> Quái đã diệt
                  </div>
                  <div className="text-xl font-black text-rose-300 mt-0.5">{stats.monstersDefeated}</div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10 flex gap-2">
                {subjects.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => handleChooseSubject(s.id)}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                      selectedSubject === s.id
                        ? s.id === 'tin-hoc'
                          ? 'bg-sky-500 text-slate-950 border-sky-300'
                          : 'bg-emerald-500 text-slate-950 border-emerald-300'
                        : 'bg-slate-800 text-slate-300 border-white/10 hover:bg-slate-700'
                    }`}
                  >
                    {s.icon} {s.name}
                  </button>
                ))}
              </div>
              {lastSyncAt && (
                <div className="mt-3 text-[11px] text-center text-emerald-400/90 font-bold">
                  🟢 Đồng bộ Firebase lúc {lastSyncAt.toLocaleTimeString('vi-VN')}
                </div>
              )}
            </div>

            {/* Right: Lesson Map */}
            <div className="lg:col-span-8 space-y-5">
              <div
                className={`rounded-3xl p-5 border border-white/20 bg-gradient-to-r ${
                  isIT
                    ? 'from-sky-600/85 via-blue-700/85 to-indigo-700/85'
                    : 'from-emerald-600/85 via-teal-700/85 to-cyan-700/85'
                }`}
              >
                <div className="text-xs font-extrabold uppercase tracking-wider text-yellow-200">
                  📚 SGK Kết nối tri thức với cuộc sống • Dữ liệu Realtime
                </div>
                <h1 className="text-2xl md:text-3xl font-black text-white mt-0.5">
                  {activeSubjectObj?.icon} Bản Đồ Vượt Ải Môn {activeSubjectObj?.name}
                </h1>
                <p className="text-white/90 text-sm font-semibold mt-1">
                  Chọn Khối lớp và Bài học SGK để diệt quái ôn bài, hoặc thách đấu Ải Nâng Cao để nhận x2 phần thưởng!
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {[3, 4, 5].map((g) => (
                      <button
                        key={g}
                        onClick={() => {
                          sound.click();
                          setSelectedGrade(g);
                        }}
                        className={`px-4 py-2 rounded-xl font-black text-sm transition cursor-pointer ${
                          selectedGrade === g
                            ? 'bg-yellow-400 text-slate-950 shadow-lg scale-105'
                            : 'bg-slate-950/45 text-white hover:bg-slate-950/65'
                        }`}
                      >
                        Lớp {g}
                        {user.grade === g && ' ★'}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 bg-slate-950/40 p-1 rounded-xl">
                    {[
                      { id: 'all', label: 'Tất cả' },
                      { id: 'lesson', label: '📖 Từng bài SGK' },
                      { id: 'advanced', label: '🔥 Nâng cao' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setStageModeFilter(f.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                          stageModeFilter === f.id
                            ? 'bg-white text-slate-950'
                            : 'text-white/80 hover:text-white'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {advancedStage && stageModeFilter !== 'lesson' && (
                <div className="rounded-3xl border-2 border-amber-400/70 bg-gradient-to-r from-purple-900/90 via-fuchsia-900/80 to-amber-900/70 p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 blox-card">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5" /> THỬ THÁCH NÂNG CAO • LỚP {selectedGrade}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-black/35 text-yellow-300 text-xs font-bold">
                        👾 {advancedStage.monsters.length} Quái tinh anh • x2 Thưởng
                      </span>
                      {stats.stagesCompleted?.includes(advancedStage.id) && (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-400/20 border border-emerald-400/50 text-emerald-300 text-xs font-extrabold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Đã chinh phục
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl md:text-2xl font-black text-yellow-200">
                      {advancedStage.name}
                    </h3>
                    <p className="text-sm text-purple-100">{advancedStage.description}</p>
                  </div>
                  <button
                    onClick={() => handleStartStage(advancedStage)}
                    className="blox-btn w-full md:w-auto px-6 py-4 rounded-2xl bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 cursor-pointer shrink-0"
                  >
                    <Flame className="w-5 h-5" /> ĐẤU TRƯỜNG NÂNG CAO
                  </button>
                </div>
              )}

              {stageModeFilter !== 'advanced' && (
                <div className="space-y-5">
                  {lessonStagesByTopic.map((group) => (
                    <div key={group.topic} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h2 className="text-base md:text-lg font-black text-sky-200 flex items-center gap-2">
                          <BookOpen className="w-5 h-5 text-yellow-400" />
                          {group.topic}
                        </h2>
                        <span className="text-xs font-bold text-slate-400">
                          {group.items.length} bài học
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {group.items.map((st) => {
                          const completed = stats.stagesCompleted?.includes(st.id);
                          const best = bestAttemptByStage[st.id];
                          const lessonQCount = questions.filter((q) => q.lessonId === st.lessonId).length;

                          return (
                            <div
                              key={st.id}
                              className={`rounded-2xl border-2 p-4 flex flex-col justify-between gap-3 transition hover:scale-[1.01] ${
                                completed
                                  ? 'bg-emerald-950/45 border-emerald-400/50'
                                  : isIT
                                  ? 'bg-slate-900/80 border-sky-400/30 hover:border-sky-400/70'
                                  : 'bg-slate-900/80 border-emerald-400/30 hover:border-emerald-400/70'
                              }`}
                            >
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className={`px-2.5 py-0.5 rounded-lg text-[11px] font-black ${
                                      isIT
                                        ? 'bg-sky-500/25 text-sky-300'
                                        : 'bg-emerald-500/25 text-emerald-300'
                                    }`}
                                  >
                                    Lớp {st.grade} • {lessonQCount} câu SGK
                                  </span>
                                  {completed ? (
                                    <span className="text-xs font-extrabold text-emerald-300 flex items-center gap-1">
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                      {'⭐'.repeat(best?.stars || 1)}
                                    </span>
                                  ) : (
                                    <span className="text-[11px] font-bold text-slate-400">
                                      👾 {st.monsters.length} Quái
                                    </span>
                                  )}
                                </div>
                                <h3 className="font-black text-base text-white leading-snug">
                                  {st.name}
                                </h3>
                              </div>

                              <div className="flex items-center justify-between gap-2 pt-1">
                                <div className="text-xs font-bold text-slate-400">
                                  {best ? `Cao nhất: ${best.score}đ` : 'Chưa thử sức'}
                                </div>
                                <button
                                  onClick={() => handleStartStage(st)}
                                  className="blox-btn px-4 py-2 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer"
                                >
                                  <Play className="w-3.5 h-3.5 fill-slate-950" />
                                  {completed ? 'CHƠI LẠI' : 'VÀO ẢI 3D'}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TIMED ASSIGNMENTS & MISTAKE NOTEBOOK (GÓI 5) */}
        {view === 'assignments' && (
          <StudentAssignmentsAndReview
            user={user}
            assignments={assignments}
            submissions={submissions}
            attempts={attempts}
            questions={questions}
          />
        )}

        {/* PRACTICE MINIGAMES: TYPING RACE & DRAG-DROP (GÓI 6) */}
        {view === 'practice' && <PracticeMinigames user={user} />}

        {/* SHOP & PETS 3D */}
        {view === 'shop' && <ShopPanel user={user} />}

        {/* DAILY QUESTS, STREAK, 3D TROPHY ROOM & BADGES */}
        {view === 'quests' && <QuestsAndBadgesPanel user={user} />}

        {/* LIVE CLASSROOM BOSS RAID + 3D LOBBY + 1V1 DUELS */}
        {view === 'raid' && (
          <BossRaidStudent user={user} raids={raids} duels={duels} questions={questions} />
        )}

        {/* 4-TEAM RACE BATTLE (GÓI 7) */}
        {view === 'teams' && (
          <TeamBattleStudent user={user} teamBattles={teamBattles} questions={questions} />
        )}

        {/* LEADERBOARD */}
        {view === 'leaderboard' && (
          <div className="bg-slate-900/90 border-2 border-yellow-400/30 rounded-3xl p-6 blox-card space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-black text-yellow-300 flex items-center gap-2">
                <Trophy className="w-7 h-7" />{' '}
                {lbMode === 'classes'
                  ? 'Thi Đua Giữa Các Lớp Realtime (Trường TH Sơn Hạ)'
                  : `Bảng Vàng Realtime (${lbScope === 'class' ? `Lớp ${user.className}` : 'Toàn trường'})`}
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl">
                  <button
                    onClick={() => setLbMode('individual')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                      lbMode === 'individual' ? 'bg-emerald-400 text-slate-950' : 'text-slate-300'
                    }`}
                  >
                    👤 Cá nhân
                  </button>
                  <button
                    onClick={() => setLbMode('classes')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer flex items-center gap-1 ${
                      lbMode === 'classes' ? 'bg-emerald-400 text-slate-950' : 'text-slate-300'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" /> 🏫 Thi đua Lớp
                  </button>
                </div>

                {lbMode === 'individual' && (
                  <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl">
                    <button
                      onClick={() => setLbScope('class')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                        lbScope === 'class' ? 'bg-sky-500 text-slate-950' : 'text-slate-300'
                      }`}
                    >
                      Lớp {user.className}
                    </button>
                    <button
                      onClick={() => setLbScope('all')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                        lbScope === 'all' ? 'bg-sky-500 text-slate-950' : 'text-slate-300'
                      }`}
                    >
                      Toàn trường (Top 50)
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl">
                  {[
                    { id: 'all', label: 'Tổng hợp' },
                    { id: 'tin-hoc', label: '💻 Tin học' },
                    { id: 'cong-nghe', label: '🔧 Công nghệ' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setLbSubjectFilter(opt.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                        lbSubjectFilter === opt.id
                          ? 'bg-yellow-400 text-slate-950'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {lbMode === 'classes' ? (
              <div className="space-y-4">
                {classLeaderboard.length >= 3 && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    {[classLeaderboard[1], classLeaderboard[0], classLeaderboard[2]].map((cls, i) => {
                      const rank = i === 1 ? 1 : i === 0 ? 2 : 3;
                      const isMyClass = cls.className === user.classCode;
                      return (
                        <div
                          key={cls.className}
                          className={`rounded-3xl p-5 border-2 text-center space-y-1.5 ${
                            rank === 1
                              ? 'bg-gradient-to-b from-amber-500/25 to-slate-900 border-yellow-400 md:-mt-3'
                              : 'bg-slate-800/80 border-white/15'
                          } ${isMyClass ? 'ring-2 ring-sky-400' : ''}`}
                        >
                          <div className="text-3xl">{rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉'}</div>
                          <div className="text-2xl font-black text-white">
                            Lớp {cls.className}{' '}
                            {isMyClass && <span className="text-xs text-sky-300">(Lớp em)</span>}
                          </div>
                          <div className="text-xl font-black text-yellow-300">{cls.totalScore} điểm</div>
                          <div className="text-xs text-slate-300 font-bold">
                            {cls.totalStars} ⭐ • {cls.participatingCount}/{cls.studentCount} HS tham gia
                          </div>
                          {cls.mvp && (
                            <div className="text-[11px] text-emerald-300 font-bold">
                              👑 MVP: {cls.mvp.fullName} ({cls.mvp.totalScore}đ)
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="space-y-2.5">
                  {classLeaderboard.map((cls, idx) => {
                    const isMyClass = cls.className === user.classCode;
                    return (
                      <div
                        key={cls.className}
                        className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-4 ${
                          isMyClass
                            ? 'bg-sky-500/20 border-sky-400 ring-2 ring-sky-400/40'
                            : 'bg-slate-800/70 border-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-base ${
                              idx === 0
                                ? 'bg-yellow-400 text-slate-950'
                                : idx === 1
                                ? 'bg-slate-300 text-slate-950'
                                : idx === 2
                                ? 'bg-amber-600 text-white'
                                : 'bg-slate-700 text-slate-300'
                            }`}
                          >
                            #{idx + 1}
                          </div>
                          <div>
                            <div className="font-black text-lg text-white flex items-center gap-2">
                              🏫 Lớp {cls.className}
                              {isMyClass && (
                                <span className="px-2 py-0.5 rounded-md bg-sky-400 text-slate-950 text-[10px] font-black">
                                  LỚP CỦA EM
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-slate-400 font-bold">
                              Sĩ số: {cls.studentCount} HS • Tham chiến: {cls.participatingCount} HS
                              {cls.mvp ? ` • 👑 Dẫn đầu: ${cls.mvp.fullName}` : ''}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-5 text-right">
                          <div className="hidden sm:block">
                            <div className="text-xs text-slate-400">TB Chính xác</div>
                            <div className="font-extrabold text-emerald-400">{cls.avgAccuracy}%</div>
                          </div>
                          <div className="hidden sm:block">
                            <div className="text-xs text-slate-400">Tổng Sao</div>
                            <div className="font-extrabold text-amber-300">{cls.totalStars} ⭐</div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-400">Tổng điểm lớp</div>
                            <div className="text-xl font-black text-yellow-300">{cls.totalScore}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
            <div className="space-y-2.5">
              {leaderboard.slice(0, 50).map((row, idx) => {
                const isMe = row.id === user.id;
                return (
                  <div
                    key={row.id}
                    className={`p-3.5 rounded-2xl border flex items-center justify-between gap-4 ${
                      isMe
                        ? 'bg-sky-500/20 border-sky-400 ring-2 ring-sky-400/40'
                        : idx === 0
                        ? 'bg-amber-500/15 border-amber-400/40'
                        : 'bg-slate-800/70 border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-base ${
                          idx === 0
                            ? 'bg-yellow-400 text-slate-950'
                            : idx === 1
                            ? 'bg-slate-300 text-slate-950'
                            : idx === 2
                            ? 'bg-amber-600 text-white'
                            : 'bg-slate-700 text-slate-300'
                        }`}
                      >
                        {idx < 3 ? <Medal className="w-5 h-5" /> : idx + 1}
                      </div>
                      <AvatarBadge avatar={row.avatar} size={46} />
                      <div>
                        <div className="font-extrabold text-white flex items-center gap-2">
                          {row.fullName}
                          {isMe && (
                            <span className="px-2 py-0.5 rounded-md bg-sky-400 text-slate-950 text-[10px] font-black">
                              BẠN
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-400 font-bold">
                          {row.avatar?.nickname} • Lớp {row.className} • Cấp {row.level}
                          {row.streakCount > 0 ? ` • 🔥${row.streakCount}` : ''}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-5 text-right">
                      <div className="hidden sm:block">
                        <div className="text-xs text-slate-400">Chính xác</div>
                        <div className="font-extrabold text-emerald-400">{row.accuracy}%</div>
                      </div>
                      <div className="hidden sm:block">
                        <div className="text-xs text-slate-400">Sao</div>
                        <div className="font-extrabold text-amber-300">{row.stars} ⭐</div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-400">Điểm</div>
                        <div className="text-lg font-black text-yellow-300">{row.totalScore}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            )}
          </div>
        )}

        {/* HISTORY */}
        {view === 'history' && (
          <div className="bg-slate-900/90 border border-white/15 rounded-3xl p-6 space-y-4 blox-card">
            <h2 className="text-2xl font-black text-sky-300">Lịch Sử Vượt Ải Realtime Của Em</h2>
            {myAttempts.length === 0 ? (
              <div className="py-12 text-center text-slate-400 font-bold">
                Em chưa tham gia lượt vượt ải nào. Hãy chọn một bài học hoặc ải nâng cao để bắt đầu nhé!
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase text-slate-400 border-b border-white/10">
                    <tr>
                      <th className="py-3 px-3">Môn</th>
                      <th className="py-3 px-3">Bài học / Ải 3D</th>
                      <th className="py-3 px-3">Đúng</th>
                      <th className="py-3 px-3">Quái diệt</th>
                      <th className="py-3 px-3">Điểm</th>
                      <th className="py-3 px-3">Sao</th>
                      <th className="py-3 px-3">Thời gian</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {myAttempts.map((a) => (
                      <tr key={a.id} className="hover:bg-white/5">
                        <td className="py-3 px-3">
                          <span
                            className={`px-2 py-0.5 rounded-md text-xs font-black ${
                              a.subject === 'cong-nghe'
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : 'bg-sky-500/20 text-sky-300'
                            }`}
                          >
                            {a.subject === 'cong-nghe' ? '🔧 Công nghệ' : '💻 Tin học'}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-extrabold text-white">
                          {a.stageName}{' '}
                          <span className="text-xs text-slate-400">(Lớp {a.grade})</span>
                        </td>
                        <td className="py-3 px-3 font-bold text-emerald-400">
                          {a.correctCount}/{a.totalQuestions}
                        </td>
                        <td className="py-3 px-3">{a.monstersDefeated} 👾</td>
                        <td className="py-3 px-3 font-black text-sky-300">{a.score}</td>
                        <td className="py-3 px-3">{'⭐'.repeat(a.stars || 0) || '-'}</td>
                        <td className="py-3 px-3 text-slate-400 text-xs">
                          {new Date(a.createdAt).toLocaleString('vi-VN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
