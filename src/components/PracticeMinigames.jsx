import React, { useMemo, useState } from 'react';
import { Keyboard, Puzzle, Trophy, RotateCcw, CheckCircle2, Sparkles } from 'lucide-react';
import { awardMinigameRewardRealtime } from '../firebase/realtimeService';
import { sound } from '../utils/sound';

const TYPING_LEVELS = {
  homeRow: {
    name: 'Lớp 3 — Hàng phím cơ sở (ASDF JKL;)',
    words: ['asdf', 'jkl;', 'fjdk', 'slaf', 'kdfa', 'ljsa', 'ffjj', 'ddkk'],
    rewardCoins: 35,
  },
  itWords: {
    name: 'Lớp 3–4 — Từ khóa Tin học',
    words: ['ban phim', 'chuot', 'man hinh', 'thu muc', 'tep tin', 'scratch', 'word', 'internet'],
    rewardCoins: 50,
  },
  sentences: {
    name: 'Lớp 4–5 — Gõ câu ngắn Công nghệ & Tin học',
    words: ['em yeu tin hoc', 'bao ve mat khau', 'lap trinh scratch', 'nang luong mat troi', 'an toan dien'],
    rewardCoins: 70,
  },
};

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M', ' '],
];

const DRAG_PUZZLES = [
  {
    id: 'io-devices',
    title: '💻 Phân loại Thiết bị Vào / Thiết bị Ra (Tin học 3–4)',
    desc: 'Kéo thả (hoặc bấm chọn rồi bấm vào hộp) từng linh kiện vào đúng nhóm thiết bị!',
    buckets: [
      { id: 'in', label: '📥 Thiết bị VÀO (Nhập dữ liệu)' },
      { id: 'out', label: '📤 Thiết bị RA (Xuất thông tin)' },
    ],
    items: [
      { id: 'i1', label: '⌨️ Bàn phím', answer: 'in' },
      { id: 'i2', label: '🖱️ Chuột máy tính', answer: 'in' },
      { id: 'i3', label: '🎤 Micro', answer: 'in' },
      { id: 'i4', label: '🖥️ Màn hình', answer: 'out' },
      { id: 'i5', label: '🔊 Loa máy tính', answer: 'out' },
      { id: 'i6', label: '🖨️ Máy in', answer: 'out' },
    ],
    rewardCoins: 55,
  },
  {
    id: 'scratch-order',
    title: '🐱 Sắp xếp khối lệnh Scratch di chuyển & chào (Tin học 4–5)',
    desc: 'Đặt từng khối lệnh vào đúng Bước 1 → Bước 2 → Bước 3 để chú Mèo Scratch chạy và nói Xin chào!',
    buckets: [
      { id: 's1', label: '1️⃣ Bước 1: Bắt đầu' },
      { id: 's2', label: '2️⃣ Bước 2: Di chuyển' },
      { id: 's3', label: '3️⃣ Bước 3: Hiển thị lời nói' },
    ],
    items: [
      { id: 'k1', label: '🚩 Khi bấm vào lá cờ xanh', answer: 's1' },
      { id: 'k2', label: '🚶 Di chuyển 50 bước', answer: 's2' },
      { id: 'k3', label: '💬 Nói "Xin chào!" trong 2 giây', answer: 's3' },
    ],
    rewardCoins: 60,
  },
  {
    id: 'tech-safety',
    title: '🔧 Phân loại An toàn Điện & Công nghệ (Công nghệ 3–5)',
    desc: 'Phân loại hành động NÊN LÀM (An toàn) và KHÔNG NÊN LÀM (Nguy hiểm)!',
    buckets: [
      { id: 'safe', label: '✅ NÊN LÀM (An toàn)' },
      { id: 'danger', label: '⛔ KHÔNG NÊN LÀM (Nguy hiểm)' },
    ],
    items: [
      { id: 't1', label: '🔌 Rút phích cắm khi tay khô', answer: 'safe' },
      { id: 't2', label: '💡 Tắt đèn, quạt khi ra khỏi phòng', answer: 'safe' },
      { id: 't3', label: '💧 Chạm vào ổ điện khi tay ướt', answer: 'danger' },
      { id: 't4', label: '✂️ Đưa vật kim loại vào lỗ ổ cắm', answer: 'danger' },
    ],
    rewardCoins: 55,
  },
];

