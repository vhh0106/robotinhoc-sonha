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
} from 'lucide-react';
import BossPreview3D from './BossPreview3D';
import BossRaidLobby3D from './BossRaidLobby3D';
import {
  createRaidRoomRealtime,
  deleteRaidRoomRealtime,
  updateRaidStatusRealtime,
} from '../firebase/realtimeService';

const BOSS_PRESETS = [
  { name: 'Đại Ma Vương Virus Đỏ', color: '#dc2626' },
  { name: 'Rồng Sấm Sét Công Nghệ', color: '#7c3aed' },
  { name: 'Golem Khói Lửa Cyber', color: '#ea580c' },
  { name: 'Chúa Tể Lỗi Phần Mềm', color: '#0284c7' },
];

export default function BossRaidTeacher({ user, raids = [], questions = [], classList = [], onToast }) {
  const [selectedRaidId, setSelectedRaidId] = useState(null);
  const [creating, setCreating] = useState(false);

  const [form, setForm] = useState({
    title: 'Đấu Trùm Ôn Tập Cuối Tiết!',
    subject: 'all',
    grade: 0,
    classFilter: 'all',
    bossName: BOSS_PRESETS[0].name,
    bossColor: BOSS_PRESETS[0].color,
    bossMaxHp: 1500,
    rewardCoins: 100,
  });

  // Auto-select latest non-ended raid if none selected
  const activeRaid = useMemo(() => {
    if (selectedRaidId) {
      const found = raids.find((r) => r.id === selectedRaidId);
      if (found) return found;
    }
    return raids.find((r) => r.status !== 'ended') || raids[0] || null;
  }, [raids, selectedRaidId]);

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
    setCreating(true);
    try {
      const matchingQs = questions.filter((q) => {
        const matchS = form.subject === 'all' || (q.subject || 'tin-hoc') === form.subject;
        const matchG = Number(form.grade) === 0 || Number(q.grade) === Number(form.grade);
        return matchS && matchG;
      });
      const questionIds = matchingQs.slice(0, 60).map((q) => q.id);

      const created = await createRaidRoomRealtime({
        hostName: user?.fullName || 'Giáo viên',
        title: form.title,
        subject: form.subject,
        grade: Number(form.grade),
        classFilter: form.classFilter,
        bossName: form.bossName,
        bossColor: form.bossColor,
        bossMaxHp: Number(form.bossMaxHp) || 1500,
        questionIds,
        rewardCoins: Number(form.rewardCoins) || 100,
      });
      setSelectedRaidId(created.id);
      onToast?.(`🚀 Đã tạo phòng Đấu Trùm mã ${created.code} thành công!`);
    } catch (err) {
      alert('Lỗi tạo phòng Đấu Trùm: ' + err.message);
    } finally {
      setCreating(false);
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
            Tạo phòng Đấu Trùm và chiếu lên bảng — học sinh cả lớp vào bằng mã 4 số để cùng bắn hạ Trùm khổng lồ!
          </p>
        </div>
      </div>

      {/* Create New Boss Raid Form */}
      <form
        onSubmit={handleCreateRaid}
        className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-black text-slate-900 flex items-center gap-2">
            <Plus className="w-5 h-5 text-emerald-600" /> Tạo Phòng Đấu Trùm Mới
          </h2>
          <span className="text-xs font-bold text-slate-500">
            Đồng bộ Realtime tới tất cả máy học sinh
          </span>
        </div>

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
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Môn học</label>
            <select
              value={form.subject}
              onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            >
              <option value="all">Cả 2 môn (Tin + Công nghệ)</option>
              <option value="tin-hoc">💻 Chỉ Môn Tin học</option>
              <option value="cong-nghe">🔧 Chỉ Môn Công nghệ</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">Khối lớp câu hỏi</label>
            <select
              value={form.grade}
              onChange={(e) => setForm((p) => ({ ...p, grade: Number(e.target.value) }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            >
              <option value={0}>Tất cả Khối 3–5</option>
              <option value={3}>Khối Lớp 3</option>
              <option value={4}>Khối Lớp 4</option>
              <option value={5}>Khối Lớp 5</option>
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

          <div className="flex items-end">
            <button
              type="submit"
              disabled={creating}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 hover:from-rose-700 hover:to-orange-600 text-white font-black text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
            >
              <Flame className="w-4 h-4" />
              {creating ? 'Đang mở phòng...' : 'MỞ PHÒNG ĐẤU TRÙM'}
            </button>
          </div>
        </div>
      </form>

      {/* Live Projector Stage for Active Room */}
      {activeRaid && (
        <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-rose-950 text-white border-2 border-rose-500/60 p-6 shadow-2xl space-y-6">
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
                    : '⏳ PHÒNG CHỜ HỌC SINH VÀO'}
                </div>
                <h2 className="text-2xl font-black text-white">{activeRaid.title}</h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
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
            <BossRaidLobby3D raid={activeRaid} user={user} isSpectator={true} height={430} />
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
    </div>
  );
}
