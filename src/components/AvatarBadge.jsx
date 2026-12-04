import React from 'react';

const FACE_EMOJI = {
  happy: '😄',
  cool: '😎',
  star: '🤩',
  ninja: '🥷',
  robot: '🤖',
  cat: '😺',
};

const HAT_EMOJI = {
  none: '',
  cap: '🧢',
  crown: '👑',
  wizard: '🧙',
  bunny: '🐰',
  headphones: '🎧',
  knight: '⚔️',
};

export default function AvatarBadge({ avatar = {}, size = 44 }) {
  const skin = avatar.skinColor || '#fbbf24';
  const shirt = avatar.shirtColor || '#2563eb';
  const face = FACE_EMOJI[avatar.face] || '😄';
  const hat = HAT_EMOJI[avatar.hat] || '';

  return (
    <div
      className="relative inline-flex flex-col items-center justify-end rounded-xl overflow-hidden border-2 border-white/30 shadow-md shrink-0"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(145deg, ${shirt}44, ${shirt}cc)`,
      }}
    >
      {hat && (
        <span
          className="absolute -top-0.5 leading-none z-10 drop-shadow"
          style={{ fontSize: Math.round(size * 0.34) }}
        >
          {hat}
        </span>
      )}
      {/* Blocky Roblox head */}
      <div
        className="rounded-md flex items-center justify-center border border-black/20 shadow-inner"
        style={{
          width: Math.round(size * 0.56),
          height: Math.round(size * 0.52),
          backgroundColor: skin,
          marginBottom: -2,
        }}
      >
        <span style={{ fontSize: Math.round(size * 0.34), lineHeight: 1 }}>{face}</span>
      </div>
      {/* Blocky Roblox shoulders */}
      <div
        className="w-4/5 rounded-t-md border-t border-black/15"
        style={{
          height: Math.round(size * 0.24),
          backgroundColor: shirt,
        }}
      />
    </div>
  );
}
