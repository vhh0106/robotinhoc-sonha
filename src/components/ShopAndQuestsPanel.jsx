import React, { useState } from 'react';
import {
  Coins,
  Sparkles,
  CheckCircle2,
  Gift,
  Flame,
  Award,
  ShoppingBag,
  Shield,
  Zap,
  Egg,
  X,
} from 'lucide-react';
import AvatarPreview3D from './AvatarPreview3D';
import TrophyRoom3D from './TrophyRoom3D';
import {
  BACK_ITEM_CATALOG,
  BADGE_CATALOG,
  CONSUMABLE_CATALOG,
  DAILY_QUESTS,
  MYSTERY_EGG_PRICE,
  PET_CATALOG,
  getBackItemById,
  getPetById,
} from '../data/shopCatalog';
import {
  buyShopItemRealtime,
  claimDailyQuestRealtime,
  computePetLevelFromXp,
  equipCosmeticRealtime,
  feedPetRealtime,
  hatchMysteryEggRealtime,
} from '../firebase/realtimeService';
import { sound } from '../utils/sound';

const RARITY_STYLE = {
  'Phổ biến': 'bg-slate-700 text-slate-200 border-slate-500/50',
  Hiếm: 'bg-sky-500/25 text-sky-300 border-sky-400/50',
  'Sử thi': 'bg-purple-500/25 text-purple-300 border-purple-400/50',
  'Huyền thoại': 'bg-amber-400/25 text-amber-300 border-amber-400/60',
};

