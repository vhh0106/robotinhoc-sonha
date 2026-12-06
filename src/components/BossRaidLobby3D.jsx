import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Send,
  Users,
  MessageCircle,
  Sparkles,
  Hand,
  Swords,
  Flame,
  Heart,
  PartyPopper,
  Crown,
} from 'lucide-react';
import {
  animateRobloxCharacter,
  createRobloxCharacter,
  createRobloxMonster,
  createStudTexture,
  spawnRobloxBurst,
} from '../three/robloxModels';
import {
  createDuelChallengeRealtime,
  removeRaidPresenceRealtime,
  respondDuelChallengeRealtime,
  sanitizeLobbyChatText,
  sendRaidMessageRealtime,
  submitDuelResultRealtime,
  subscribeRaidMessages,
  subscribeRaidPresence,
  upsertRaidPresenceRealtime,
} from '../firebase/realtimeService';
import { sound } from '../utils/sound';

const QUICK_CHATS = [
  { text: 'Chào các bạn! 👋', emote: '👋' },
  { text: 'Cả lớp cố lên! 🔥', emote: '🔥' },
  { text: 'Sẵn sàng diệt Trùm! ⚔️', emote: '⚔️' },
  { text: 'Pet của bạn đẹp quá! 🐾', emote: '❤️' },
  { text: 'Thầy cô bắt đầu đi ạ! 🚀', emote: '🎉' },
];

const EMOTE_ACTIONS = [
  { id: 'wave', emoji: '👋', label: 'Vẫy tay', anim: 'celebrate', color: '#facc15', phrase: 'Xin chào! 👋' },
  { id: 'weapon', emoji: '⚔️', label: 'Khoe vũ khí', anim: 'attack', color: '#38bdf8', phrase: 'Sẵn sàng chiến đấu! ⚔️' },
  { id: 'party', emoji: '🎉', label: 'Ăn mừng', anim: 'celebrate', color: '#a855f7', phrase: 'Vui quá đi! 🎉' },
  { id: 'fire', emoji: '🔥', label: 'Quyết thắng', anim: 'attack', color: '#f97316', phrase: 'Cả lớp cố lên! 🔥' },
  { id: 'heart', emoji: '❤️', label: 'Thả tim', anim: 'celebrate', color: '#f43f5e', phrase: 'Yêu cả lớp! ❤️' },
];

// Draw crisp Roblox nameplate + optional floating comic speech bubble onto a CanvasTexture
function createLabelSpriteTexture({ nickname, classCode, bubbleText, emote, isLocal }) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 220;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Speech bubble or big emote on top half
  if (bubbleText) {
    ctx.font = 'bold 24px system-ui, -apple-system, sans-serif';
    const maxLineW = 430;
    const words = String(bubbleText).split(' ');
    const lines = [];
    let cur = '';
    for (const w of words) {
      const test = cur ? `${cur} ${w}` : w;
      if (ctx.measureText(test).width > maxLineW && cur) {
        lines.push(cur);
        cur = w;
        if (lines.length >= 2) break;
      } else {
        cur = test;
      }
    }
    if (cur && lines.length < 2) lines.push(cur);

    const textWidths = lines.map((l) => ctx.measureText(l).width);
    const boxW = Math.min(470, Math.max(150, Math.max(...textWidths) + 42));
    const boxH = lines.length === 2 ? 84 : 54;
    const boxX = (512 - boxW) / 2;
    const boxY = 120 - boxH - 14;

    // White Roblox comic bubble
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, 18);
    ctx.fill();
    ctx.stroke();

    // Pointer triangle
    ctx.beginPath();
    ctx.moveTo(246, boxY + boxH - 1);
    ctx.lineTo(266, boxY + boxH - 1);
    ctx.lineTo(256, boxY + boxH + 13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    lines.forEach((line, idx) => {
      const y = boxY + (lines.length === 2 ? 27 + idx * 30 : boxH / 2 + 1);
      ctx.fillText(line, 256, y, maxLineW + 10);
    });
  } else if (emote) {
    ctx.font = '64px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(emote, 256, 72);
  }

  // Nameplate pill at bottom
  const tag = `${nickname || 'Chiến Binh'}${classCode ? ` • ${classCode}` : ''}`;
  ctx.font = '900 24px system-ui, -apple-system, sans-serif';
  const nameW = Math.min(460, Math.max(140, ctx.measureText(tag).width + 36));
  const pillX = (512 - nameW) / 2;
  const pillY = 148;
  const pillH = 44;

  ctx.fillStyle = isLocal ? 'rgba(250, 204, 21, 0.95)' : 'rgba(15, 23, 42, 0.86)';
  ctx.strokeStyle = isLocal ? '#ffffff' : 'rgba(56, 189, 248, 0.9)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, nameW, pillH, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = isLocal ? '#0f172a' : '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(tag, 256, pillY + pillH / 2 + 1, nameW - 18);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function avatarFingerprint(av = {}) {
  return [
    av.skinColor,
    av.shirtColor,
    av.pantsColor,
    av.face,
    av.hat,
    av.weapon,
    av.backItem,
    av.pet,
  ].join('|');
}

