import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as THREE from 'three';
import {
  Heart,
  Coins,
  Swords,
  Volume2,
  VolumeX,
  ArrowLeft,
  Star,
  Sparkles,
  CheckCircle2,
  XCircle,
  BookOpen,
  Trophy,
  Compass,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import {
  animateRobloxCharacter,
  createCoinMesh,
  createRobloxCharacter,
  createRobloxMonster,
  createStudTexture,
  spawnRobloxBurst,
} from '../three/robloxModels';
import { sound } from '../utils/sound';
import { speech } from '../utils/speech';
import { getPetById } from '../data/shopCatalog';
import { consumePowerUpRealtime } from '../firebase/realtimeService';

// Shuffle helper
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Build level platforms for an Obby stage
function buildStageLayout(stage) {
  const platforms = [];
  const monstersPos = [];
  const coinsPos = [];

  // Start spawn island
  platforms.push({ x: 0, y: 0, z: 0, w: 12, d: 12, color: null, type: 'spawn' });

  const zOffsets = [-22, -46, -70, -96];
  stage.monsters.forEach((m, idx) => {
    const prevZ = idx === 0 ? 0 : zOffsets[idx - 1];
    const targetZ = zOffsets[idx];
    const bridgeCount = 3;
    const stepZ = (targetZ + 6 - (prevZ - 6)) / (bridgeCount + 1);

    // Stepping obby stones between arenas
    for (let b = 1; b <= bridgeCount; b++) {
      const bz = prevZ - 6 + stepZ * b;
      const bx = (b % 2 === 0 ? -1.4 : 1.4) * (idx % 2 === 0 ? 1 : -1);
      const by = b === 2 ? 0.65 : 0.25;
      platforms.push({
        x: bx,
        y: by,
        z: bz,
        w: 4.8,
        d: 4.2,
        type: 'step',
        gateIndex: idx - 1, // unlocked after defeating previous monster
      });
      coinsPos.push({ x: bx, y: by + 1.4, z: bz });
    }

    // Monster battle arena platform
    const isBoss = idx === stage.monsters.length - 1;
    platforms.push({
      x: 0,
      y: 0,
      z: targetZ,
      w: isBoss ? 16 : 13,
      d: isBoss ? 16 : 13,
      type: isBoss ? 'boss' : 'arena',
      arenaIndex: idx,
    });

    monstersPos.push({
      ...m,
      index: idx,
      x: 0,
      y: 0,
      z: targetZ - (isBoss ? 2.5 : 1.8),
      arenaZ: targetZ,
      currentHp: m.hp,
      defeated: false,
    });
  });

  return { platforms, monstersPos, coinsPos };
}

export default function RobloxGame3D({ user, stage, questions, onComplete, onExit }) {
  const mountRef = useRef(null);
  const startTimeRef = useRef(Date.now());

  const [muted, setMuted] = useState(sound.muted);
  const [hearts, setHearts] = useState(5);
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);
  const [xp, setXp] = useState(0);
  const [combo, setCombo] = useState(0);
  const [nearbyMonsterIdx, setNearbyMonsterIdx] = useState(null);
  const [activeBattleIdx, setActiveBattleIdx] = useState(null);
  const [monstersState, setMonstersState] = useState(() =>
    stage.monsters.map((m, i) => ({ ...m, index: i, currentHp: m.hp, defeated: false }))
  );

  // Question pool for this stage:
  // - Lesson stage: prioritize exact lessonId -> same subject+grade+topic -> same subject+grade
  // - Advanced stage: prioritize advanced/hard questions of same subject+grade -> medium of same subject+grade
  const questionPool = useMemo(() => {
    const subj = stage.subject || 'tin-hoc';
    const sameSubjGrade = questions.filter(
      (q) => (q.subject || 'tin-hoc') === subj && Number(q.grade) === Number(stage.grade)
    );
    const sameSubjOther = questions.filter(
      (q) => (q.subject || 'tin-hoc') === subj && Number(q.grade) !== Number(stage.grade)
    );

    if (stage.mode === 'advanced') {
      const adv = sameSubjGrade.filter((q) => q.isAdvanced || q.difficulty === 'Khó');
      const med = sameSubjGrade.filter((q) => !q.isAdvanced && q.difficulty !== 'Khó');
      return [...shuffle(adv), ...shuffle(med), ...shuffle(sameSubjOther)];
    }

    const exactLesson = sameSubjGrade.filter((q) => q.lessonId === stage.lessonId);
    const sameTopic = sameSubjGrade.filter(
      (q) => q.lessonId !== stage.lessonId && q.topic === stage.topic
    );
    const restGrade = sameSubjGrade.filter(
      (q) => q.lessonId !== stage.lessonId && q.topic !== stage.topic
    );
    return [...shuffle(exactLesson), ...shuffle(sameTopic), ...shuffle(restGrade), ...shuffle(sameSubjOther)];
  }, [questions, stage.id, stage.subject, stage.grade, stage.lessonId, stage.topic, stage.mode]);

  const qCursorRef = useRef(0);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [feedback, setFeedback] = useState(null); // { correct, explanation, damage, points }
  const [answersLog, setAnswersLog] = useState([]);
  const [stageVictory, setStageVictory] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [savingResult, setSavingResult] = useState(false);
  const [floatingNotice, setFloatingNotice] = useState(null);

  // Voice TTS (Vietnamese) + Power-Ups + Pet Perks
  const equippedPet = useMemo(() => getPetById(user?.avatar?.pet), [user?.avatar?.pet]);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [freeHintsLeft, setFreeHintsLeft] = useState(() => equippedPet?.freeHint || 0);
  const [freeShieldsLeft, setFreeShieldsLeft] = useState(() => equippedPet?.freeShield || 0);
  const [eliminatedOptions, setEliminatedOptions] = useState([]);
  const [shieldActive, setShieldActive] = useState(false);
  const [doubleScoreActive, setDoubleScoreActive] = useState(false);
  const [powerBusy, setPowerBusy] = useState(false);

  // Stop speech cleanly on unmount
  useEffect(() => {
    return () => speech.stop();
  }, []);

  // Auto-read question aloud when enabled (helpful for Grade 3)
  useEffect(() => {
    if (activeBattleIdx !== null && currentQuestion && autoSpeak && !stageVictory && !gameOver) {
      setIsSpeaking(true);
      speech.speakQuestion(currentQuestion, () => setIsSpeaking(false));
    }
  }, [activeBattleIdx, currentQuestion?.id, autoSpeak, stageVictory, gameOver]);

  const handleReadAloud = () => {
    if (!currentQuestion) return;
    if (isSpeaking) {
      speech.stop();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    const ok = speech.speakQuestion(currentQuestion, () => setIsSpeaking(false));
    if (!ok) {
      setIsSpeaking(false);
      showNotice('Trình duyệt hiện tại chưa hỗ trợ giọng đọc tự động.');
    }
  };

  const consumables = user?.inventory?.consumables || {};

  const handleUseHint5050 = async () => {
    if (powerBusy || !currentQuestion || selectedOpt !== null || eliminatedOptions.length > 0) return;
    const bagQty = Number(consumables.hint5050) || 0;
    if (freeHintsLeft <= 0 && bagQty <= 0) {
      showNotice('Hết Bóng đèn 50/50! Hãy ghé Cửa hàng 3D để mua thêm nhé.');
      return;
    }
    setPowerBusy(true);
    try {
      if (freeHintsLeft > 0) {
        setFreeHintsLeft((n) => n - 1);
      } else {
        const ok = await consumePowerUpRealtime(user, 'hint5050');
        if (!ok) return;
      }
      const wrongIndices = currentQuestion.options
        .map((_, idx) => idx)
        .filter((idx) => idx !== currentQuestion.correctIndex);
      const removed = shuffle(wrongIndices).slice(0, 2);
      setEliminatedOptions(removed);
      sound.coin();
      showNotice('💡 Bóng đèn 50/50 đã loại bỏ 2 đáp án sai!');
    } finally {
      setPowerBusy(false);
    }
  };

  const handleUseShield = async () => {
    if (powerBusy || shieldActive || selectedOpt !== null) return;
    const bagQty = Number(consumables.shield) || 0;
    if (freeShieldsLeft <= 0 && bagQty <= 0) {
      showNotice('Hết Khiên Bảo Vệ! Hãy ghé Cửa hàng 3D để mua thêm nhé.');
      return;
    }
    setPowerBusy(true);
    try {
      if (freeShieldsLeft > 0) {
        setFreeShieldsLeft((n) => n - 1);
      } else {
        const ok = await consumePowerUpRealtime(user, 'shield');
        if (!ok) return;
      }
      setShieldActive(true);
      sound.coin();
      showNotice('🛡️ Đã bật Khiên Bảo Vệ! Chặn 1 đòn phản công của Quái!');
    } finally {
      setPowerBusy(false);
    }
  };

  const handleUseHeal = async () => {
    if (powerBusy || hearts >= 5) return;
    const bagQty = Number(consumables.heal) || 0;
    if (bagQty <= 0) {
      showNotice('Hết Thuốc Hồi Tim! Hãy ghé Cửa hàng 3D để mua thêm nhé.');
      return;
    }
    setPowerBusy(true);
    try {
      const ok = await consumePowerUpRealtime(user, 'heal');
      if (!ok) return;
      setHearts((h) => Math.min(5, h + 2));
      sound.victory();
      showNotice('❤️ Đã hồi thêm +2 tim!');
    } finally {
      setPowerBusy(false);
    }
  };

  const handleUseDoubleScore = async () => {
    if (powerBusy || doubleScoreActive) return;
    const bagQty = Number(consumables.doubleScore) || 0;
    if (bagQty <= 0) {
      showNotice('Hết Ngôi Sao x2 Điểm! Hãy ghé Cửa hàng 3D để mua thêm nhé.');
      return;
    }
    setPowerBusy(true);
    try {
      const ok = await consumePowerUpRealtime(user, 'doubleScore');
      if (!ok) return;
      setDoubleScoreActive(true);
      sound.victory();
      showNotice('⚡ Kích hoạt x2 ĐIỂM THƯỞNG cho cả trận đấu!');
    } finally {
      setPowerBusy(false);
    }
  };

  // Refs synced into the Three.js loop
  const keysRef = useRef({});
  const touchMoveRef = useRef({ x: 0, z: 0 });
  const jumpQueuedRef = useRef(false);
  const activeBattleRef = useRef(null);
  const monstersStateRef = useRef(monstersState);
  const playerAttackTimerRef = useRef(0);
  const stageVictoryRef = useRef(false);
  const autoWalkTargetRef = useRef(null);
  const sceneHooksRef = useRef(null);

  activeBattleRef.current = activeBattleIdx;
  monstersStateRef.current = monstersState;
  stageVictoryRef.current = stageVictory;

  const showNotice = (text) => {
    setFloatingNotice(text);
    setTimeout(() => {
      setFloatingNotice((prev) => (prev === text ? null : prev));
    }, 2400);
  };

  const nextQuestion = () => {
    if (!questionPool.length) return null;
    const q = questionPool[qCursorRef.current % questionPool.length];
    qCursorRef.current += 1;
    return q;
  };

  const startBattle = (idx) => {
    if (idx === null || idx === undefined) return;
    const m = monstersStateRef.current[idx];
    if (!m || m.defeated) return;
    autoWalkTargetRef.current = null;
    sound.click();
    setActiveBattleIdx(idx);
    setSelectedOpt(null);
    setFeedback(null);
    setEliminatedOptions([]);
    setCurrentQuestion(nextQuestion());
  };

  // Keyboard listener
  useEffect(() => {
    const down = (e) => {
      keysRef.current[e.code] = true;
      if (e.code === 'Space' && activeBattleRef.current === null) {
        jumpQueuedRef.current = true;
      }
      if ((e.code === 'KeyF' || e.code === 'Enter') && activeBattleRef.current === null) {
        if (nearbyMonsterIdx !== null) {
          startBattle(nearbyMonsterIdx);
        }
      }
    };
    const up = (e) => {
      keysRef.current[e.code] = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [nearbyMonsterIdx]);

  // Main Three.js 3D Roblox World Engine
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const layout = buildStageLayout(stage);
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(stage.skyColor || '#5ec8ff');
    scene.fog = new THREE.Fog(stage.fogColor || '#bfe9ff', 38, 130);

    const camera = new THREE.PerspectiveCamera(56, width / height, 0.1, 220);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const isDayTheme = stage.theme === 'grass' || stage.theme === 'garden';
    const hemi = new THREE.HemisphereLight('#ffffff', '#334155', isDayTheme ? 1.15 : 0.9);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight('#fffbeb', 1.25);
    sun.position.set(22, 42, 24);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    scene.add(sun);

    if (!isDayTheme) {
      const accentLight = new THREE.PointLight(stage.accentColor || '#38bdf8', 2.2, 65);
      accentLight.position.set(0, 12, -45);
      scene.add(accentLight);
    }

    // Theme Colors
    const mainPlatformColor =
      stage.theme === 'grass'
        ? '#22c55e'
        : stage.theme === 'garden'
        ? '#10b981'
        : stage.theme === 'workshop'
        ? '#334155'
        : stage.theme === 'gold'
        ? '#3b0764'
        : stage.theme === 'cyber'
        ? '#1e293b'
        : '#44403c';
    const stepColors =
      stage.theme === 'grass'
        ? ['#facc15', '#38bdf8', '#fb7185']
        : stage.theme === 'garden'
        ? ['#f472b6', '#fbbf24', '#34d399']
        : stage.theme === 'workshop'
        ? ['#f59e0b', '#38bdf8', '#fb923c']
        : stage.theme === 'gold'
        ? ['#facc15', '#c084fc', '#fb7185']
        : stage.theme === 'cyber'
        ? ['#06b6d4', '#a855f7', '#ec4899']
        : ['#f97316', '#ef4444', '#eab308'];

    // Build Platforms + Colliders
    const colliders = [];
    layout.platforms.forEach((p, idx) => {
      const col =
        p.type === 'step'
          ? stepColors[idx % stepColors.length]
          : p.type === 'boss'
          ? stage.theme === 'grass' || stage.theme === 'garden'
            ? '#16a34a'
            : stage.theme === 'gold'
            ? '#7e22ce'
            : stage.theme === 'cyber' || stage.theme === 'workshop'
            ? '#312e81'
            : '#7f1d1d'
          : mainPlatformColor;

      const geo = new THREE.BoxGeometry(p.w, 1.4, p.d);
      const topMat = new THREE.MeshStandardMaterial({
        map: createStudTexture(col, Math.max(2, Math.round(p.w / 2)), Math.max(2, Math.round(p.d / 2))),
        roughness: 0.35,
        metalness: 0.08,
      });
      const sideMat = new THREE.MeshStandardMaterial({
        color: isDayTheme ? '#92400e' : '#0f172a',
        roughness: 0.6,
      });
      const mesh = new THREE.Mesh(geo, [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
      mesh.position.set(p.x, p.y - 0.7, p.z);
      mesh.receiveShadow = true;
      mesh.castShadow = true;
      scene.add(mesh);

      // Neon border trim for Cyber, Workshop, Gold & Lava arenas
      if (p.type !== 'step' && !isDayTheme) {
        const trimGeo = new THREE.BoxGeometry(p.w + 0.25, 0.22, p.d + 0.25);
        const trimMat = new THREE.MeshStandardMaterial({
          color: stage.accentColor,
          emissive: stage.accentColor,
          emissiveIntensity: 0.65,
        });
        const trim = new THREE.Mesh(trimGeo, trimMat);
        trim.position.set(p.x, p.y - 0.08, p.z);
        scene.add(trim);
      }

      // Decorative corner props on each arena
      if (p.type === 'spawn' || p.type === 'arena' || p.type === 'boss') {
        const corners = [
          [p.x - p.w / 2 + 1.1, p.z - p.d / 2 + 1.1],
          [p.x + p.w / 2 - 1.1, p.z - p.d / 2 + 1.1],
          [p.x - p.w / 2 + 1.1, p.z + p.d / 2 - 1.1],
          [p.x + p.w / 2 - 1.1, p.z + p.d / 2 - 1.1],
        ];
        corners.forEach(([cx, cz], ci) => {
          if (isDayTheme) {
            if (ci < 2) {
              // Blocky Roblox Tree / Garden Flower Tree
              const trunk = new THREE.Mesh(
                new THREE.BoxGeometry(0.65, 2.2, 0.65),
                new THREE.MeshStandardMaterial({ color: '#78350f' })
              );
              trunk.position.set(cx, p.y + 1.1, cz);
              const leaves = new THREE.Mesh(
                new THREE.BoxGeometry(2.1, 1.8, 2.1),
                new THREE.MeshStandardMaterial({
                  map: createStudTexture(stage.theme === 'garden' ? '#ec4899' : '#15803d', 2, 2),
                })
              );
              leaves.position.set(cx, p.y + 2.7, cz);
              scene.add(trunk, leaves);
            }
          } else {
            // Glowing Roblox Neon/Lava Pillar
            const pillar = new THREE.Mesh(
              new THREE.BoxGeometry(0.8, 3.2, 0.8),
              new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.4 })
            );
            pillar.position.set(cx, p.y + 1.6, cz);
            const orb = new THREE.Mesh(
              new THREE.OctahedronGeometry(0.45, 0),
              new THREE.MeshStandardMaterial({
                color: stage.accentColor,
                emissive: stage.accentColor,
                emissiveIntensity: 0.8,
              })
            );
            orb.position.set(cx, p.y + 3.6, cz);
            scene.add(pillar, orb);
          }
        });
      }

      colliders.push({
        minX: p.x - p.w / 2,
        maxX: p.x + p.w / 2,
        minZ: p.z - p.d / 2,
        maxZ: p.z + p.d / 2,
        topY: p.y,
      });
    });

    // Fluffy blocky Roblox clouds in the sky
    const clouds = [];
    for (let i = 0; i < 16; i++) {
      const cloud = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: isDayTheme ? '#ffffff' : stage.theme === 'cyber' ? '#38bdf8' : stage.theme === 'gold' ? '#facc15' : '#fb923c',
        transparent: true,
        opacity: isDayTheme ? 0.92 : 0.25,
      });
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(5, 1.5, 3), mat);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(3, 1.4, 2.6), mat);
      b2.position.set(1.2, 0.9, 0);
      cloud.add(b1, b2);
      cloud.position.set((Math.random() - 0.5) * 90, 14 + Math.random() * 10, 10 - Math.random() * 130);
      scene.add(cloud);
      clouds.push(cloud);
    }

    // Collectible Spinning Coins
    const coinObjects = layout.coinsPos.map((c) => {
      const mesh = createCoinMesh();
      mesh.position.set(c.x, c.y, c.z);
      scene.add(mesh);
      return { mesh, collected: false, basePos: new THREE.Vector3(c.x, c.y, c.z) };
    });

    // Monsters & Neon Barriers (barrier blocks advancing past an undefeated monster)
    const monsterMeshes = [];
    const barriers = [];
    layout.monstersPos.forEach((m, idx) => {
      const mesh = createRobloxMonster(m);
      mesh.position.set(m.x, m.y, m.z);
      scene.add(mesh);

      // Glowing battle ring on floor around monster
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(2.1, 2.55, 24),
        new THREE.MeshBasicMaterial({
          color: m.accentColor || '#facc15',
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.75,
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(m.x, 0.05, m.z);
      scene.add(ring);

      monsterMeshes.push({ mesh, ring, config: m, basePos: new THREE.Vector3(m.x, m.y, m.z), hurtTimer: 0 });

      // Barrier behind non-boss monsters
      if (idx < layout.monstersPos.length - 1) {
        const barrier = new THREE.Mesh(
          new THREE.BoxGeometry(10, 3.6, 0.35),
          new THREE.MeshStandardMaterial({
            color: '#f43f5e',
            emissive: '#e11d48',
            emissiveIntensity: 0.65,
            transparent: true,
            opacity: 0.45,
          })
        );
        barrier.position.set(0, 1.8, m.arenaZ - 6.3);
        scene.add(barrier);
        barriers.push({ mesh: barrier, z: m.arenaZ - 6.3, index: idx });
      }
    });

    // Player Roblox Character!
    const player = createRobloxCharacter(user?.avatar || {});
    player.position.set(0, 0.2, 2);
    player.rotation.y = Math.PI; // face forward (-Z)
    scene.add(player);

    // Active particles & beams
    let particles = [];
    let beams = [];

    // Expose VFX hooks for battle modal
    sceneHooksRef.current = {
      triggerPlayerAttack: (monsterIdx, killed) => {
        playerAttackTimerRef.current = 0.55;
        const target = monsterMeshes[monsterIdx];
        if (!target) return;
        target.hurtTimer = 0.55;

        // Shoot glowing energy beam from player to monster
        const start = player.position.clone().add(new THREE.Vector3(0, 1.8, 0));
        const end = target.mesh.position.clone().add(new THREE.Vector3(0, 1.5, 0));
        const dist = start.distanceTo(end);
        const beam = new THREE.Mesh(
          new THREE.CylinderGeometry(0.16, 0.28, Math.max(1, dist), 8),
          new THREE.MeshBasicMaterial({ color: '#38bdf8' })
        );
        beam.position.copy(start).lerp(end, 0.5);
        beam.lookAt(end);
        beam.rotateX(Math.PI / 2);
        scene.add(beam);
        beams.push({ mesh: beam, life: 0.35 });

        particles.push(
          ...spawnRobloxBurst(scene, target.mesh.position, target.config.color, killed ? 38 : 16)
        );
        if (killed) {
          target.mesh.visible = false;
          target.ring.visible = false;
          const bar = barriers.find((b) => b.index === monsterIdx);
          if (bar) {
            particles.push(...spawnRobloxBurst(scene, bar.mesh.position, '#f43f5e', 18));
            bar.mesh.visible = false;
          }
        }
      },
      triggerMonsterCounter: (monsterIdx) => {
        const target = monsterMeshes[monsterIdx];
        if (target) {
          particles.push(...spawnRobloxBurst(scene, player.position, '#ef4444', 14));
        }
      },
      walkToNextMonster: () => {
        const nextIdx = monstersStateRef.current.findIndex((m) => !m.defeated);
        if (nextIdx >= 0 && monsterMeshes[nextIdx]) {
          autoWalkTargetRef.current = monsterMeshes[nextIdx].basePos.clone().add(new THREE.Vector3(0, 0, 3.6));
          // Teleport gently onto that arena edge if far away across gaps so little kids never get stuck!
          const targetZ = monsterMeshes[nextIdx].config.arenaZ + 4.8;
          if (Math.abs(player.position.z - targetZ) > 9) {
            player.position.set(0, 1.2, targetZ);
            playerVelY = 0;
          }
        }
      },
    };

    // Camera orbit via mouse drag
    let camYaw = 0;
    let isDragging = false;
    let prevX = 0;
    const dom = renderer.domElement;
    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      camYaw -= (e.clientX - prevX) * 0.0065;
      prevX = e.clientX;
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    dom.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Physics state
    let playerVelY = 0;
    let grounded = true;
    let checkpointPos = new THREE.Vector3(0, 0.5, 2);
    let lastNearby = null;

    const clock = new THREE.Clock();
    let animId = 0;

    const tick = () => {
      animId = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      // Rotate camera with Q / E
      if (keysRef.current.KeyQ) camYaw += 2.0 * dt;
      if (keysRef.current.KeyE) camYaw -= 2.0 * dt;

      // Movement input (paused while answering question modal)
      let moveX = 0;
      let moveZ = 0;
      const inBattle = activeBattleRef.current !== null;

      if (!inBattle && !stageVictoryRef.current) {
        if (keysRef.current.KeyW || keysRef.current.ArrowUp) moveZ -= 1;
        if (keysRef.current.KeyS || keysRef.current.ArrowDown) moveZ += 1;
        if (keysRef.current.KeyA || keysRef.current.ArrowLeft) moveX -= 1;
        if (keysRef.current.KeyD || keysRef.current.ArrowRight) moveX += 1;

        moveX += touchMoveRef.current.x;
        moveZ += touchMoveRef.current.z;

        if (moveX !== 0 || moveZ !== 0) {
          autoWalkTargetRef.current = null;
        } else if (autoWalkTargetRef.current) {
          const dir = autoWalkTargetRef.current.clone().sub(player.position);
          dir.y = 0;
          if (dir.length() < 0.8) {
            autoWalkTargetRef.current = null;
          } else {
            dir.normalize();
            moveX = dir.x;
            moveZ = dir.z;
          }
        }
      }

      const speed = 11.5;
      const moving = Math.hypot(moveX, moveZ) > 0.05;

      if (moving) {
        const len = Math.hypot(moveX, moveZ);
        const nx = moveX / len;
        const nz = moveZ / len;
        // Transform input by camera yaw
        const cos = Math.cos(camYaw);
        const sin = Math.sin(camYaw);
        const worldDX = nx * cos + nz * sin;
        const worldDZ = -nx * sin + nz * cos;

        const nextX = player.position.x + worldDX * speed * dt;
        const nextZ = player.position.z + worldDZ * speed * dt;

        // Check undefeated monster barriers
        let blocked = false;
        for (const bar of barriers) {
          const mState = monstersStateRef.current[bar.index];
          if (mState && !mState.defeated && nextZ < bar.z + 0.65) {
            blocked = true;
            break;
          }
        }

        player.position.x = nextX;
        if (!blocked) player.position.z = nextZ;

        // Smoothly rotate character to face walking direction
        const targetAngle = Math.atan2(worldDX, worldDZ);
        let diff = targetAngle - player.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        player.rotation.y += diff * 0.18;
      }

      // Jumping & Gravity
      if (jumpQueuedRef.current && grounded && !inBattle) {
        playerVelY = 12.6;
        grounded = false;
        sound.jump();
      }
      jumpQueuedRef.current = false;

      playerVelY -= 32 * dt;
      player.position.y += playerVelY * dt;

      // Platform ground collision
      grounded = false;
      for (const c of colliders) {
        const pad = 0.45;
        if (
          player.position.x >= c.minX - pad &&
          player.position.x <= c.maxX + pad &&
          player.position.z >= c.minZ - pad &&
          player.position.z <= c.maxZ + pad
        ) {
          if (player.position.y <= c.topY + 0.15 && player.position.y >= c.topY - 1.3 && playerVelY <= 0) {
            player.position.y = c.topY;
            playerVelY = 0;
            grounded = true;
            // Update checkpoint on main arenas
            if (c.maxX - c.minX >= 10) {
              checkpointPos.set(0, c.topY + 0.5, (c.minZ + c.maxZ) / 2 + 3.2);
            }
            break;
          }
        }
      }

      // Safe respawn if falling off obby!
      if (player.position.y < -8) {
        player.position.copy(checkpointPos);
        playerVelY = 0;
        sound.jump();
      }

      // Collect Coins
      coinObjects.forEach((cObj) => {
        if (cObj.collected) return;
        cObj.mesh.rotation.y = t * 3.2;
        cObj.mesh.position.y = cObj.basePos.y + Math.sin(t * 4 + cObj.basePos.z) * 0.18;
        if (player.position.distanceTo(cObj.mesh.position) < 1.65) {
          cObj.collected = true;
          cObj.mesh.visible = false;
          sound.coin();
          particles.push(...spawnRobloxBurst(scene, cObj.mesh.position, '#facc15', 8));
          setCoins((prev) => prev + 10);
          setScore((prev) => prev + 25);
        }
      });

      // Animate Monsters & Check Battle Proximity
      let foundNearby = null;
      monsterMeshes.forEach((mObj, idx) => {
        const st = monstersStateRef.current[idx];
        if (!st || st.defeated) return;

        // Idle bobbing & facing player
        mObj.mesh.position.y = mObj.basePos.y + Math.abs(Math.sin(t * 2.8 + idx)) * 0.22;
        mObj.ring.rotation.z = t * 1.2;

        // Hurt shake animation
        if (mObj.hurtTimer > 0) {
          mObj.hurtTimer -= dt;
          mObj.mesh.position.x = mObj.basePos.x + Math.sin(t * 60) * 0.25;
        } else {
          mObj.mesh.position.x = mObj.basePos.x;
        }

        const dist = player.position.distanceTo(mObj.basePos);
        if (dist < 6.4) {
          foundNearby = idx;
          if (inBattle && activeBattleRef.current === idx) {
            // Face each other dramatically!
            const angleToMonster = Math.atan2(
              mObj.basePos.x - player.position.x,
              mObj.basePos.z - player.position.z
            );
            player.rotation.y = angleToMonster;
          }
        }
      });

      if (foundNearby !== lastNearby) {
        lastNearby = foundNearby;
        setNearbyMonsterIdx(foundNearby);
      }

      // Animate Player Character
      if (stageVictoryRef.current) {
        animateRobloxCharacter(player, t, 'celebrate');
      } else if (playerAttackTimerRef.current > 0) {
        playerAttackTimerRef.current -= dt;
        const p = 1 - Math.max(0, playerAttackTimerRef.current) / 0.55;
        animateRobloxCharacter(player, t, 'attack', p);
      } else if (!grounded) {
        animateRobloxCharacter(player, t, 'jump');
      } else if (moving) {
        animateRobloxCharacter(player, t, 'walk');
      } else {
        animateRobloxCharacter(player, t, 'idle');
      }

      // Animate clouds
      clouds.forEach((cl, i) => {
        cl.position.x += (0.4 + (i % 3) * 0.15) * dt;
        if (cl.position.x > 52) cl.position.x = -52;
      });

      // Animate particles
      particles = particles.filter((pt) => {
        pt.life -= dt * 1.4;
        pt.velocity.y -= 14 * dt;
        pt.mesh.position.addScaledVector(pt.velocity, dt);
        pt.mesh.rotation.x += 5 * dt;
        pt.mesh.rotation.y += 4 * dt;
        pt.mesh.scale.setScalar(Math.max(0.01, pt.life));
        if (pt.life <= 0) {
          scene.remove(pt.mesh);
          return false;
        }
        return true;
      });

      // Animate laser beams
      beams = beams.filter((b) => {
        b.life -= dt;
        b.mesh.scale.set(b.life * 3, 1, b.life * 3);
        if (b.life <= 0) {
          scene.remove(b.mesh);
          return false;
        }
        return true;
      });

      // Third-person smooth Roblox follow camera
      const camDist = inBattle ? 9.5 : 11.2;
      const camHeight = inBattle ? 4.8 : 6.2;
      const desiredCamPos = new THREE.Vector3(
        player.position.x + Math.sin(camYaw) * camDist + (inBattle ? 2.6 : 0),
        player.position.y + camHeight,
        player.position.z + Math.cos(camYaw) * camDist
      );
      camera.position.lerp(desiredCamPos, 0.12);
      const lookTarget = new THREE.Vector3(
        player.position.x,
        player.position.y + 2.0,
        player.position.z - (inBattle ? 2.5 : 1.0)
      );
      camera.lookAt(lookTarget);

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [stage.id]);

  // Handle Answer Selection in Monster Battle
  const handleSelectAnswer = (optIdx) => {
    if (selectedOpt !== null || !currentQuestion || activeBattleIdx === null) return;
    speech.stop();
    setIsSpeaking(false);
    setSelectedOpt(optIdx);

    const isCorrect = optIdx === currentQuestion.correctIndex;
    const monster = monstersState[activeBattleIdx];
    const logEntry = {
      questionId: currentQuestion.id,
      subject: currentQuestion.subject || stage.subject || 'tin-hoc',
      topic: currentQuestion.topic,
      correct: isCorrect,
    };
    const nextLog = [...answersLog, logEntry];
    setAnswersLog(nextLog);

    if (isCorrect) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      const damagePerHit = Math.ceil(monster.hp / (monster.questionsCount || 1));
      const newHp = Math.max(0, monster.currentHp - damagePerHit);
      const killed = newHp <= 0;
      const rawPts = (currentQuestion.points || 100) + (nextCombo - 1) * 20;
      const pts = doubleScoreActive ? rawPts * 2 : rawPts;

      sound.attack();
      setTimeout(() => (killed ? sound.monsterDefeat() : sound.correct()), 120);
      sceneHooksRef.current?.triggerPlayerAttack(activeBattleIdx, killed);

      setScore((s) => s + pts);
      if (killed) {
        setCoins((c) => c + (monster.rewardCoins || 50));
        setXp((x) => x + (monster.rewardXp || 60));
      }

      const updatedMonsters = monstersState.map((m, i) =>
        i === activeBattleIdx ? { ...m, currentHp: newHp, defeated: killed } : m
      );
      setMonstersState(updatedMonsters);

      setFeedback({
        correct: true,
        killed,
        damage: damagePerHit,
        points: pts,
        explanation: currentQuestion.explanation,
        rewardCoins: killed ? monster.rewardCoins : 0,
        rewardXp: killed ? monster.rewardXp : 0,
      });

      // Check if all monsters in stage are defeated!
      const allDefeated = updatedMonsters.every((m) => m.defeated);
      if (allDefeated) {
        setTimeout(() => {
          finishStage(true, nextLog, score + pts, coins + (monster.rewardCoins || 50), xp + (monster.rewardXp || 60), updatedMonsters.length);
        }, 1600);
      }
    } else {
      setCombo(0);
      if (shieldActive) {
        setShieldActive(false);
        sound.coin();
        setFeedback({
          correct: false,
          killed: false,
          shieldBlocked: true,
          explanation: currentQuestion.explanation,
          correctOption: currentQuestion.options[currentQuestion.correctIndex],
        });
      } else {
        sound.wrong();
        sceneHooksRef.current?.triggerMonsterCounter(activeBattleIdx);
        const nextHearts = Math.max(0, hearts - 1);
        setHearts(nextHearts);

        setFeedback({
          correct: false,
          killed: false,
          shieldBlocked: false,
          explanation: currentQuestion.explanation,
          correctOption: currentQuestion.options[currentQuestion.correctIndex],
        });

        if (nextHearts <= 0) {
          setTimeout(() => {
            setActiveBattleIdx(null);
            setGameOver(true);
          }, 2000);
        }
      }
    }
  };

  const handleContinueAfterFeedback = () => {
    if (!feedback) return;
    speech.stop();
    setIsSpeaking(false);
    setEliminatedOptions([]);
    if (feedback.killed) {
      setActiveBattleIdx(null);
      setFeedback(null);
      setSelectedOpt(null);
      showNotice('Cổng năng lượng đã mở! Hãy chạy tiếp tới Quái vật tiếp theo!');
    } else {
      setSelectedOpt(null);
      setFeedback(null);
      setCurrentQuestion(nextQuestion());
    }
  };

  const finishStage = async (completed, finalLog, finalScore, finalCoins, finalXp, defeatedCount) => {
    setActiveBattleIdx(null);
    setStageVictory(completed);
    if (completed) sound.victory();

    const totalQ = finalLog.length;
    const correctCount = finalLog.filter((a) => a.correct).length;
    const acc = totalQ > 0 ? correctCount / totalQ : 0;
    const stars = completed ? (acc >= 0.85 ? 3 : acc >= 0.6 ? 2 : 1) : defeatedCount >= 2 ? 1 : 0;
    const durationSeconds = Math.max(5, Math.round((Date.now() - startTimeRef.current) / 1000));

    setSavingResult(true);
    try {
      await onComplete({
        studentId: user.id,
        stageId: stage.id,
        score: finalScore,
        coinsEarned: finalCoins,
        xpEarned: finalXp,
        stars,
        monstersDefeated: defeatedCount,
        totalQuestions: totalQ,
        correctCount,
        durationSeconds,
        completed,
        answers: finalLog,
      });
    } finally {
      setSavingResult(false);
    }
  };

  const toggleMute = () => {
    sound.muted = !sound.muted;
    setMuted(sound.muted);
  };

  const defeatedCount = monstersState.filter((m) => m.defeated).length;
  const activeMonster = activeBattleIdx !== null ? monstersState[activeBattleIdx] : null;
  const nearbyMonster = nearbyMonsterIdx !== null ? monstersState[nearbyMonsterIdx] : null;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-slate-950 select-none">
      {/* Live 3D Three.js Canvas */}
      <div ref={mountRef} className="w-full h-full" />

      {/* TOP ROBLOX HUD BAR */}
      <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={() => {
              speech.stop();
              onExit();
            }}
            className="blox-btn px-3.5 py-2 rounded-xl bg-slate-900/85 hover:bg-slate-800 border border-white/20 text-white font-bold text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Thoát ải
          </button>

          <div className="px-4 py-2 rounded-xl bg-slate-900/80 backdrop-blur border border-white/15 text-white">
            <div className="text-xs text-sky-300 font-bold leading-none">
              {stage.subject === 'cong-nghe' ? '🔧 Công nghệ' : '💻 Tin học'} Lớp {stage.grade} • {stage.name}
            </div>
            <div className="text-sm font-extrabold flex items-center gap-2 mt-0.5">
              <span>Quái đã diệt: {defeatedCount}/{monstersState.length}</span>
              {equippedPet && (
                <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-black">
                  {equippedPet.emoji} {equippedPet.name}
                </span>
              )}
              {doubleScoreActive && (
                <span className="px-2 py-0.5 rounded-md bg-yellow-400 text-slate-950 text-[11px] font-black">
                  ⚡ x2 ĐIỂM
                </span>
              )}
              {shieldActive && (
                <span className="px-2 py-0.5 rounded-md bg-sky-400 text-slate-950 text-[11px] font-black">
                  🛡️ KHIÊN BẬT
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Center/Right Stats */}
        <div className="flex items-center gap-2 pointer-events-auto">
          {/* Hearts */}
          <div className="px-3 py-2 rounded-xl bg-slate-900/85 border border-rose-400/30 flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Heart
                key={i}
                className={`w-4 h-4 transition ${
                  i < hearts ? 'fill-rose-500 text-rose-500 scale-100' : 'text-slate-600 scale-90'
                }`}
              />
            ))}
          </div>

          {/* Score */}
          <div className="px-3.5 py-2 rounded-xl bg-indigo-950/90 border border-indigo-400/40 text-white font-black text-sm flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span>{score} đ</span>
            {combo >= 2 && (
              <span className="ml-1 px-1.5 py-0.5 rounded-md bg-orange-500 text-xs font-black">
                🔥x{combo}
              </span>
            )}
          </div>

          {/* Coins */}
          <div className="px-3.5 py-2 rounded-xl bg-amber-950/90 border border-amber-400/40 text-yellow-300 font-black text-sm flex items-center gap-1.5">
            <Coins className="w-4 h-4 text-yellow-400" />
            <span>{coins}</span>
          </div>

          <button
            onClick={toggleMute}
            className="p-2.5 rounded-xl bg-slate-900/85 border border-white/20 text-white hover:bg-slate-800 cursor-pointer"
            title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          >
            {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>
        </div>
      </div>

      {/* FLOATING NOTICE BANNER */}
      {floatingNotice && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-2xl bg-emerald-500/95 text-slate-950 font-black text-sm shadow-xl border-2 border-white animate-bounce">
          ✨ {floatingNotice}
        </div>
      )}

      {/* NEARBY MONSTER INTERACTION PROMPT */}
      {!activeBattleIdx && activeBattleIdx !== 0 && nearbyMonster && !nearbyMonster.defeated && !stageVictory && !gameOver && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
          <div className="px-4 py-1.5 rounded-full bg-slate-950/85 border border-yellow-400/50 text-yellow-300 font-extrabold text-sm shadow-lg">
            👾 {nearbyMonster.name} — {nearbyMonster.title} ({nearbyMonster.currentHp} HP)
          </div>
          <button
            onClick={() => startBattle(nearbyMonsterIdx)}
            className="blox-btn px-7 py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 via-red-500 to-orange-500 text-white font-black text-lg flex items-center gap-2.5 border-2 border-yellow-300 cursor-pointer animate-pulse"
          >
            <Swords className="w-6 h-6" />
            CHIẾN ĐẤU NGAY! (Phím F)
          </button>
        </div>
      )}

      {/* BOTTOM HELPER CONTROLS (WASD Hint + Auto-Guide + Touch Buttons) */}
      {activeBattleIdx === null && !stageVictory && !gameOver && (
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between pointer-events-none">
          {/* Left: Kid-friendly directional buttons */}
          <div className="pointer-events-auto flex flex-col items-center gap-1.5 bg-slate-950/55 backdrop-blur p-2.5 rounded-2xl border border-white/15">
            <button
              onMouseDown={() => (touchMoveRef.current.z = -1)}
              onMouseUp={() => (touchMoveRef.current.z = 0)}
              onMouseLeave={() => (touchMoveRef.current.z = 0)}
              onTouchStart={() => (touchMoveRef.current.z = -1)}
              onTouchEnd={() => (touchMoveRef.current.z = 0)}
              className="w-11 h-11 rounded-xl bg-white/15 active:bg-sky-500 text-white font-black text-lg cursor-pointer"
            >
              ▲
            </button>
            <div className="flex gap-1.5">
              <button
                onMouseDown={() => (touchMoveRef.current.x = -1)}
                onMouseUp={() => (touchMoveRef.current.x = 0)}
                onMouseLeave={() => (touchMoveRef.current.x = 0)}
                onTouchStart={() => (touchMoveRef.current.x = -1)}
                onTouchEnd={() => (touchMoveRef.current.x = 0)}
                className="w-11 h-11 rounded-xl bg-white/15 active:bg-sky-500 text-white font-black text-lg cursor-pointer"
              >
                ◀
              </button>
              <button
                onMouseDown={() => (touchMoveRef.current.z = 1)}
                onMouseUp={() => (touchMoveRef.current.z = 0)}
                onMouseLeave={() => (touchMoveRef.current.z = 0)}
                onTouchStart={() => (touchMoveRef.current.z = 1)}
                onTouchEnd={() => (touchMoveRef.current.z = 0)}
                className="w-11 h-11 rounded-xl bg-white/15 active:bg-sky-500 text-white font-black text-lg cursor-pointer"
              >
                ▼
              </button>
              <button
                onMouseDown={() => (touchMoveRef.current.x = 1)}
                onMouseUp={() => (touchMoveRef.current.x = 0)}
                onMouseLeave={() => (touchMoveRef.current.x = 0)}
                onTouchStart={() => (touchMoveRef.current.x = 1)}
                onTouchEnd={() => (touchMoveRef.current.x = 0)}
                className="w-11 h-11 rounded-xl bg-white/15 active:bg-sky-500 text-white font-black text-lg cursor-pointer"
              >
                ▶
              </button>
            </div>
            <div className="text-[10px] text-slate-300 font-bold">WASD / Phím mũi tên • Kéo chuột xoay</div>
          </div>

          {/* Right: Jump + Auto-guide to next monster */}
          <div className="pointer-events-auto flex items-center gap-2.5">
            <button
              onClick={() => {
                sound.click();
                sceneHooksRef.current?.walkToNextMonster();
              }}
              className="blox-btn px-4 py-3 rounded-2xl bg-sky-500 text-slate-950 font-black text-sm flex items-center gap-1.5 cursor-pointer"
              title="Tự động dẫn đường tới Quái vật tiếp theo"
            >
              <Compass className="w-5 h-5" />
              Tới Quái tiếp theo
            </button>
            <button
              onClick={() => {
                jumpQueuedRef.current = true;
              }}
              className="blox-btn px-5 py-3 rounded-2xl bg-amber-400 text-slate-950 font-black text-sm cursor-pointer"
            >
              NHẢY (Space)
            </button>
          </div>
        </div>
      )}

      {/* MONSTER BATTLE CHALLENGE MODAL (SGK TIN HỌC QUESTION) */}
      {activeMonster && currentQuestion && !stageVictory && !gameOver && (
        <div className="absolute inset-0 z-30 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center p-2.5 md:p-5">
          <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-slate-900/95 border-2 border-sky-400/50 rounded-3xl blox-card">
            {/* Monster Battle Header */}
            <div className="sticky top-0 z-10 bg-gradient-to-r from-rose-600 via-purple-700 to-indigo-700 px-5 py-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-black/30 text-yellow-300 text-xs font-extrabold uppercase">
                    {activeMonster.title}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white/15 text-white text-xs font-bold">
                    {currentQuestion.topic}
                  </span>
                </div>
                <h2 className="text-xl font-black text-white mt-0.5">{activeMonster.name}</h2>
              </div>

              {/* Monster HP Bar */}
              <div className="w-48">
                <div className="flex justify-between text-xs font-extrabold text-rose-100 mb-1">
                  <span>MÁU QUÁI VẬT</span>
                  <span>
                    {activeMonster.currentHp} / {activeMonster.hp} HP
                  </span>
                </div>
                <div className="h-3.5 rounded-full bg-slate-950/70 overflow-hidden border border-white/20">
                  <div
                    className="h-full bg-gradient-to-r from-rose-500 to-amber-400 transition-all duration-500"
                    style={{ width: `${Math.round((activeMonster.currentHp / activeMonster.hp) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Question Body */}
            <div className="p-4 md:p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-400">
                <span>
                  📚 SGK {currentQuestion.subject === 'cong-nghe' ? 'Công nghệ' : 'Tin học'} Lớp{' '}
                  {currentQuestion.grade}
                  {currentQuestion.lessonName ? ` • ${currentQuestion.lessonName}` : ''} • Độ khó:{' '}
                  <strong className="text-amber-300">{currentQuestion.difficulty}</strong>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleReadAloud}
                    className={`px-2.5 py-1 rounded-lg text-xs font-extrabold flex items-center gap-1 transition cursor-pointer border ${
                      isSpeaking
                        ? 'bg-emerald-500 text-slate-950 border-emerald-300 animate-pulse'
                        : 'bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 border-sky-400/40'
                    }`}
                    title="Đọc to câu hỏi và 4 đáp án bằng giọng tiếng Việt"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    {isSpeaking ? 'Đang đọc...' : 'Đọc câu hỏi'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !autoSpeak;
                      setAutoSpeak(next);
                      if (!next) {
                        speech.stop();
                        setIsSpeaking(false);
                      }
                    }}
                    className={`px-2 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer border ${
                      autoSpeak
                        ? 'bg-amber-400 text-slate-950 border-amber-300'
                        : 'bg-slate-800 text-slate-300 border-white/10 hover:bg-slate-700'
                    }`}
                    title="Tự động đọc câu hỏi mới (hỗ trợ học sinh lớp 3)"
                  >
                    {autoSpeak ? '🔊 Tự đọc: BẬT' : '🔇 Tự đọc'}
                  </button>
                  <span className="text-emerald-400 font-extrabold">
                    +{doubleScoreActive ? (currentQuestion.points || 100) * 2 : currentQuestion.points}đ
                  </span>
                </div>
              </div>

              {/* Battle Power-Ups Bar */}
              {selectedOpt === null && (
                <div className="flex flex-wrap items-center gap-2 bg-slate-950/60 p-2 rounded-2xl border border-white/10">
                  <span className="text-[11px] font-extrabold text-slate-400 px-1.5">
                    ⚡ Vật phẩm:
                  </span>
                  <button
                    type="button"
                    disabled={powerBusy || eliminatedOptions.length > 0 || (freeHintsLeft <= 0 && (consumables.hint5050 || 0) <= 0)}
                    onClick={handleUseHint5050}
                    className="px-2.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/40 text-amber-200 text-xs font-extrabold cursor-pointer disabled:opacity-40"
                  >
                    💡 50/50 ({freeHintsLeft > 0 ? `Pet +${freeHintsLeft}` : consumables.hint5050 || 0})
                  </button>
                  <button
                    type="button"
                    disabled={powerBusy || shieldActive || (freeShieldsLeft <= 0 && (consumables.shield || 0) <= 0)}
                    onClick={handleUseShield}
                    className={`px-2.5 py-1.5 rounded-xl border text-xs font-extrabold cursor-pointer disabled:opacity-40 ${
                      shieldActive
                        ? 'bg-sky-400 text-slate-950 border-sky-200'
                        : 'bg-sky-500/20 hover:bg-sky-500/35 border-sky-400/40 text-sky-200'
                    }`}
                  >
                    🛡️ {shieldActive ? 'Khiên đang bật' : `Khiên (${freeShieldsLeft > 0 ? `Pet +${freeShieldsLeft}` : consumables.shield || 0})`}
                  </button>
                  <button
                    type="button"
                    disabled={powerBusy || hearts >= 5 || (consumables.heal || 0) <= 0}
                    onClick={handleUseHeal}
                    className="px-2.5 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/40 text-rose-200 text-xs font-extrabold cursor-pointer disabled:opacity-40"
                  >
                    ❤️ Hồi tim ({consumables.heal || 0})
                  </button>
                  <button
                    type="button"
                    disabled={powerBusy || doubleScoreActive || (consumables.doubleScore || 0) <= 0}
                    onClick={handleUseDoubleScore}
                    className={`px-2.5 py-1.5 rounded-xl border text-xs font-extrabold cursor-pointer disabled:opacity-40 ${
                      doubleScoreActive
                        ? 'bg-yellow-400 text-slate-950 border-yellow-200'
                        : 'bg-purple-500/20 hover:bg-purple-500/35 border-purple-400/40 text-purple-200'
                    }`}
                  >
                    ⚡ {doubleScoreActive ? 'x2 Đang bật' : `x2 Điểm (${consumables.doubleScore || 0})`}
                  </button>
                </div>
              )}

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

              {/* 4 Answer Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQuestion.options.map((opt, i) => {
                  const letters = ['A', 'B', 'C', 'D'];
                  const isEliminated = eliminatedOptions.includes(i);
                  const isChosen = selectedOpt === i;
                  const isCorrectOpt = i === currentQuestion.correctIndex;
                  let btnClass = isEliminated
                    ? 'bg-slate-900/40 border-slate-800 text-slate-600 line-through opacity-35'
                    : 'bg-slate-800 hover:bg-sky-600/30 border-slate-600 hover:border-sky-400 text-slate-100';
                  if (selectedOpt !== null) {
                    if (isCorrectOpt) {
                      btnClass = 'bg-emerald-500/25 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400';
                    } else if (isChosen && !isCorrectOpt) {
                      btnClass = 'bg-rose-500/25 border-rose-400 text-rose-200';
                    } else {
                      btnClass = 'bg-slate-800/50 border-slate-700 text-slate-400 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={i}
                      disabled={selectedOpt !== null || isEliminated}
                      onClick={() => handleSelectAnswer(i)}
                      className={`p-3.5 rounded-2xl border-2 text-left flex items-start gap-3 transition cursor-pointer disabled:cursor-default ${btnClass}`}
                    >
                      <span className="w-7 h-7 rounded-xl bg-white/15 flex items-center justify-center font-black text-sm shrink-0">
                        {letters[i]}
                      </span>
                      <span className="font-bold text-sm md:text-base leading-snug">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Textbook Explanation */}
              {feedback && (
                <div
                  className={`p-4 rounded-2xl border-2 space-y-2 ${
                    feedback.correct
                      ? 'bg-emerald-950/75 border-emerald-400/60'
                      : 'bg-rose-950/75 border-rose-400/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-black text-base">
                      {feedback.correct ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                          <span className="text-emerald-300">
                            {feedback.killed
                              ? `HẠ GỤC ${activeMonster.name.toUpperCase()}! (+${feedback.points}đ, +${feedback.rewardCoins} xu)`
                              : `CHÍNH XÁC! Gây ${feedback.damage} sát thương (+${feedback.points}đ)`}
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-rose-400" />
                          <span className="text-rose-300">
                            {feedback.shieldBlocked
                              ? '🛡️ Khiên Bảo Vệ đã đỡ đòn! Em không bị mất tim ❤️!'
                              : 'Chưa chính xác! Quái vật phản công (-1 ❤️)'}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {feedback.explanation && (
                    <p className="text-xs md:text-sm text-slate-200 flex items-start gap-2 leading-relaxed">
                      <BookOpen className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-sky-300">Ghi nhớ SGK:</strong> {feedback.explanation}
                      </span>
                    </p>
                  )}

                  {!monstersState.every((m) => m.defeated) && hearts > 0 && (
                    <div className="pt-1 flex justify-end">
                      <button
                        onClick={handleContinueAfterFeedback}
                        className="blox-btn px-5 py-2 rounded-xl bg-yellow-400 text-slate-950 font-black text-sm cursor-pointer"
                      >
                        {feedback.killed ? 'Tiếp tục vượt ải →' : 'Tung đòn tiếp theo ⚔️'}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* VICTORY MODAL */}
      {stageVictory && (
        <div className="absolute inset-0 z-40 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-gradient-to-b from-indigo-900 to-slate-900 border-2 border-yellow-400 rounded-3xl p-6 text-center space-y-5 blox-card">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-yellow-400 text-slate-950 flex items-center justify-center shadow-xl">
              <Trophy className="w-11 h-11" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-yellow-300">CHIẾN THẮNG VANG DỘI!</h2>
              <p className="text-sky-200 font-bold mt-1">
                Em đã chinh phục trọn vẹn ải <span className="text-white">{stage.name}</span>!
              </p>
            </div>

            {/* Stars earned */}
            {(() => {
              const totalQ = answersLog.length;
              const correctCount = answersLog.filter((a) => a.correct).length;
              const acc = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 100;
              const earnedStars = acc >= 85 ? 3 : acc >= 60 ? 2 : 1;
              return (
                <>
                  <div className="flex justify-center gap-3">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-12 h-12 ${
                          s <= earnedStars
                            ? 'fill-yellow-400 text-yellow-300 drop-shadow-[0_0_12px_rgba(250,204,21,0.8)]'
                            : 'text-slate-600'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-3 bg-slate-950/50 p-4 rounded-2xl border border-white/10">
                    <div>
                      <div className="text-xs text-slate-400 font-bold">Tổng điểm</div>
                      <div className="text-xl font-black text-sky-300">{score}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 font-bold">Chính xác</div>
                      <div className="text-xl font-black text-emerald-400">{acc}%</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 font-bold">Xu thưởng</div>
                      <div className="text-xl font-black text-yellow-400">+{coins}</div>
                    </div>
                  </div>
                </>
              );
            })()}

            <div className="flex gap-3 justify-center pt-2">
              <button
                disabled={savingResult}
                onClick={onExit}
                className="blox-btn px-7 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-green-500 text-slate-950 font-black text-base cursor-pointer disabled:opacity-60"
              >
                {savingResult ? 'Đang lưu kết quả...' : 'Về Bản Đồ Thế Giới'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GAME OVER MODAL (Out of Hearts) */}
      {gameOver && !stageVictory && (
        <div className="absolute inset-0 z-40 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border-2 border-rose-500/60 rounded-3xl p-6 text-center space-y-4 blox-card">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
              <ShieldAlert className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-black text-white">Hết tim mất rồi!</h2>
            <p className="text-slate-300 text-sm">
              Đừng nản lòng nhé! Em đã diệt được <strong className="text-yellow-300">{defeatedCount}</strong> quái vật và ghi được <strong className="text-sky-300">{score} điểm</strong>.
            </p>
            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => {
                  setHearts(5);
                  setGameOver(false);
                }}
                className="blox-btn px-5 py-2.5 rounded-2xl bg-emerald-400 text-slate-950 font-black text-sm flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Hồi đầy 5 ❤️ chơi tiếp
              </button>
              <button
                onClick={() => finishStage(false, answersLog, score, coins, xp, defeatedCount).then(onExit)}
                className="px-5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm cursor-pointer"
              >
                Lưu & Thoát
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