export function ShopPanel({ user }) {
  const [subTab, setSubTab] = useState('pets'); // pets | backItems | consumables
  const [busyId, setBusyId] = useState('');
  const [toast, setToast] = useState(null);
  const [eggResult, setEggResult] = useState(null);
  const [previewAction, setPreviewAction] = useState('idle');

  const coins = user?.stats?.coins || 0;
  const inv = user?.inventory || { pets: [], backItems: [], consumables: {} };
  const equippedPet = getPetById(user?.avatar?.pet);
  const equippedBack = getBackItemById(user?.avatar?.backItem);

  const showToast = (msg, type = 'ok') => {
    setToast({ msg, type });
    setTimeout(() => setToast((p) => (p?.msg === msg ? null : p)), 3000);
  };

  const handleBuy = async (type, item) => {
    setBusyId(item.id);
    try {
      await buyShopItemRealtime(user, { type, itemId: item.id, price: item.price });
      sound.victory();
      setPreviewAction('celebrate');
      setTimeout(() => setPreviewAction('idle'), 1400);
      showToast(`🎉 Đã sở hữu ${item.emoji} ${item.name}!`);
    } catch (err) {
      sound.wrong();
      showToast(err.message || 'Không đủ Xu!', 'err');
    } finally {
      setBusyId('');
    }
  };

  const handleEquip = async (field, value, label) => {
    setBusyId(`${field}:${value}`);
    try {
      await equipCosmeticRealtime(user, { field, value });
      sound.coin();
      setPreviewAction('celebrate');
      setTimeout(() => setPreviewAction('idle'), 1100);
      showToast(value === 'none' ? `Đã tháo ${label}` : `✨ Đã trang bị ${label}!`);
    } catch (err) {
      showToast(err.message || 'Lỗi trang bị', 'err');
    } finally {
      setBusyId('');
    }
  };

  const handleHatchEgg = async () => {
    setBusyId('mystery-egg');
    try {
      const res = await hatchMysteryEggRealtime(user);
      sound.victory();
      setEggResult(res);
      setPreviewAction('celebrate');
      setTimeout(() => setPreviewAction('idle'), 2000);
    } catch (err) {
      sound.wrong();
      showToast(err.message || 'Không đủ Xu ấp trứng!', 'err');
    } finally {
      setBusyId('');
    }
  };

  const handleFeedPet = async () => {
    setBusyId('feed-pet');
    try {
      const res = await feedPetRealtime(user, 30, 50);
      if (res.evolved) {
        sound.levelUp();
        showToast(`🌟 THÚ CƯNG ĐÃ TIẾN HÓA LÊN CẤP ${res.nextLevel}! Mở khóa hào quang 3D mới!`);
      } else {
        sound.coin();
        showToast(`🍖 Đã cho Pet ăn! +50 XP Pet (${res.petXp} XP)`);
      }
      setPreviewAction('celebrate');
      setTimeout(() => setPreviewAction('idle'), 1500);
    } catch (err) {
      sound.wrong();
      showToast(err.message || 'Chưa thể cho Pet ăn!', 'err');
    } finally {
      setBusyId('');
    }
  };

  const petXp = Number(inv.petXp) || 0;
  const petLevel = computePetLevelFromXp(petXp);
  const nextEvoXp = petLevel === 1 ? 100 : petLevel === 2 ? 250 : 250;

  return (
    <div className="space-y-5">
      {toast && (
        <div
          className={`fixed top-20 right-5 z-50 px-5 py-3 rounded-2xl font-extrabold text-sm shadow-2xl border-2 flex items-center gap-2 ${
            toast.type === 'err'
              ? 'bg-rose-950/95 border-rose-400 text-rose-200'
              : 'bg-emerald-950/95 border-emerald-400 text-emerald-200'
          }`}
        >
          {toast.msg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Live 3D Showcase */}
        <div className="lg:col-span-4 lg:sticky lg:top-20 bg-slate-900/90 border-2 border-amber-400/40 rounded-3xl p-5 blox-card space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-black flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5" /> CỬA HÀNG ROBLOX 3D
            </span>
            <span className="px-3 py-1 rounded-full bg-yellow-400 text-slate-950 text-sm font-black flex items-center gap-1 shadow">
              <Coins className="w-4 h-4" /> {coins} Xu
            </span>
          </div>

          <div className="text-center">
            <div className="text-lg font-black text-white">
              {user.avatar?.nickname || user.fullName}
            </div>
            <div className="text-xs text-slate-400 font-bold">
              Kéo xoay 360° để ngắm Pet & Cánh 3D!
            </div>
          </div>

          <AvatarPreview3D avatar={user.avatar} height={265} action={previewAction} />

          {/* Equipped summary */}
          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-2xl bg-slate-800/80 border border-white/10 flex items-center justify-between gap-2">
              <div>
                <div className="text-slate-400 font-bold">🐾 Thú cưng đang theo</div>
                <div className="text-white font-black text-sm mt-0.5">
                  {equippedPet ? `${equippedPet.emoji} ${equippedPet.name}` : 'Chưa chọn Pet'}
                </div>
                {equippedPet && (
                  <div className="text-emerald-300 font-bold mt-0.5">{equippedPet.perk}</div>
                )}
              </div>
              {equippedPet && (
                <button
                  disabled={Boolean(busyId)}
                  onClick={() => handleEquip('pet', 'none', 'Thú cưng')}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold cursor-pointer"
                >
                  Tháo
                </button>
              )}
            </div>

            {equippedPet && (
              <div className="p-3 rounded-2xl bg-indigo-950/70 border border-indigo-400/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-black text-yellow-300">
                    🌟 Tiến hóa Pet: Cấp {petLevel}/3 {petLevel === 3 ? '👑 Huyền Thoại' : petLevel === 2 ? '✨ Hào Quang' : '🐣 Bé Con'}
                  </span>
                  <span className="text-sky-200 font-bold">
                    {petLevel >= 3 ? 'MAX' : `${petXp}/${nextEvoXp} XP`}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-900 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-pink-500 transition-all"
                    style={{ width: `${Math.min(100, Math.round((petXp / nextEvoXp) * 100))}%` }}
                  />
                </div>
                {petLevel < 3 && (
                  <button
                    disabled={busyId === 'feed-pet' || coins < 30}
                    onClick={handleFeedPet}
                    className="blox-btn w-full py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-xs cursor-pointer disabled:opacity-45"
                  >
                    🍖 CHO PET ĂN TIẾN HÓA (+50 XP • 30 Xu)
                  </button>
                )}
              </div>
            )}

            <div className="p-3 rounded-2xl bg-slate-800/80 border border-white/10 flex items-center justify-between gap-2">
              <div>
                <div className="text-slate-400 font-bold">🪽 Trang bị lưng 3D</div>
                <div className="text-white font-black text-sm mt-0.5">
                  {equippedBack ? `${equippedBack.emoji} ${equippedBack.name}` : 'Chưa đeo Cánh / Áo choàng'}
                </div>
              </div>
              {equippedBack && (
                <button
                  disabled={Boolean(busyId)}
                  onClick={() => handleEquip('backItem', 'none', 'Trang bị lưng')}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold cursor-pointer"
                >
                  Tháo
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Shop Shelves */}
        <div className="lg:col-span-8 space-y-5">
          {/* Category Switcher */}
          <div className="flex flex-wrap gap-2 bg-slate-900/85 p-2 rounded-2xl border border-white/10">
            {[
              { id: 'pets', label: `🐾 Thú Cưng 3D (${inv.pets.length}/${PET_CATALOG.length})` },
              { id: 'backItems', label: `🪽 Cánh & Áo Choàng (${inv.backItems.length}/${BACK_ITEM_CATALOG.length})` },
              { id: 'consumables', label: '⚡ Vật Phẩm Chiến Đấu' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  sound.click();
                  setSubTab(t.id);
                }}
                className={`flex-1 min-w-[160px] py-2.5 px-4 rounded-xl font-black text-sm transition cursor-pointer ${
                  subTab === t.id
                    ? 'bg-gradient-to-r from-yellow-400 to-amber-400 text-slate-950 shadow-lg'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* PETS & MYSTERY EGG */}
          {subTab === 'pets' && (
            <div className="space-y-4">
              {/* Mystery Egg Banner */}
              <div className="rounded-3xl border-2 border-fuchsia-400/60 bg-gradient-to-r from-purple-900/90 via-fuchsia-900/80 to-indigo-900/90 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 blox-card">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-300 via-pink-400 to-purple-500 flex items-center justify-center text-4xl shadow-xl animate-bounce shrink-0">
                    🥚
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-yellow-400 text-slate-950 text-[11px] font-black">
                      <Egg className="w-3 h-3" /> PET SIMULATOR • MAY MẮN
                    </div>
                    <h3 className="text-xl font-black text-white mt-1">
                      Ấp Trứng Bí Ẩn — Săn Kỳ Lân & Rồng Lửa 3D!
                    </h3>
                    <p className="text-xs text-purple-100 font-semibold mt-0.5">
                      Cơ hội mở khóa ngay Thú cưng Hiếm / Sử thi / Huyền thoại chỉ với {MYSTERY_EGG_PRICE} Xu! (Nếu trúng trùng sẽ hoàn lại 80 Xu)
                    </p>
                  </div>
                </div>
                <button
                  disabled={busyId === 'mystery-egg' || coins < MYSTERY_EGG_PRICE}
                  onClick={handleHatchEgg}
                  className="blox-btn w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-yellow-400 to-amber-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shrink-0"
                >
                  🥚 ẤP TRỨNG ({MYSTERY_EGG_PRICE} Xu)
                </button>
              </div>

              {/* Pet Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PET_CATALOG.map((pet) => {
                  const owned = inv.pets.includes(pet.id);
                  const equipped = user.avatar?.pet === pet.id;
                  return (
                    <div
                      key={pet.id}
                      className={`rounded-3xl border-2 p-5 flex flex-col justify-between gap-3 transition ${
                        equipped
                          ? 'bg-emerald-950/50 border-emerald-400 ring-2 ring-emerald-400/30'
                          : 'bg-slate-900/85 border-white/15 hover:border-sky-400/50'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div
                            className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl border-2 border-white/20 shadow-lg"
                            style={{ backgroundColor: `${pet.color}33` }}
                          >
                            {pet.emoji}
                          </div>
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-black border ${
                              RARITY_STYLE[pet.rarity] || RARITY_STYLE['Phổ biến']
                            }`}
                          >
                            {pet.rarity}
                          </span>
                        </div>

                        <div>
                          <h4 className="text-lg font-black text-white">{pet.name}</h4>
                          <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                            {pet.description}
                          </p>
                        </div>

                        <div className="px-3 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-extrabold">
                          ⚡ Kỹ năng: {pet.perk}
                        </div>
                      </div>

                      <div className="pt-2 flex items-center justify-between gap-2">
                        <div className="text-sm font-black text-yellow-300 flex items-center gap-1">
                          <Coins className="w-4 h-4" /> {pet.price} Xu
                        </div>

                        {equipped ? (
                          <span className="px-4 py-2 rounded-xl bg-emerald-500/25 border border-emerald-400 text-emerald-300 font-black text-xs flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" /> Đang đồng hành
                          </span>
                        ) : owned ? (
                          <button
                            disabled={Boolean(busyId)}
                            onClick={() => handleEquip('pet', pet.id, `${pet.emoji} ${pet.name}`)}
                            className="blox-btn px-4 py-2 rounded-xl bg-sky-400 text-slate-950 font-black text-xs cursor-pointer"
                          >
                            CHỌN PET NÀY
                          </button>
                        ) : (
                          <button
                            disabled={busyId === pet.id || coins < pet.price}
                            onClick={() => handleBuy('pet', pet)}
                            className="blox-btn px-4 py-2 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-400 text-slate-950 font-black text-xs cursor-pointer disabled:opacity-45"
                          >
                            {coins < pet.price ? `Thiếu ${pet.price - coins} Xu` : 'MUA NGAY'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* BACK ITEMS (WINGS / CAPE / JETPACK) */}
          {subTab === 'backItems' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BACK_ITEM_CATALOG.map((item) => {
                const owned = inv.backItems.includes(item.id);
                const equipped = user.avatar?.backItem === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-3xl border-2 p-5 flex flex-col justify-between gap-3 transition ${
                      equipped
                        ? 'bg-sky-950/55 border-sky-400 ring-2 ring-sky-400/30'
                        : 'bg-slate-900/85 border-white/15 hover:border-amber-400/50'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div
                          className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl border-2 border-white/20 shadow-lg"
                          style={{ backgroundColor: `${item.color}33` }}
                        >
                          {item.emoji}
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-black border ${
                            RARITY_STYLE[item.rarity] || RARITY_STYLE['Phổ biến']
                          }`}
                        >
                          {item.rarity}
                        </span>
                      </div>
                      <h4 className="text-lg font-black text-white">{item.name}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
                    </div>

                    <div className="pt-2 flex items-center justify-between gap-2">
                      <div className="text-sm font-black text-yellow-300 flex items-center gap-1">
                        <Coins className="w-4 h-4" /> {item.price} Xu
                      </div>
                      {equipped ? (
                        <button
                          disabled={Boolean(busyId)}
                          onClick={() => handleEquip('backItem', 'none', item.name)}
                          className="px-4 py-2 rounded-xl bg-emerald-500/25 border border-emerald-400 text-emerald-300 font-black text-xs cursor-pointer"
                        >
                          ✅ Đang đeo (Tháo)
                        </button>
                      ) : owned ? (
                        <button
                          disabled={Boolean(busyId)}
                          onClick={() =>
                            handleEquip('backItem', item.id, `${item.emoji} ${item.name}`)
                          }
                          className="blox-btn px-4 py-2 rounded-xl bg-sky-400 text-slate-950 font-black text-xs cursor-pointer"
                        >
                          ĐEO LÊN LƯNG 3D
                        </button>
                      ) : (
                        <button
                          disabled={busyId === item.id || coins < item.price}
                          onClick={() => handleBuy('backItem', item)}
                          className="blox-btn px-4 py-2 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-400 text-slate-950 font-black text-xs cursor-pointer disabled:opacity-45"
                        >
                          {coins < item.price ? `Thiếu ${item.price - coins} Xu` : 'MUA NGAY'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* BATTLE CONSUMABLES */}
          {subTab === 'consumables' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CONSUMABLE_CATALOG.map((item) => {
                const qty = Number(inv.consumables?.[item.id]) || 0;
                return (
                  <div
                    key={item.id}
                    className="rounded-3xl border-2 border-white/15 bg-slate-900/85 p-5 flex flex-col justify-between gap-3 hover:border-yellow-400/50 transition"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center text-3xl">
                          {item.emoji}
                        </div>
                        <span className="px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 text-xs font-black">
                          Trong túi: {qty}
                        </span>
                      </div>
                      <h4 className="text-lg font-black text-white">{item.name}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <div className="text-sm font-black text-yellow-300 flex items-center gap-1">
                        <Coins className="w-4 h-4" /> {item.price} Xu / cái
                      </div>
                      <button
                        disabled={busyId === item.id || coins < item.price}
                        onClick={() => handleBuy('consumable', item)}
                        className="blox-btn px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-green-400 text-slate-950 font-black text-xs cursor-pointer disabled:opacity-45"
                      >
                        {coins < item.price ? 'Không đủ Xu' : 'MUA +1'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Mystery Egg Result Modal */}
      {eggResult && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl bg-gradient-to-b from-purple-900 to-slate-950 border-2 border-yellow-400 p-6 text-center space-y-4 blox-card relative">
            <button
              onClick={() => setEggResult(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="text-6xl animate-bounce">{eggResult.pet.emoji}</div>
            <div className="inline-block px-3 py-1 rounded-full bg-yellow-400 text-slate-950 text-xs font-black">
              {eggResult.pet.rarity}
            </div>
            <h3 className="text-2xl font-black text-yellow-300">
              {eggResult.alreadyOwned
                ? `Trùng ${eggResult.pet.name}!`
                : `Chúc mừng nở ra ${eggResult.pet.name}!`}
            </h3>
            <p className="text-sm text-purple-100 font-semibold">
              {eggResult.alreadyOwned
                ? `Em đã có thú cưng này rồi nên hệ thống hoàn tặng lại +${eggResult.refund} Xu nhé!`
                : `${eggResult.pet.description} Thú cưng đã tự động bay bên cạnh nhân vật 3D của em!`}
            </p>
            <button
              onClick={() => setEggResult(null)}
              className="blox-btn w-full py-3 rounded-2xl bg-gradient-to-r from-yellow-400 to-amber-400 text-slate-950 font-black text-sm cursor-pointer"
            >
              TUYỆT VỜI! ✨
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function getClaimableQuestsCount(user) {
  const dp = user?.engagement?.dailyProgress || {};
  const claimed = Array.isArray(dp.claimedQuests) ? dp.claimedQuests : [];
  let count = 0;
  DAILY_QUESTS.forEach((q) => {
    if (claimed.includes(q.id)) return;
    const progress =
      q.metric === 'questsClaimed'
        ? claimed.filter((id) => id !== 'dq-chest').length
        : Number(dp[q.metric]) || 0;
    if (progress >= q.target) count += 1;
  });
  return count;
}

export function QuestsAndBadgesPanel({ user }) {
  const [busyId, setBusyId] = useState('');
  const [toast, setToast] = useState(null);

  const eng = user?.engagement || {
    streakCount: 0,
    dailyProgress: {
      tinHocCompleted: 0,
      congNgheCompleted: 0,
      correctAnswers: 0,
      monstersDefeated: 0,
      claimedQuests: [],
    },
    badges: [],
  };
  const dp = eng.dailyProgress || {};
  const claimed = Array.isArray(dp.claimedQuests) ? dp.claimedQuests : [];
  const badges = Array.isArray(eng.badges) ? eng.badges : [];

  const handleClaim = async (quest) => {
    setBusyId(quest.id);
    try {
      await claimDailyQuestRealtime(user, quest);
      sound.victory();
      setToast(`🎁 Nhận thành công +${quest.rewardCoins} Xu & +${quest.rewardXp} XP!`);
      setTimeout(() => setToast(null), 3200);
    } catch (err) {
      sound.wrong();
      setToast(err.message || 'Chưa thể nhận thưởng!');
      setTimeout(() => setToast(null), 3000);
    } finally {
      setBusyId('');
    }
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed top-20 right-5 z-50 px-5 py-3 rounded-2xl bg-emerald-950/95 border-2 border-emerald-400 text-emerald-200 font-extrabold text-sm shadow-2xl">
          {toast}
        </div>
      )}

      {/* Streak & Today Summary Hero */}
      <div className="rounded-3xl bg-gradient-to-r from-orange-600/85 via-amber-600/85 to-rose-600/85 border-2 border-yellow-300/60 p-6 blox-card flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-18 h-18 rounded-3xl bg-slate-950/35 border-2 border-yellow-300 flex flex-col items-center justify-center px-4 py-3 shrink-0">
            <Flame className="w-8 h-8 text-yellow-300 fill-yellow-300 animate-pulse" />
            <span className="text-xl font-black text-white leading-none mt-1">
              {eng.streakCount || 0}
            </span>
          </div>
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-yellow-200">
              🔥 CHUỖI NGÀY HỌC TẬP CHĂM CHỈ (STREAK)
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white mt-0.5">
              {eng.streakCount > 0
                ? `Em đang giữ chuỗi ${eng.streakCount} ngày liên tiếp!`
                : 'Hãy vượt 1 ải hôm nay để thắp lửa Chuỗi ngày nhé!'}
            </h2>
            <p className="text-sm text-amber-100 font-semibold mt-1">
              Vượt ải mỗi ngày để nhận Xu thưởng, mở Rương Kho Báu và sưu tập Huy hiệu Danh dự!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 w-full md:w-auto text-center">
          <div className="px-3.5 py-2.5 rounded-2xl bg-slate-950/35 border border-white/15">
            <div className="text-[11px] text-amber-100 font-bold">💻 Tin học</div>
            <div className="text-xl font-black text-white">{dp.tinHocCompleted || 0} ải</div>
          </div>
          <div className="px-3.5 py-2.5 rounded-2xl bg-slate-950/35 border border-white/15">
            <div className="text-[11px] text-amber-100 font-bold">🔧 Công nghệ</div>
            <div className="text-xl font-black text-white">{dp.congNgheCompleted || 0} ải</div>
          </div>
          <div className="px-3.5 py-2.5 rounded-2xl bg-slate-950/35 border border-white/15">
            <div className="text-[11px] text-amber-100 font-bold">🎯 Câu đúng</div>
            <div className="text-xl font-black text-yellow-300">{dp.correctAnswers || 0}</div>
          </div>
        </div>
      </div>

      {/* Daily Quests List */}
      <div className="bg-slate-900/90 border-2 border-sky-400/30 rounded-3xl p-6 blox-card space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-black text-yellow-300 flex items-center gap-2">
            <Gift className="w-6 h-6" /> Nhiệm Vụ Hằng Ngày (Làm mới 00:00 mỗi ngày)
          </h3>
          <span className="text-xs font-bold text-slate-400">
            Đã nhận: {claimed.length}/{DAILY_QUESTS.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DAILY_QUESTS.map((q) => {
            const isClaimed = claimed.includes(q.id);
            const current =
              q.metric === 'questsClaimed'
                ? claimed.filter((id) => id !== 'dq-chest').length
                : Number(dp[q.metric]) || 0;
            const pct = Math.min(100, Math.round((current / q.target) * 100));
            const canClaim = !isClaimed && current >= q.target;

            return (
              <div
                key={q.id}
                className={`rounded-2xl border-2 p-4 flex flex-col justify-between gap-3 ${
                  q.isChest
                    ? 'bg-gradient-to-br from-amber-900/50 via-yellow-900/35 to-slate-900 border-yellow-400/70'
                    : isClaimed
                    ? 'bg-emerald-950/35 border-emerald-500/40'
                    : 'bg-slate-800/80 border-white/10'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-3xl">{q.emoji}</span>
                      <div>
                        <div className="font-black text-white text-sm md:text-base leading-snug">
                          {q.title}
                        </div>
                        <div className="flex flex-wrap gap-1.5 mt-1 text-[11px] font-extrabold">
                          <span className="px-2 py-0.5 rounded-md bg-yellow-400/20 text-yellow-300">
                            +{q.rewardCoins} Xu
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-sky-400/20 text-sky-300">
                            +{q.rewardXp} XP
                          </span>
                          {q.rewardItem && (
                            <span className="px-2 py-0.5 rounded-md bg-purple-400/20 text-purple-200">
                              {q.rewardItem.label}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                      <span>Tiến độ hôm nay</span>
                      <span>
                        {Math.min(current, q.target)} / {q.target}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-950 overflow-hidden border border-white/10">
                      <div
                        className={`h-full transition-all duration-500 ${
                          isClaimed
                            ? 'bg-emerald-400'
                            : canClaim
                            ? 'bg-gradient-to-r from-yellow-400 to-amber-400'
                            : 'bg-sky-400'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  {isClaimed ? (
                    <span className="px-3.5 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 font-black text-xs flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Đã nhận thưởng
                    </span>
                  ) : canClaim ? (
                    <button
                      disabled={busyId === q.id}
                      onClick={() => handleClaim(q)}
                      className="blox-btn px-4 py-2 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-400 text-slate-950 font-black text-xs cursor-pointer animate-pulse"
                    >
                      🎁 NHẬN THƯỞNG NGAY!
                    </button>
                  ) : (
                    <span className="px-3.5 py-1.5 rounded-xl bg-slate-900 text-slate-400 font-bold text-xs">
                      Đang thực hiện...
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3D Trophy & Badge Museum Showcase (Gói 10) */}
      <TrophyRoom3D user={user} height={280} />

      {/* Badges Collection */}
      <div className="bg-slate-900/90 border-2 border-purple-400/30 rounded-3xl p-6 blox-card space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-black text-purple-300 flex items-center gap-2">
            <Award className="w-6 h-6" /> Bộ Sưu Tập Huy Hiệu Danh Dự ({badges.length}/{BADGE_CATALOG.length})
          </h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
          {BADGE_CATALOG.map((b) => {
            const unlocked = badges.includes(b.id);
            return (
              <div
                key={b.id}
                className={`p-4 rounded-2xl border-2 text-center space-y-1.5 transition ${
                  unlocked
                    ? 'bg-gradient-to-b from-indigo-900/70 to-slate-900 border-yellow-400/70 shadow-lg'
                    : 'bg-slate-950/60 border-white/10 opacity-55 grayscale'
                }`}
              >
                <div className="text-4xl">{b.emoji}</div>
                <div className="font-black text-sm text-white">{b.name}</div>
                <div className="text-[11px] text-slate-300 font-semibold">{b.desc}</div>
                <div className="pt-1">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                      unlocked
                        ? 'bg-emerald-500/25 text-emerald-300'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {unlocked ? '✅ ĐÃ MỞ KHÓA' : '🔒 CHƯA MỞ'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
