import React, { useState } from 'react';
import { Sparkles, Shuffle, Swords, Check, Wand2, ArrowLeft } from 'lucide-react';
import AvatarPreview3D from './AvatarPreview3D';
import { AVATAR_OPTIONS } from '../three/robloxModels';
import { sound } from '../utils/sound';

export default function AvatarCreator({ user, isFirstLogin, onSave, onCancel }) {
  const [avatar, setAvatar] = useState({
    nickname: user?.avatar?.nickname || user?.fullName?.split(' ').slice(-2).join(' ') || 'Anh Hùng Tin Học',
    skinColor: user?.avatar?.skinColor || '#fbbf24',
    shirtColor: user?.avatar?.shirtColor || '#2563eb',
    pantsColor: user?.avatar?.pantsColor || '#1e293b',
    face: user?.avatar?.face || 'happy',
    hat: user?.avatar?.hat || 'cap',
    weapon: user?.avatar?.weapon || 'sword',
    backItem: user?.avatar?.backItem || 'none',
    pet: user?.avatar?.pet || 'none',
  });
  const [previewAction, setPreviewAction] = useState('idle');
  const [saving, setSaving] = useState(false);

  const update = (key, val) => {
    sound.click();
    setAvatar((prev) => ({ ...prev, [key]: val }));
  };

  const randomize = () => {
    sound.coin();
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    setAvatar((prev) => ({
      ...prev,
      skinColor: pick(AVATAR_OPTIONS.skinColors).value,
      shirtColor: pick(AVATAR_OPTIONS.shirtColors).value,
      pantsColor: pick(AVATAR_OPTIONS.pantsColors).value,
      face: pick(AVATAR_OPTIONS.faces).id,
      hat: pick(AVATAR_OPTIONS.hats).id,
      weapon: pick(AVATAR_OPTIONS.weapons).id,
    }));
    setPreviewAction('celebrate');
    setTimeout(() => setPreviewAction('idle'), 1500);
  };

  const handleSave = async () => {
    setSaving(true);
    sound.victory();
    try {
      await onSave(avatar);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-900 via-indigo-950 to-slate-950 p-4 md:p-6 flex items-center justify-center">
      <div className="w-full max-w-6xl bg-slate-900/90 backdrop-blur-xl border-2 border-sky-400/30 rounded-3xl overflow-hidden blox-card">
        {/* Top Banner */}
        <div className="bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {!isFirstLogin && onCancel && (
              <button
                onClick={onCancel}
                className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div className="w-11 h-11 rounded-2xl bg-yellow-400 text-slate-900 flex items-center justify-center shadow-lg">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-white leading-tight">
                {isFirstLogin
                  ? 'Chào mừng lần đầu đăng nhập! Tạo Nhân Vật Roblox 3D'
                  : 'Tủ Đồ Nhân Vật Roblox 3D'}
              </h1>
              <p className="text-sky-100 text-sm">
                Xin chào <span className="font-bold text-yellow-300">{user.fullName}</span> (Lớp {user.className}) — Hãy thiết kế nhân vật của riêng em để đi vượt ải diệt quái!
              </p>
            </div>
          </div>

          <button
            onClick={randomize}
            className="blox-btn px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-sm flex items-center gap-2 cursor-pointer"
          >
            <Shuffle className="w-4 h-4" />
            Ngẫu nhiên!
          </button>
        </div>

        {/* Main 2-column Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Left: Interactive 3D Stage */}
          <div className="lg:col-span-5 bg-gradient-to-b from-sky-950/90 via-indigo-950/70 to-slate-950 p-5 flex flex-col items-center justify-between border-b lg:border-b-0 lg:border-r border-white/10">
            <div className="w-full text-center">
              <span className="inline-block px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 text-xs font-bold">
                Kéo chuột sang trái / phải để xoay 360°
              </span>
              <h2 className="mt-2 text-2xl font-bold text-yellow-300 drop-shadow">
                {avatar.nickname || 'Anh Hùng Tin Học'}
              </h2>
            </div>

            <div className="w-full my-2">
              <AvatarPreview3D avatar={avatar} height={340} action={previewAction} />
            </div>

            {/* Animation preview buttons */}
            <div className="w-full grid grid-cols-3 gap-2">
              {[
                { id: 'idle', label: 'Đứng', icon: '🧍' },
                { id: 'walk', label: 'Chạy', icon: '🏃' },
                { id: 'attack', label: 'Tung chiêu', icon: '⚔️' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => {
                    if (btn.id === 'attack') sound.attack();
                    else sound.click();
                    setPreviewAction(btn.id);
                  }}
                  className={`py-2 px-3 rounded-xl font-bold text-sm transition cursor-pointer border ${
                    previewAction === btn.id
                      ? 'bg-sky-500 text-white border-sky-300 shadow-lg'
                      : 'bg-slate-800/80 text-slate-300 border-white/10 hover:bg-slate-700'
                  }`}
                >
                  {btn.icon} {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Customization Controls */}
          <div className="lg:col-span-7 p-5 md:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
            {/* Nickname */}
            <div>
              <label className="block text-sm font-extrabold text-sky-300 uppercase tracking-wide mb-1.5">
                1. Biệt danh anh hùng trong game
              </label>
              <input
                type="text"
                maxLength={24}
                value={avatar.nickname}
                onChange={(e) => setAvatar((p) => ({ ...p, nickname: e.target.value }))}
                placeholder="Nhập tên nhân vật của em..."
                className="w-full px-4 py-3 rounded-2xl bg-slate-800 border-2 border-slate-700 focus:border-sky-400 focus:outline-none text-white font-bold text-lg"
              />
            </div>

            {/* Face Expression */}
            <div>
              <label className="block text-sm font-extrabold text-sky-300 uppercase tracking-wide mb-2">
                2. Biểu cảm khuôn mặt
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {AVATAR_OPTIONS.faces.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => update('face', f.id)}
                    className={`p-2.5 rounded-2xl border-2 flex flex-col items-center gap-1 transition cursor-pointer ${
                      avatar.face === f.id
                        ? 'bg-sky-500/25 border-yellow-400 scale-105 shadow-lg'
                        : 'bg-slate-800/70 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <span className="text-2xl">{f.emoji}</span>
                    <span className="text-xs font-bold text-slate-200">{f.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Hat / Accessory */}
            <div>
              <label className="block text-sm font-extrabold text-sky-300 uppercase tracking-wide mb-2">
                3. Mũ & Phụ kiện Roblox
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {AVATAR_OPTIONS.hats.map((h) => (
                  <button
                    key={h.id}
                    onClick={() => update('hat', h.id)}
                    className={`py-2 px-3 rounded-2xl border-2 flex items-center gap-2 transition cursor-pointer ${
                      avatar.hat === h.id
                        ? 'bg-indigo-500/30 border-yellow-400 shadow-lg'
                        : 'bg-slate-800/70 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <span className="text-xl">{h.emoji}</span>
                    <span className="text-xs font-bold text-slate-100 truncate">{h.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Weapon */}
            <div>
              <label className="block text-sm font-extrabold text-sky-300 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                <Swords className="w-4 h-4" /> 4. Vũ khí diệt quái vật
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {AVATAR_OPTIONS.weapons.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => {
                      update('weapon', w.id);
                      setPreviewAction('attack');
                      sound.attack();
                      setTimeout(() => setPreviewAction('idle'), 900);
                    }}
                    className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1 transition cursor-pointer ${
                      avatar.weapon === w.id
                        ? 'bg-emerald-500/25 border-emerald-400 shadow-lg'
                        : 'bg-slate-800/70 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <span className="text-2xl">{w.emoji}</span>
                    <span className="text-xs font-bold text-white">{w.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Colors Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              <div>
                <label className="block text-xs font-extrabold text-slate-300 uppercase mb-2">
                  Màu da
                </label>
                <div className="flex flex-wrap gap-2">
                  {AVATAR_OPTIONS.skinColors.map((c) => (
                    <button
                      key={c.value}
                      title={c.name}
                      onClick={() => update('skinColor', c.value)}
                      className={`w-8 h-8 rounded-xl border-2 transition cursor-pointer ${
                        avatar.skinColor === c.value
                          ? 'border-white scale-115 ring-2 ring-yellow-400'
                          : 'border-black/40 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.value }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-300 uppercase mb-2">
                  Màu áo giáp
                </label>
                <div className="flex flex-wrap gap-2">
                  {AVATAR_OPTIONS.shirtColors.map((c) => (
                    <button
                      key={c.value}
                      title={c.name}
                      onClick={() => update('shirtColor', c.value)}
                      className={`w-8 h-8 rounded-xl border-2 transition cursor-pointer ${
                        avatar.shirtColor === c.value
                          ? 'border-white scale-115 ring-2 ring-yellow-400'
                          : 'border-black/40 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.value }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-300 uppercase mb-2">
                  Màu quần
                </label>
                <div className="flex flex-wrap gap-2">
                  {AVATAR_OPTIONS.pantsColors.map((c) => (
                    <button
                      key={c.value}
                      title={c.name}
                      onClick={() => update('pantsColor', c.value)}
                      className={`w-8 h-8 rounded-xl border-2 transition cursor-pointer ${
                        avatar.pantsColor === c.value
                          ? 'border-white scale-115 ring-2 ring-yellow-400'
                          : 'border-black/40 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.value }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-3 flex items-center justify-end gap-3 border-t border-white/10">
              {!isFirstLogin && onCancel && (
                <button
                  onClick={onCancel}
                  className="px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold cursor-pointer"
                >
                  Hủy
                </button>
              )}
              <button
                disabled={saving}
                onClick={handleSave}
                className="blox-btn px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-400 to-green-500 text-slate-950 font-black text-base flex items-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {saving ? (
                  <Wand2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Check className="w-5 h-5 stroke-[3]" />
                )}
                {isFirstLogin ? 'Hoàn tất & Vào Đấu Trường!' : 'Lưu Nhân Vật'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