export default function PracticeMinigames({ user }) {
  const [gameTab, setGameTab] = useState('typing'); // 'typing' | 'drag'

  // Typing Race state
  const [typingLevelKey, setTypingLevelKey] = useState('homeRow');
  const [wordIdx, setWordIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [startMs, setStartMs] = useState(null);
  const [mistakes, setMistakes] = useState(0);
  const [typingDone, setTypingDone] = useState(null);

  // Drag & Drop / Tap-to-Match state
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [placements, setPlacements] = useState({}); // { itemId: bucketId }
  const [puzzleResult, setPuzzleResult] = useState(null);

  const levelCfg = TYPING_LEVELS[typingLevelKey];
  const targetWord = levelCfg.words[wordIdx] || '';
  const nextExpectedChar = (targetWord[typed.length] || '').toUpperCase();

  const resetTyping = (key = typingLevelKey) => {
    setTypingLevelKey(key);
    setWordIdx(0);
    setTyped('');
    setStartMs(null);
    setMistakes(0);
    setTypingDone(null);
  };

  const handleTypingChange = async (val) => {
    if (typingDone) return;
    if (!startMs) setStartMs(Date.now());
    const lowerVal = val.toLowerCase();

    if (targetWord.startsWith(lowerVal)) {
      sound.click();
      setTyped(lowerVal);
      if (lowerVal === targetWord) {
        sound.correct();
        if (wordIdx + 1 >= levelCfg.words.length) {
          const elapsedMin = Math.max(0.08, (Date.now() - (startMs || Date.now())) / 60000);
          const totalChars = levelCfg.words.join(' ').length;
          const wpm = Math.round(totalChars / 5 / elapsedMin);
          const acc = Math.max(50, Math.round(((totalChars - mistakes) / totalChars) * 100));
          sound.victory();
          setTypingDone({ wpm, acc, coins: levelCfg.rewardCoins });
          await awardMinigameRewardRealtime(user, {
            coins: levelCfg.rewardCoins,
            xp: 45,
            score: Math.round(wpm * 3 + acc),
          }).catch(() => {});
        } else {
          setWordIdx((i) => i + 1);
          setTyped('');
        }
      }
    } else {
      sound.wrong();
      setMistakes((m) => m + 1);
    }
  };

  // Drag & Drop Puzzle Logic
  const activePuzzle = DRAG_PUZZLES[puzzleIdx];
  const unplacedItems = useMemo(
    () => activePuzzle.items.filter((it) => !placements[it.id]),
    [activePuzzle, placements]
  );

  const placeItemInBucket = (itemId, bucketId) => {
    if (!itemId) return;
    sound.click();
    setPlacements((prev) => ({ ...prev, [itemId]: bucketId }));
    setSelectedItemId(null);
    setPuzzleResult(null);
  };

  const handleCheckPuzzle = async () => {
    const total = activePuzzle.items.length;
    const correct = activePuzzle.items.filter((it) => placements[it.id] === it.answer).length;
    if (correct === total) {
      sound.victory();
      setPuzzleResult({ ok: true, correct, total, coins: activePuzzle.rewardCoins });
      await awardMinigameRewardRealtime(user, {
        coins: activePuzzle.rewardCoins,
        xp: 50,
        score: 150,
      }).catch(() => {});
    } else {
      sound.wrong();
      setPuzzleResult({ ok: false, correct, total, coins: 0 });
    }
  };

  return (
    <div className="space-y-5">
      {/* Minigame Switcher */}
      <div className="flex flex-wrap gap-2 bg-slate-900/85 p-2 rounded-2xl border border-white/10">
        <button
          onClick={() => setGameTab('typing')}
          className={`flex-1 min-w-[200px] py-2.5 px-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 cursor-pointer ${
            gameTab === 'typing'
              ? 'bg-gradient-to-r from-sky-400 to-cyan-400 text-slate-950 shadow'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Keyboard className="w-4 h-4" /> ⌨️ Đua Gõ 10 Ngón (Tin học 3–5)
        </button>
        <button
          onClick={() => setGameTab('drag')}
          className={`flex-1 min-w-[200px] py-2.5 px-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 cursor-pointer ${
            gameTab === 'drag'
              ? 'bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 shadow'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Puzzle className="w-4 h-4" /> 🧩 Kéo – Thả Thực Hành Tin & Công Nghệ
        </button>
      </div>

      {/* MINIGAME 1: 10-FINGER TYPING RACE */}
      {gameTab === 'typing' && (
        <div className="bg-slate-900/90 border-2 border-sky-400/35 rounded-3xl p-6 blox-card space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-sky-300">⌨️ Đua Gõ 10 Ngón Siêu Tốc</h2>
              <p className="text-xs text-slate-300 font-semibold">
                Gõ chính xác từng phím nổi màu vàng để nhân vật chạy về đích và nhận Xu Roblox!
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(TYPING_LEVELS).map(([k, cfg]) => (
                <button
                  key={k}
                  onClick={() => resetTyping(k)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                    typingLevelKey === k
                      ? 'bg-yellow-400 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {cfg.name}
                </button>
              ))}
            </div>
          </div>

          {/* Animated Roblox Runner Track */}
          <div className="p-4 rounded-2xl bg-slate-950/75 border border-white/10 space-y-2">
            <div className="flex justify-between text-xs font-extrabold text-slate-300">
              <span>🏃 Tiến độ đường đua: {wordIdx}/{levelCfg.words.length} từ</span>
              <span className="text-rose-300">Gõ nhầm: {mistakes}</span>
            </div>
            <div className="relative h-8 rounded-full bg-slate-800 overflow-hidden border border-sky-400/40">
              <div
                className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${Math.round(((typingDone ? levelCfg.words.length : wordIdx) / levelCfg.words.length) * 100)}%` }}
              />
              <span
                className="absolute top-1/2 -translate-y-1/2 text-lg transition-all duration-300"
                style={{
                  left: `calc(${Math.min(93, Math.round(((typingDone ? levelCfg.words.length : wordIdx) / levelCfg.words.length) * 100))}% + 4px)`,
                }}
              >
                🏃‍♂️
              </span>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-lg">🏁</span>
            </div>
          </div>

          {typingDone ? (
            <div className="rounded-2xl bg-gradient-to-r from-emerald-900/75 to-indigo-900/75 border-2 border-yellow-400 p-6 text-center space-y-3">
              <Trophy className="w-12 h-12 text-yellow-400 mx-auto" />
              <h3 className="text-2xl font-black text-yellow-300">VỀ ĐÍCH XUẤT SẮC!</h3>
              <div className="flex justify-center gap-6 text-sm font-black">
                <span className="text-sky-300">⚡ Tốc độ: {typingDone.wpm} từ/phút</span>
                <span className="text-emerald-300">🎯 Chính xác: {typingDone.acc}%</span>
                <span className="text-yellow-300">🪙 +{typingDone.coins} Xu</span>
              </div>
              <button
                onClick={() => resetTyping(typingLevelKey)}
                className="blox-btn px-6 py-2.5 rounded-xl bg-yellow-400 text-slate-950 font-black text-sm inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Đua lại màn này
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Target Word Highlight Display */}
              <div className="p-6 rounded-2xl bg-slate-950 border-2 border-sky-400/50 text-center">
                <div className="font-mono text-3xl md:text-4xl font-black tracking-widest">
                  <span className="text-emerald-400">{targetWord.slice(0, typed.length)}</span>
                  <span className="text-yellow-300 underline decoration-4 underline-offset-8">
                    {targetWord[typed.length] || ''}
                  </span>
                  <span className="text-slate-500">{targetWord.slice(typed.length + 1)}</span>
                </div>
                <input
                  autoFocus
                  value={typed}
                  onChange={(e) => handleTypingChange(e.target.value)}
                  placeholder="Gõ từ hiển thị ở trên..."
                  className="mt-4 w-full max-w-md px-4 py-3 rounded-xl bg-slate-800 border-2 border-sky-400 text-center font-mono font-black text-xl text-white focus:outline-none"
                />
              </div>

              {/* Visual Color-Coded Keyboard Helper */}
              <div className="space-y-1.5 select-none">
                {KEYBOARD_ROWS.map((row, ri) => (
                  <div key={ri} className="flex justify-center gap-1.5">
                    {row.map((k) => {
                      const isTarget = nextExpectedChar === k;
                      const isHomeRow = ['A', 'S', 'D', 'F', 'J', 'K', 'L', ';'].includes(k);
                      return (
                        <div
                          key={k}
                          className={`${k === ' ' ? 'w-44' : 'w-9 sm:w-11'} h-10 rounded-xl border-2 flex items-center justify-center font-mono font-black text-xs sm:text-sm transition ${
                            isTarget
                              ? 'bg-yellow-400 border-white text-slate-950 scale-110 shadow-lg'
                              : isHomeRow
                              ? 'bg-sky-900/70 border-sky-400/40 text-sky-200'
                              : 'bg-slate-800 border-slate-700 text-slate-300'
                          }`}
                        >
                          {k === ' ' ? 'SPACE' : k}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* MINIGAME 2: DRAG & DROP / TAP-TO-MATCH PRACTICE */}
      {gameTab === 'drag' && (
        <div className="bg-slate-900/90 border-2 border-emerald-400/35 rounded-3xl p-6 blox-card space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl md:text-2xl font-black text-emerald-300">{activePuzzle.title}</h2>
              <p className="text-xs text-slate-300 font-semibold mt-0.5">{activePuzzle.desc}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {DRAG_PUZZLES.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setPuzzleIdx(idx);
                    setPlacements({});
                    setSelectedItemId(null);
                    setPuzzleResult(null);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                    puzzleIdx === idx
                      ? 'bg-emerald-400 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  Bài {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Unplaced Draggable / Tappable Cards */}
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-white/10 space-y-2">
            <div className="text-xs font-extrabold text-sky-300">
              Thẻ cần sắp xếp (Kéo thả vào hộp bên dưới hoặc bấm chọn thẻ rồi bấm vào hộp):
            </div>
            <div className="flex flex-wrap gap-2 min-h-[44px]">
              {unplacedItems.length === 0 ? (
                <span className="text-xs text-emerald-300 font-bold">
                  ✅ Em đã đặt hết các thẻ! Hãy bấm "Kiểm tra kết quả" bên dưới!
                </span>
              ) : (
                unplacedItems.map((it) => (
                  <button
                    key={it.id}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', it.id)}
                    onClick={() => setSelectedItemId(selectedItemId === it.id ? null : it.id)}
                    className={`px-3.5 py-2 rounded-xl border-2 text-xs md:text-sm font-black cursor-grab active:cursor-grabbing transition ${
                      selectedItemId === it.id
                        ? 'bg-yellow-400 text-slate-950 border-white scale-105'
                        : 'bg-indigo-600/35 border-indigo-400/60 text-white hover:bg-indigo-600/55'
                    }`}
                  >
                    {it.label}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Target Buckets */}
          <div className={`grid grid-cols-1 md:grid-cols-${activePuzzle.buckets.length} gap-4`}>
            {activePuzzle.buckets.map((b) => {
              const placedHere = activePuzzle.items.filter((it) => placements[it.id] === b.id);
              return (
                <div
                  key={b.id}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const itemId = e.dataTransfer.getData('text/plain');
                    placeItemInBucket(itemId, b.id);
                  }}
                  onClick={() => {
                    if (selectedItemId) placeItemInBucket(selectedItemId, b.id);
                  }}
                  className={`min-h-[150px] rounded-2xl border-2 border-dashed p-4 space-y-2.5 transition ${
                    selectedItemId
                      ? 'border-yellow-400 bg-yellow-400/10 cursor-pointer'
                      : 'border-sky-400/40 bg-slate-800/60'
                  }`}
                >
                  <div className="font-black text-sm text-yellow-300">{b.label}</div>
                  <div className="flex flex-wrap gap-2">
                    {placedHere.map((it) => (
                      <button
                        key={it.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setPlacements((prev) => {
                            const next = { ...prev };
                            delete next[it.id];
                            return next;
                          });
                          setPuzzleResult(null);
                        }}
                        title="Bấm để lấy thẻ ra lại"
                        className="px-3 py-1.5 rounded-xl bg-emerald-500/25 border border-emerald-400/60 text-emerald-100 font-bold text-xs cursor-pointer hover:bg-rose-500/30"
                      >
                        {it.label} ✕
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Check & Result */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              onClick={() => {
                setPlacements({});
                setPuzzleResult(null);
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Làm lại
            </button>
            <button
              disabled={unplacedItems.length > 0}
              onClick={handleCheckPuzzle}
              className="blox-btn px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-green-400 text-slate-950 font-black text-sm cursor-pointer disabled:opacity-40"
            >
              <CheckCircle2 className="w-4 h-4 inline mr-1.5" />
              KIỂM TRA KẾT QUẢ (+{activePuzzle.rewardCoins} Xu)
            </button>
          </div>

          {puzzleResult && (
            <div
              className={`p-4 rounded-2xl border-2 text-sm font-black flex items-center gap-2 ${
                puzzleResult.ok
                  ? 'bg-emerald-950/75 border-emerald-400 text-emerald-200'
                  : 'bg-rose-950/75 border-rose-400 text-rose-200'
              }`}
            >
              <Sparkles className="w-5 h-5 shrink-0" />
              {puzzleResult.ok
                ? `🎉 Chính xác 100% (${puzzleResult.correct}/${puzzleResult.total})! Em nhận ngay +${puzzleResult.coins} Xu & +50 XP!`
                : `Em xếp đúng ${puzzleResult.correct}/${puzzleResult.total} thẻ. Hãy bấm vào thẻ chưa chắc chắn để xếp lại nhé!`}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