export default function BossRaidLobby3D({
  raid,
  user,
  duels = [],
  questions = [],
  isSpectator = false,
  height = 440,
}) {
  const mountRef = useRef(null);
  const chatEndRef = useRef(null);

  const [presenceList, setPresenceList] = useState([]);
  const [messages, setMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [sending, setSending] = useState(false);
  const [nearbyPlayer, setNearbyPlayer] = useState(null);
  const [notice, setNotice] = useState('');

  // 1v1 Speed Duel state (Gói 7)
  const [duelQIdx, setDuelQIdx] = useState(0);
  const [duelScore, setDuelScore] = useState(0);
  const [duelCorrect, setDuelCorrect] = useState(0);
  const [duelFinishedLocal, setDuelFinishedLocal] = useState(false);

  const incomingDuel = useMemo(
    () =>
      !isSpectator && user?.id
        ? duels.find((d) => d.status === 'pending' && d.opponentId === user.id)
        : null,
    [duels, user?.id, isSpectator]
  );

  const activeDuel = useMemo(
    () =>
      !isSpectator && user?.id
        ? duels.find(
            (d) =>
              (d.status === 'active' || d.status === 'finished') &&
              (d.challengerId === user.id || d.opponentId === user.id) &&
              Date.now() - new Date(d.updatedAt || 0).getTime() < 300000
          )
        : null,
    [duels, user?.id, isSpectator]
  );

  const duelQuestions = useMemo(() => {
    if (!activeDuel) return [];
    const byId = new Map(questions.map((q) => [q.id, q]));
    return (activeDuel.questionIds || []).map((id) => byId.get(id)).filter(Boolean);
  }, [activeDuel?.id, questions]);

  const handleChallengeDuel = async (targetPlayer) => {
    if (!targetPlayer || isSpectator || !user?.id || questions.length === 0) return;
    sound.attack();
    const pool = [...questions].sort(() => Math.random() - 0.5).slice(0, 5).map((q) => q.id);
    await createDuelChallengeRealtime({
      raidId: raid?.id || '',
      challenger: user,
      opponent: targetPlayer,
      questionIds: pool,
    }).catch(() => {});
    setDuelQIdx(0);
    setDuelScore(0);
    setDuelCorrect(0);
    setDuelFinishedLocal(false);
    showNotice(`⚔️ Đã gửi lời thách đấu 1v1 (5 câu) tới ${targetPlayer.nickname || targetPlayer.name}!`);
  };

  const handleDuelAnswer = async (optIdx) => {
    if (!activeDuel || duelFinishedLocal) return;
    const q = duelQuestions[duelQIdx];
    if (!q) return;
    const ok = optIdx === q.correctIndex;
    const nextScore = duelScore + (ok ? 100 : 0);
    const nextCorrect = duelCorrect + (ok ? 1 : 0);
    if (ok) sound.correct();
    else sound.wrong();
    setDuelScore(nextScore);
    setDuelCorrect(nextCorrect);

    if (duelQIdx + 1 >= duelQuestions.length) {
      setDuelFinishedLocal(true);
      await submitDuelResultRealtime(activeDuel.id, user, {
        score: nextScore,
        correct: nextCorrect,
      }).catch(() => {});
    } else {
      setDuelQIdx((i) => i + 1);
    }
  };

  // Refs shared with Three.js loop
  const presenceRef = useRef([]);
  presenceRef.current = presenceList;

  const keysRef = useRef({});
  const touchMoveRef = useRef({ x: 0, z: 0 });
  const jumpQueuedRef = useRef(false);
  const localStateRef = useRef({
    x: (Math.random() - 0.5) * 9,
    z: 3.5 + Math.random() * 5,
    rotY: Math.PI,
    action: 'idle',
    emote: '',
    emoteAt: 0,
    bubbleText: '',
    bubbleAt: 0,
    actionTimer: 0,
  });
  const sceneVfxRef = useRef(null);

  const showNotice = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice((p) => (p === msg ? '' : p)), 2500);
  };

  // Subscribe to realtime presence & messages subcollections
  useEffect(() => {
    if (!raid?.id) return;
    const unsubPres = subscribeRaidPresence(raid.id, setPresenceList);
    const unsubMsg = subscribeRaidMessages(raid.id, setMessages);

    // Announce our student avatar into the shared 3D plaza immediately
    if (!isSpectator && user?.id) {
      upsertRaidPresenceRealtime(raid.id, user, localStateRef.current).catch(() => {});
    }

    const handleBeforeUnload = () => {
      if (!isSpectator && user?.id) {
        removeRaidPresenceRealtime(raid.id, user.id);
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      unsubPres();
      unsubMsg();
      if (!isSpectator && user?.id) {
        removeRaidPresenceRealtime(raid.id, user.id);
      }
    };
  }, [raid?.id, user?.id, isSpectator]);

  // Auto-scroll chat feed when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages.length]);

  // Keyboard movement (disabled while typing inside chat input!)
  useEffect(() => {
    if (isSpectator) return;
    const isTyping = () => {
      const tag = document.activeElement?.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA';
    };
    const onDown = (e) => {
      if (isTyping()) return;
      keysRef.current[e.code] = true;
      if (e.code === 'Space') {
        e.preventDefault();
        jumpQueuedRef.current = true;
      }
      if (e.code === 'KeyE' && nearbyPlayer) {
        handleGreetNearby(nearbyPlayer);
      }
    };
    const onUp = (e) => {
      keysRef.current[e.code] = false;
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, [isSpectator, nearbyPlayer]);

  // Send a chat message + pop 3D speech bubble above local student's avatar
  const handleSendChat = async (textOverride = null, emoteOverride = '') => {
    const raw = textOverride !== null ? textOverride : chatInput;
    const clean = sanitizeLobbyChatText(raw);
    if (!clean || sending || !raid?.id) return;

    setSending(true);
    try {
      sound.click();
      await sendRaidMessageRealtime(raid.id, user, clean, emoteOverride);
      if (textOverride === null) setChatInput('');

      if (!isSpectator && user?.id) {
        const now = Date.now();
        localStateRef.current.bubbleText = clean;
        localStateRef.current.bubbleAt = now;
        if (emoteOverride) {
          localStateRef.current.emote = emoteOverride;
          localStateRef.current.emoteAt = now;
          localStateRef.current.action = 'celebrate';
          localStateRef.current.actionTimer = 1.4;
        }
        sceneVfxRef.current?.burstAtLocal('#facc15');
        await upsertRaidPresenceRealtime(raid.id, user, localStateRef.current);
      }
    } catch (err) {
      showNotice('Không gửi được tin nhắn: ' + (err?.message || 'lỗi mạng'));
    } finally {
      setSending(false);
    }
  };

  // Trigger a fun 3D Emote animation + floating emoji + particle burst!
  const handleEmote = async (em) => {
    if (isSpectator || !raid?.id || !user?.id) return;
    if (em.anim === 'attack') sound.attack();
    else sound.coin();

    const now = Date.now();
    localStateRef.current.action = em.anim;
    localStateRef.current.actionTimer = 1.5;
    localStateRef.current.emote = em.emoji;
    localStateRef.current.emoteAt = now;
    localStateRef.current.bubbleText = em.phrase;
    localStateRef.current.bubbleAt = now;

    sceneVfxRef.current?.burstAtLocal(em.color);
    await upsertRaidPresenceRealtime(raid.id, user, localStateRef.current).catch(() => {});
  };

  // Interact with a nearby classmate's 3D character!
  const handleGreetNearby = async (targetPlayer) => {
    if (!targetPlayer || isSpectator) return;
    sound.victory();
    const greeting = `Chào bạn ${targetPlayer.nickname || targetPlayer.name}! Cùng hạ Trùm nhé! 👋`;
    sceneVfxRef.current?.burstBetween(targetPlayer.studentId);
    showNotice(`🤝 Đã vẫy tay chào ${targetPlayer.nickname || targetPlayer.name}!`);
    await handleSendChat(greeting, '👋');
  };

  // =========================================================================
  // MAIN THREE.JS SHARED 3D MULTIPLAYER ROBLOX PLAZA ENGINE
  // =========================================================================
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const h = container.clientHeight || height;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#172554');
    scene.fog = new THREE.Fog('#172554', 32, 85);

    const camera = new THREE.PerspectiveCamera(52, width / h, 0.1, 160);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Bright cheerful Roblox Plaza Lighting
    const hemi = new THREE.HemisphereLight('#ffffff', '#312e81', 1.25);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight('#fffbeb', 1.35);
    sun.position.set(14, 28, 18);
    sun.castShadow = true;
    scene.add(sun);
    const bossGlow = new THREE.PointLight(raid?.bossColor || '#ef4444', 2.4, 30);
    bossGlow.position.set(0, 6, -10.5);
    scene.add(bossGlow);

    // Main Studded Roblox Plaza Floor
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(34, 1.4, 30),
      new THREE.MeshStandardMaterial({
        map: createStudTexture('#1e293b', 16, 14),
        roughness: 0.35,
        metalness: 0.1,
      })
    );
    floor.position.set(0, -0.7, 1);
    floor.receiveShadow = true;
    scene.add(floor);

    // Glowing Neon Courtyard Trim
    const borderMat = new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      emissive: '#0284c7',
      emissiveIntensity: 0.65,
    });
    [
      [0, 0.08, 16, 34.4, 0.25, 0.4],
      [0, 0.08, -14, 34.4, 0.25, 0.4],
      [-17, 0.08, 1, 0.4, 0.25, 30.4],
      [17, 0.08, 1, 0.4, 0.25, 30.4],
    ].forEach(([x, y, z, bw, bh, bd]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), borderMat);
      m.position.set(x, y, z);
      scene.add(m);
    });

    // Center Social Circle Ring (gathering plaza)
    const centerRing = new THREE.Mesh(
      new THREE.RingGeometry(4.2, 4.7, 36),
      new THREE.MeshBasicMaterial({
        color: '#facc15',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65,
      })
    );
    centerRing.rotation.x = -Math.PI / 2;
    centerRing.position.set(0, 0.03, 4.5);
    scene.add(centerRing);

    // Decorative corner glowing crystals + Roblox blocky trees
    [
      [-13.5, 11.5],
      [13.5, 11.5],
      [-13.5, -5.5],
      [13.5, -5.5],
    ].forEach(([px, pz], idx) => {
      const pillar = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 3.6, 1.1),
        new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.4 })
      );
      pillar.position.set(px, 1.8, pz);
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.65, 0),
        new THREE.MeshStandardMaterial({
          color: idx < 2 ? '#38bdf8' : '#f43f5e',
          emissive: idx < 2 ? '#0284c7' : '#e11d48',
          emissiveIntensity: 0.75,
        })
      );
      crystal.position.set(px, 4.4, pz);
      scene.add(pillar, crystal);
    });

    // Boss Stage at North End (behind shimmering forcefield)
    const bossStage = new THREE.Mesh(
      new THREE.CylinderGeometry(4.2, 4.8, 0.8, 24),
      new THREE.MeshStandardMaterial({
        map: createStudTexture('#7f1d1d', 4, 4),
        roughness: 0.35,
      })
    );
    bossStage.position.set(0, 0.4, -9.8);
    scene.add(bossStage);

    const boss = createRobloxMonster({
      color: raid?.bossColor || '#dc2626',
      accentColor: '#facc15',
      scale: 1.35,
      type: 'boss',
    });
    boss.position.set(0, 0.8, -9.8);
    scene.add(boss);

    // Translucent Energy Gate keeping the Boss sealed until Teacher clicks Start
    const forcefield = new THREE.Mesh(
      new THREE.BoxGeometry(24, 5.2, 0.25),
      new THREE.MeshStandardMaterial({
        color: '#f43f5e',
        emissive: '#e11d48',
        emissiveIntensity: 0.55,
        transparent: true,
        opacity: 0.28,
      })
    );
    forcefield.position.set(0, 2.6, -4.6);
    scene.add(forcefield);

    // Local Player 3D Character (only in interactive Student Mode)
    let localChar = null;
    let localLabelSprite = null;
    let localLabelKey = '';
    if (!isSpectator && user?.id) {
      localChar = createRobloxCharacter(user.avatar || {});
      localChar.position.set(localStateRef.current.x, 0, localStateRef.current.z);
      localChar.rotation.y = localStateRef.current.rotY;
      scene.add(localChar);

      const tex = createLabelSpriteTexture({
        nickname: user.avatar?.nickname || user.fullName,
        classCode: user.classCode || user.className,
        bubbleText: '',
        emote: '',
        isLocal: true,
      });
      localLabelSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false })
      );
      localLabelSprite.scale.set(4.5, 1.95, 1);
      localLabelSprite.position.set(0, 4.4, 0);
      localChar.add(localLabelSprite);
    }

    // Remote Players Registry: Map<studentId, { group, sprite, avatarKey, labelKey, targetX, targetZ, targetRotY, action }>
    const remoteMap = new Map();
    let particles = [];

    sceneVfxRef.current = {
      burstAtLocal: (color = '#facc15') => {
        if (!localChar) return;
        particles.push(
          ...spawnRobloxBurst(scene, localChar.position.clone().add(new THREE.Vector3(0, 2.1, 0)), color, 16)
        );
      },
      burstBetween: (targetId) => {
        if (!localChar) return;
        const target = remoteMap.get(targetId);
        const pos = target
          ? localChar.position.clone().lerp(target.group.position, 0.5).add(new THREE.Vector3(0, 2.2, 0))
          : localChar.position.clone().add(new THREE.Vector3(0, 2.2, 0));
        particles.push(...spawnRobloxBurst(scene, pos, '#f472b6', 22));
      },
      walkNearPlayer: (targetId) => {
        const target = remoteMap.get(targetId);
        if (!localChar || !target) return;
        const offset = new THREE.Vector3(
          (Math.random() - 0.5) * 2,
          0,
          2.2
        );
        const nx = Math.max(-14, Math.min(14, target.group.position.x + offset.x));
        const nz = Math.max(-3.2, Math.min(13.5, target.group.position.z + offset.z));
        localChar.position.x = nx;
        localChar.position.z = nz;
        localStateRef.current.x = nx;
        localStateRef.current.z = nz;
        particles.push(...spawnRobloxBurst(scene, localChar.position.clone().add(new THREE.Vector3(0, 1.5, 0)), '#38bdf8', 12));
      },
    };

    // Camera mouse-drag orbit
    let camYaw = 0;
    let isDragging = false;
    let prevX = 0;
    const dom = renderer.domElement;
    const onDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
    };
    const onMove = (e) => {
      if (!isDragging) return;
      camYaw -= (e.clientX - prevX) * 0.007;
      prevX = e.clientX;
    };
    const onUp = () => {
      isDragging = false;
    };
    dom.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const nh = container.clientHeight || height;
      camera.aspect = w / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(w, nh);
    };
    window.addEventListener('resize', onResize);

    // Local physics + throttled presence sync
    let velY = 0;
    let grounded = true;
    let lastSyncMs = 0;
    let lastSyncedPos = { x: localStateRef.current.x, z: localStateRef.current.z, action: 'idle' };
    let lastNearbyId = null;

    const clock = new THREE.Clock();
    let animId = 0;

    const tick = () => {
      animId = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();
      const nowMs = Date.now();

      // Animate Boss & Plaza
      boss.position.y = 0.8 + Math.abs(Math.sin(t * 2.3)) * 0.25;
      boss.rotation.y = Math.sin(t * 0.8) * 0.35;
      centerRing.rotation.z = t * 0.5;
      forcefield.material.opacity = 0.22 + Math.sin(t * 4) * 0.08;

      // 1. Sync Remote Players from live Firestore `presenceRef`
      const activeIds = new Set();
      presenceRef.current.forEach((p) => {
        if (!isSpectator && p.studentId === user?.id) return;
        activeIds.add(p.studentId);

        const avKey = avatarFingerprint(p.avatar);
        let entry = remoteMap.get(p.studentId);

        if (!entry || entry.avatarKey !== avKey) {
          if (entry) {
            scene.remove(entry.group);
            entry.sprite?.material?.map?.dispose();
          }
          const group = createRobloxCharacter(p.avatar || {});
          group.position.set(Number(p.x) || 0, 0, Number(p.z) || 4);
          group.rotation.y = Number(p.rotY) || Math.PI;
          scene.add(group);

          const tex = createLabelSpriteTexture({
            nickname: p.nickname || p.name,
            classCode: p.classCode,
            bubbleText: '',
            emote: '',
            isLocal: false,
          });
          const sprite = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false })
          );
          sprite.scale.set(4.5, 1.95, 1);
          sprite.position.set(0, 4.4, 0);
          group.add(sprite);

          entry = {
            group,
            sprite,
            avatarKey: avKey,
            labelKey: '',
            targetX: Number(p.x) || 0,
            targetZ: Number(p.z) || 4,
            targetRotY: Number(p.rotY) || Math.PI,
            action: p.action || 'idle',
            lastEmoteAt: Number(p.emoteAt) || 0,
            data: p,
          };
          remoteMap.set(p.studentId, entry);
        }

        // Trigger sparkle burst when remote classmate sends a new emote!
        if (Number(p.emoteAt) > entry.lastEmoteAt) {
          entry.lastEmoteAt = Number(p.emoteAt);
          particles.push(
            ...spawnRobloxBurst(
              scene,
              entry.group.position.clone().add(new THREE.Vector3(0, 2.2, 0)),
              '#facc15',
              12
            )
          );
        }

        entry.targetX = Number(p.x) || 0;
        entry.targetZ = Number(p.z) || 4;
        entry.targetRotY = Number(p.rotY) || Math.PI;
        entry.action = p.action || 'idle';
        entry.data = p;

        // Smooth interpolation & animation
        const prevX = entry.group.position.x;
        const prevZ = entry.group.position.z;
        entry.group.position.x = THREE.MathUtils.lerp(prevX, entry.targetX, 0.14);
        entry.group.position.z = THREE.MathUtils.lerp(prevZ, entry.targetZ, 0.14);

        let rotDiff = entry.targetRotY - entry.group.rotation.y;
        while (rotDiff > Math.PI) rotDiff -= Math.PI * 2;
        while (rotDiff < -Math.PI) rotDiff += Math.PI * 2;
        entry.group.rotation.y += rotDiff * 0.16;

        const isGliding = Math.hypot(entry.targetX - prevX, entry.targetZ - prevZ) > 0.15;
        const animMode = isGliding ? 'walk' : entry.action;
        const attackP = animMode === 'attack' ? (t * 2.4) % 1 : 0;
        animateRobloxCharacter(entry.group, t + p.studentId.length * 0.3, animMode, attackP);

        // Update floating speech bubble / emote sprite only when text changes
        const bubbleActive = p.bubbleText && nowMs - (Number(p.bubbleAt) || 0) < 7000 ? p.bubbleText : '';
        const emoteActive = !bubbleActive && p.emote && nowMs - (Number(p.emoteAt) || 0) < 4500 ? p.emote : '';
        const nextLabelKey = `${p.nickname}|${p.classCode}|${bubbleActive}|${emoteActive}`;
        if (entry.labelKey !== nextLabelKey) {
          entry.labelKey = nextLabelKey;
          const oldMap = entry.sprite.material.map;
          entry.sprite.material.map = createLabelSpriteTexture({
            nickname: p.nickname || p.name,
            classCode: p.classCode,
            bubbleText: bubbleActive,
            emote: emoteActive,
            isLocal: false,
          });
          entry.sprite.material.needsUpdate = true;
          oldMap?.dispose();
        }
      });

      // Remove players who left the lobby
      for (const [sid, entry] of remoteMap.entries()) {
        if (!activeIds.has(sid)) {
          scene.remove(entry.group);
          entry.sprite?.material?.map?.dispose();
          remoteMap.delete(sid);
        }
      }

      // 2. Local Student Movement & Camera
      if (localChar) {
        let mx = 0;
        let mz = 0;
        if (keysRef.current.KeyW || keysRef.current.ArrowUp) mz -= 1;
        if (keysRef.current.KeyS || keysRef.current.ArrowDown) mz += 1;
        if (keysRef.current.KeyA || keysRef.current.ArrowLeft) mx -= 1;
        if (keysRef.current.KeyD || keysRef.current.ArrowRight) mx += 1;
        mx += touchMoveRef.current.x;
        mz += touchMoveRef.current.z;

        const moving = Math.hypot(mx, mz) > 0.05;
        if (moving) {
          const len = Math.hypot(mx, mz);
          const nx = mx / len;
          const nz = mz / len;
          const cos = Math.cos(camYaw);
          const sin = Math.sin(camYaw);
          const worldDX = nx * cos + nz * sin;
          const worldDZ = -nx * sin + nz * cos;

          const speed = 9.5;
          localChar.position.x = Math.max(-14.5, Math.min(14.5, localChar.position.x + worldDX * speed * dt));
          localChar.position.z = Math.max(-3.2, Math.min(14.0, localChar.position.z + worldDZ * speed * dt));

          const targetAngle = Math.atan2(worldDX, worldDZ);
          let diff = targetAngle - localChar.rotation.y;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          localChar.rotation.y += diff * 0.2;
        }

        if (jumpQueuedRef.current && grounded) {
          velY = 11.5;
          grounded = false;
          sound.jump();
        }
        jumpQueuedRef.current = false;

        velY -= 30 * dt;
        localChar.position.y += velY * dt;
        if (localChar.position.y <= 0) {
          localChar.position.y = 0;
          velY = 0;
          grounded = true;
        }

        // Determine local animation state
        if (localStateRef.current.actionTimer > 0) {
          localStateRef.current.actionTimer -= dt;
        }
        let localAnim = 'idle';
        if (!grounded) localAnim = 'jump';
        else if (localStateRef.current.actionTimer > 0) localAnim = localStateRef.current.action;
        else if (moving) localAnim = 'walk';

        const attackP = localAnim === 'attack' ? (t * 2.5) % 1 : 0;
        animateRobloxCharacter(localChar, t, localAnim, attackP);

        localStateRef.current.x = Number(localChar.position.x.toFixed(2));
        localStateRef.current.z = Number(localChar.position.z.toFixed(2));
        localStateRef.current.rotY = Number(localChar.rotation.y.toFixed(2));
        if (localStateRef.current.actionTimer <= 0) {
          localStateRef.current.action = localAnim;
        }

        // Update local floating nameplate / speech bubble
        const lbText =
          localStateRef.current.bubbleText && nowMs - localStateRef.current.bubbleAt < 7000
            ? localStateRef.current.bubbleText
            : '';
        const lbEmote =
          !lbText && localStateRef.current.emote && nowMs - localStateRef.current.emoteAt < 4500
            ? localStateRef.current.emote
            : '';
        const nextLocalKey = `${lbText}|${lbEmote}`;
        if (localLabelSprite && localLabelKey !== nextLocalKey) {
          localLabelKey = nextLocalKey;
          const oldMap = localLabelSprite.material.map;
          localLabelSprite.material.map = createLabelSpriteTexture({
            nickname: user.avatar?.nickname || user.fullName,
            classCode: user.classCode || user.className,
            bubbleText: lbText,
            emote: lbEmote,
            isLocal: true,
          });
          localLabelSprite.material.needsUpdate = true;
          oldMap?.dispose();
        }

        // Throttled Firestore presence sync (~300ms when moved or state changed)
        const distMoved = Math.hypot(
          localStateRef.current.x - lastSyncedPos.x,
          localStateRef.current.z - lastSyncedPos.z
        );
        if (
          nowMs - lastSyncMs > 300 &&
          (distMoved > 0.25 || localStateRef.current.action !== lastSyncedPos.action)
        ) {
          lastSyncMs = nowMs;
          lastSyncedPos = {
            x: localStateRef.current.x,
            z: localStateRef.current.z,
            action: localStateRef.current.action,
          };
          upsertRaidPresenceRealtime(raid.id, user, localStateRef.current).catch(() => {});
        }

        // Detect closest classmate within 4.2 units for 1-click social greeting!
        let closest = null;
        let closestDist = 4.2;
        for (const [, entry] of remoteMap.entries()) {
          const d = localChar.position.distanceTo(entry.group.position);
          if (d < closestDist) {
            closestDist = d;
            closest = entry.data;
          }
        }
        const closestId = closest?.studentId || null;
        if (closestId !== lastNearbyId) {
          lastNearbyId = closestId;
          setNearbyPlayer(closest);
        }

        // Third-person smooth follow camera
        const desiredCam = new THREE.Vector3(
          localChar.position.x + Math.sin(camYaw) * 11.5,
          localChar.position.y + 6.4,
          localChar.position.z + Math.cos(camYaw) * 11.5
        );
        camera.position.lerp(desiredCam, 0.12);
        camera.lookAt(localChar.position.x, localChar.position.y + 2.0, localChar.position.z - 2.2);
      } else {
        // Teacher Projector Spectator Camera: gentle cinematic panorama over the entire plaza!
        const angle = isDragging ? camYaw : Math.sin(t * 0.22) * 0.55 + camYaw;
        const desiredCam = new THREE.Vector3(Math.sin(angle) * 19, 11.5, 16.5 + Math.cos(angle) * 4);
        camera.position.lerp(desiredCam, 0.08);
        camera.lookAt(0, 2.2, -2.5);
      }

      // Animate particles
      particles = particles.filter((pt) => {
        pt.life -= dt * 1.4;
        pt.velocity.y -= 10 * dt;
        pt.mesh.position.addScaledVector(pt.velocity, dt);
        pt.mesh.scale.setScalar(Math.max(0.01, pt.life));
        if (pt.life <= 0) {
          scene.remove(pt.mesh);
          return false;
        }
        return true;
      });

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [raid?.id, raid?.bossColor, isSpectator, user?.id, height]);

  const onlinePlayers = useMemo(() => {
    const map = new Map();
    presenceList.forEach((p) => map.set(p.studentId, p));
    return [...map.values()];
  }, [presenceList]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
      {/* LEFT: INTERACTIVE 3D MULTIPLAYER PLAZA */}
      <div className="lg:col-span-8 relative rounded-3xl overflow-hidden border-2 border-sky-400/50 bg-slate-950 shadow-2xl">
        <div ref={mountRef} style={{ height }} className="w-full cursor-grab active:cursor-grabbing" />

        {/* Top Plaza Overlay Badge */}
        <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="px-3.5 py-1.5 rounded-full bg-slate-950/80 backdrop-blur border border-sky-400/40 text-sky-200 text-xs font-black flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            <span>
              {isSpectator
                ? '🎬 Màn Chiếu Sảnh Chờ 3D Trực Tiếp'
                : '🎮 Sảnh Chờ Chung 3D — Chạy nhảy & Trò chuyện cùng cả lớp!'}
            </span>
          </div>
          <div className="px-3 py-1.5 rounded-full bg-emerald-500/20 backdrop-blur border border-emerald-400/50 text-emerald-300 text-xs font-black flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" /> {onlinePlayers.length} nhân vật trong sảnh
          </div>
        </div>

        {/* Floating Action Notice */}
        {notice && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 px-4 py-2 rounded-2xl bg-yellow-400 text-slate-950 font-black text-xs shadow-xl border-2 border-white">
            {notice}
          </div>
        )}

        {/* Nearby Classmate Social Interaction Prompt */}
        {!isSpectator && nearbyPlayer && (
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex flex-wrap items-center justify-center gap-2 bg-slate-950/95 border-2 border-yellow-400 rounded-2xl px-4 py-2 shadow-2xl">
            <span className="text-xs font-extrabold text-white">
              🤝 Gần <strong className="text-yellow-300">{nearbyPlayer.nickname || nearbyPlayer.name}</strong> ({nearbyPlayer.classCode})
            </span>
            <button
              onClick={() => handleGreetNearby(nearbyPlayer)}
              className="blox-btn px-3 py-1.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-400 text-slate-950 font-black text-xs flex items-center gap-1 cursor-pointer"
            >
              <Hand className="w-3.5 h-3.5" /> Chào! (E)
            </button>
            <button
              onClick={() => handleChallengeDuel(nearbyPlayer)}
              className="blox-btn px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 text-white font-black text-xs flex items-center gap-1 cursor-pointer"
            >
              <Swords className="w-3.5 h-3.5" /> Đấu 1v1
            </button>
          </div>
        )}

        {/* Incoming 1v1 Duel Invitation Popup (Gói 7) */}
        {!isSpectator && incomingDuel && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 z-30 w-[92%] max-w-md rounded-2xl bg-gradient-to-r from-rose-900 to-indigo-900 border-2 border-yellow-400 p-3.5 shadow-2xl flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-black text-white">
              ⚔️ <span className="text-yellow-300">{incomingDuel.challengerName}</span> thách đấu 1v1 (5 câu tốc độ • +50 Xu)!
            </div>
            <div className="flex gap-1.5">
              <button
                onClick={() => {
                  setDuelQIdx(0);
                  setDuelScore(0);
                  setDuelCorrect(0);
                  setDuelFinishedLocal(false);
                  respondDuelChallengeRealtime(incomingDuel.id, true);
                }}
                className="px-3 py-1.5 rounded-lg bg-emerald-400 text-slate-950 font-black text-xs cursor-pointer"
              >
                Chấp nhận!
              </button>
              <button
                onClick={() => respondDuelChallengeRealtime(incomingDuel.id, false)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-300 font-bold text-xs cursor-pointer"
              >
                Từ chối
              </button>
            </div>
          </div>
        )}

        {/* Active 1v1 Speed Duel Overlay Modal */}
        {!isSpectator && activeDuel && activeDuel.status === 'active' && !duelFinishedLocal && duelQuestions[duelQIdx] && (
          <div className="absolute inset-0 z-30 bg-slate-950/90 backdrop-blur-sm p-4 flex items-center justify-center">
            <div className="w-full max-w-lg rounded-2xl bg-slate-900 border-2 border-rose-400 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-black">
                <span className="text-rose-300">
                  ⚔️ THÁCH ĐẤU 1v1 • Câu {duelQIdx + 1}/{duelQuestions.length}
                </span>
                <span className="text-yellow-300">Điểm em: {duelScore}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-800 text-white font-extrabold text-sm">
                {duelQuestions[duelQIdx].question}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {duelQuestions[duelQIdx].options.map((opt, oi) => (
                  <button
                    key={oi}
                    onClick={() => handleDuelAnswer(oi)}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-sky-600/35 border border-slate-600 text-left text-xs font-bold text-white cursor-pointer"
                  >
                    <strong>{['A', 'B', 'C', 'D'][oi]}.</strong> {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {!isSpectator && activeDuel && activeDuel.status === 'finished' && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 z-30 px-5 py-3 rounded-2xl bg-emerald-950/95 border-2 border-yellow-400 text-center text-xs font-black text-yellow-300 shadow-2xl">
            🏆 Kết quả 1v1: {activeDuel.winnerId === user?.id ? 'EM CHIẾN THẮNG (+50 Xu)!' : activeDuel.winnerId === 'draw' ? 'HÒA NHAU (+25 Xu)!' : 'Đối thủ nhanh hơn chút xíu — thử lại nhé!'}
          </div>
        )}

        {/* Bottom Controls (Student Interactive Mode Only) */}
        {!isSpectator && (
          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2 pointer-events-none">
            {/* Compact Touch D-Pad */}
            <div className="pointer-events-auto flex items-center gap-1 bg-slate-950/70 backdrop-blur p-1.5 rounded-2xl border border-white/15">
              <button
                onMouseDown={() => (touchMoveRef.current.x = -1)}
                onMouseUp={() => (touchMoveRef.current.x = 0)}
                onMouseLeave={() => (touchMoveRef.current.x = 0)}
                onTouchStart={() => (touchMoveRef.current.x = -1)}
                onTouchEnd={() => (touchMoveRef.current.x = 0)}
                className="w-8 h-8 rounded-lg bg-white/15 active:bg-sky-500 text-white font-black text-xs cursor-pointer"
              >
                ◀
              </button>
              <div className="flex flex-col gap-1">
                <button
                  onMouseDown={() => (touchMoveRef.current.z = -1)}
                  onMouseUp={() => (touchMoveRef.current.z = 0)}
                  onMouseLeave={() => (touchMoveRef.current.z = 0)}
                  onTouchStart={() => (touchMoveRef.current.z = -1)}
                  onTouchEnd={() => (touchMoveRef.current.z = 0)}
                  className="w-8 h-8 rounded-lg bg-white/15 active:bg-sky-500 text-white font-black text-xs cursor-pointer"
                >
                  ▲
                </button>
                <button
                  onMouseDown={() => (touchMoveRef.current.z = 1)}
                  onMouseUp={() => (touchMoveRef.current.z = 0)}
                  onMouseLeave={() => (touchMoveRef.current.z = 0)}
                  onTouchStart={() => (touchMoveRef.current.z = 1)}
                  onTouchEnd={() => (touchMoveRef.current.z = 0)}
                  className="w-8 h-8 rounded-lg bg-white/15 active:bg-sky-500 text-white font-black text-xs cursor-pointer"
                >
                  ▼
                </button>
              </div>
              <button
                onMouseDown={() => (touchMoveRef.current.x = 1)}
                onMouseUp={() => (touchMoveRef.current.x = 0)}
                onMouseLeave={() => (touchMoveRef.current.x = 0)}
                onTouchStart={() => (touchMoveRef.current.x = 1)}
                onTouchEnd={() => (touchMoveRef.current.x = 0)}
                className="w-8 h-8 rounded-lg bg-white/15 active:bg-sky-500 text-white font-black text-xs cursor-pointer"
              >
                ▶
              </button>
              <button
                onClick={() => (jumpQueuedRef.current = true)}
                className="ml-1 px-2.5 h-8 rounded-lg bg-amber-400 text-slate-950 font-black text-[11px] cursor-pointer"
              >
                NHẢY
              </button>
            </div>

            {/* 3D Emote Action Bar */}
            <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 bg-slate-950/75 backdrop-blur p-1.5 rounded-2xl border border-white/15">
              {EMOTE_ACTIONS.map((em) => (
                <button
                  key={em.id}
                  onClick={() => handleEmote(em)}
                  title={em.label}
                  className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-sky-500/35 border border-white/15 text-white font-bold text-xs flex items-center gap-1 transition cursor-pointer"
                >
                  <span>{em.emoji}</span>
                  <span className="hidden sm:inline">{em.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* RIGHT: REALTIME LOBBY CHAT & ONLINE CLASSMATES */}
      <div
        className="lg:col-span-4 rounded-3xl bg-slate-900/95 border-2 border-indigo-400/40 flex flex-col overflow-hidden"
        style={{ height }}
      >
        {/* Chat Header + Online Classmates Chips */}
        <div className="px-4 py-3 bg-slate-950/80 border-b border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-yellow-300 flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4 text-sky-400" /> Trò Chuyện Sảnh Chờ Live
            </h3>
            <span className="text-[11px] font-bold text-emerald-300">
              🟢 {onlinePlayers.length} online
            </span>
          </div>

          {onlinePlayers.length > 0 && (
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {onlinePlayers.map((p) => {
                const isMe = !isSpectator && p.studentId === user?.id;
                return (
                  <button
                    key={p.studentId}
                    type="button"
                    disabled={isMe || isSpectator}
                    onClick={() => {
                      sceneVfxRef.current?.walkNearPlayer(p.studentId);
                      showNotice(`🏃 Đã chạy lại gần ${p.nickname || p.name}!`);
                    }}
                    title={isMe ? 'Nhân vật của em' : 'Bấm để chạy lại gần bạn này'}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 border transition ${
                      isMe
                        ? 'bg-yellow-400/20 border-yellow-400/60 text-yellow-200'
                        : 'bg-slate-800 border-white/10 text-sky-200 hover:border-sky-400 cursor-pointer'
                    }`}
                  >
                    {isMe ? '⭐ ' : '🎮 '}
                    {p.nickname || p.name} ({p.classCode})
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Scrolling Chat Messages */}
        <div className="flex-1 p-3 space-y-2 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 text-xs px-4 space-y-2">
              <div className="text-3xl">💬</div>
              <div className="font-bold text-slate-200">
                Chưa có tin nhắn nào trong sảnh chờ!
              </div>
              <div>
                Hãy bấm các nút chat nhanh bên dưới hoặc gửi lời chào — bong bóng thoại sẽ nổi ngay trên đầu nhân vật 3D!
              </div>
            </div>
          ) : (
            messages.map((m) => {
              const isTeacherMsg = m.role === 'teacher';
              const isMine = !isSpectator && m.senderId === user?.id;
              return (
                <div
                  key={m.id}
                  className={`p-2.5 rounded-2xl text-xs border ${
                    isTeacherMsg
                      ? 'bg-amber-500/20 border-amber-400/60 text-amber-100'
                      : isMine
                      ? 'bg-sky-500/20 border-sky-400/50 text-white ml-4'
                      : 'bg-slate-800/90 border-white/10 text-slate-100 mr-4'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span
                      className={`font-black flex items-center gap-1 ${
                        isTeacherMsg ? 'text-yellow-300' : isMine ? 'text-sky-300' : 'text-emerald-300'
                      }`}
                    >
                      {isTeacherMsg && <Crown className="w-3.5 h-3.5" />}
                      {m.nickname || m.senderName}
                      {m.classCode && !isTeacherMsg && (
                        <span className="text-[10px] text-slate-400 font-bold">({m.classCode})</span>
                      )}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {m.createdAt
                        ? new Date(m.createdAt).toLocaleTimeString('vi-VN', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                        : ''}
                    </span>
                  </div>
                  <div className="font-semibold leading-snug break-words">{m.text}</div>
                </div>
              );
            })
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Kid-Friendly 1-Click Quick Chat Chips */}
        <div className="px-3 pt-2 pb-1 bg-slate-950/60 border-t border-white/10 flex gap-1.5 overflow-x-auto">
          {(isSpectator
            ? [
                { text: 'Cả lớp chuẩn bị vào trận nào! 🚀', emote: '🚀' },
                { text: '10 giây nữa bắt đầu Đấu Trùm nhé! ⏳', emote: '🔥' },
                { text: 'Nhân vật 3D lớp mình đẹp quá! 👏', emote: '🎉' },
              ]
            : QUICK_CHATS
          ).map((qc) => (
            <button
              key={qc.text}
              type="button"
              disabled={sending}
              onClick={() => handleSendChat(qc.text, qc.emote)}
              className="px-2.5 py-1 rounded-full bg-indigo-500/25 hover:bg-indigo-500/45 border border-indigo-400/40 text-indigo-100 text-[11px] font-bold whitespace-nowrap cursor-pointer shrink-0 transition"
            >
              {qc.text}
            </button>
          ))}
        </div>

        {/* Chat Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendChat();
          }}
          className="p-2.5 bg-slate-950/90 flex items-center gap-2"
        >
          <input
            type="text"
            maxLength={100}
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder={
              isSpectator
                ? 'Nhắn thông báo của thầy/cô tới cả lớp...'
                : 'Nhắn tin trò chuyện cùng các bạn...'
            }
            className="flex-1 px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-600 focus:border-sky-400 focus:outline-none text-white text-xs font-semibold"
          />
          <button
            type="submit"
            disabled={sending || !chatInput.trim()}
            className="p-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black cursor-pointer disabled:opacity-40"
            title="Gửi tin nhắn"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
