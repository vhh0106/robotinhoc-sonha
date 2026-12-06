import * as THREE from 'three';

export const AVATAR_OPTIONS = {
  skinColors: [
    { name: 'Vàng Roblox', value: '#fbbf24' },
    { name: 'Sáng hồng', value: '#fde0c2' },
    { name: 'Tự nhiên', value: '#f5cfa0' },
    { name: 'Nâu khỏe', value: '#d99b66' },
    { name: 'Robot Bạc', value: '#cbd5e1' },
    { name: 'Xanh Slime', value: '#86efac' },
  ],
  shirtColors: [
    { name: 'Xanh Biển', value: '#2563eb' },
    { name: 'Đỏ Siêu Nhân', value: '#ef4444' },
    { name: 'Xanh Lá', value: '#10b981' },
    { name: 'Hồng Kẹo', value: '#ec4899' },
    { name: 'Tím Phép Thuật', value: '#8b5cf6' },
    { name: 'Cam Năng Động', value: '#f97316' },
    { name: 'Xanh Ngọc', value: '#06b6d4' },
    { name: 'Vàng Chanh', value: '#eab308' },
  ],
  pantsColors: [
    { name: 'Xanh Đen', value: '#1e293b' },
    { name: 'Jean Xanh', value: '#1d4ed8' },
    { name: 'Tím Đậm', value: '#6d28d9' },
    { name: 'Xanh Rêu', value: '#15803d' },
    { name: 'Đỏ Đô', value: '#b91c1c' },
    { name: 'Hồng Đậm', value: '#be185d' },
  ],
  faces: [
    { id: 'happy', name: 'Vui vẻ', emoji: '😄' },
    { id: 'cool', name: 'Kính râm', emoji: '😎' },
    { id: 'star', name: 'Mắt sao', emoji: '🤩' },
    { id: 'ninja', name: 'Ninja', emoji: '🥷' },
    { id: 'robot', name: 'Robot', emoji: '🤖' },
    { id: 'cat', name: 'Mèo cute', emoji: '😺' },
  ],
  hats: [
    { id: 'none', name: 'Không mũ', emoji: '🙂' },
    { id: 'cap', name: 'Mũ lưỡi trai', emoji: '🧢' },
    { id: 'crown', name: 'Vương miện', emoji: '👑' },
    { id: 'wizard', name: 'Mũ phù thủy', emoji: '🧙' },
    { id: 'bunny', name: 'Tai thỏ', emoji: '🐰' },
    { id: 'headphones', name: 'Tai nghe', emoji: '🎧' },
    { id: 'knight', name: 'Mũ hiệp sĩ', emoji: '⚔️' },
  ],
  weapons: [
    { id: 'sword', name: 'Kiếm Ánh Sáng', emoji: '🗡️' },
    { id: 'wand', name: 'Gậy Ngôi Sao', emoji: '🪄' },
    { id: 'hammer', name: 'Búa Pixel', emoji: '🔨' },
    { id: 'laser', name: 'Súng Laser', emoji: '🔫' },
  ],
};

// Procedural iconic Roblox studded plastic texture
const studTextureCache = new Map();
export function createStudTexture(baseColor = '#4ade80', repeatX = 4, repeatY = 4) {
  const key = `${baseColor}-${repeatX}-${repeatY}`;
  if (studTextureCache.has(key)) return studTextureCache.get(key);

  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 128, 128);

  // Subtle tile border
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, 125, 125);

  // 2x2 Roblox circular plastic studs
  const centers = [
    [32, 32],
    [96, 32],
    [32, 96],
    [96, 96],
  ];
  centers.forEach(([cx, cy]) => {
    // Drop shadow
    ctx.beginPath();
    ctx.arc(cx + 2, cy + 3, 18, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.fill();

    // Raised stud body
    ctx.beginPath();
    ctx.arc(cx, cy, 17, 0, Math.PI * 2);
    ctx.fillStyle = baseColor;
    ctx.fill();

    // Inner highlight ring
    ctx.beginPath();
    ctx.arc(cx - 2, cy - 2, 13, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.32)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Tiny specular dot
    ctx.beginPath();
    ctx.arc(cx - 6, cy - 6, 4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  studTextureCache.set(key, tex);
  return tex;
}

// Procedural Roblox face canvas texture
export function createFaceTexture(faceType = 'happy', skinColor = '#fbbf24') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = skinColor;
  ctx.fillRect(0, 0, 256, 256);

  if (faceType === 'happy') {
    // Classic cute Roblox eyes + bright smile + rosy cheeks
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.ellipse(86, 108, 16, 22, 0, 0, Math.PI * 2);
    ctx.ellipse(170, 108, 16, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(80, 100, 6, 0, Math.PI * 2);
    ctx.arc(164, 100, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(244,63,94,0.32)';
    ctx.beginPath();
    ctx.ellipse(54, 140, 18, 10, 0, 0, Math.PI * 2);
    ctx.ellipse(202, 140, 18, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(128, 142, 42, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (faceType === 'cool') {
    // Sleek dark sunglasses + confident grin
    ctx.fillStyle = '#020617';
    ctx.fillRect(36, 84, 82, 46);
    ctx.fillRect(138, 84, 82, 46);
    ctx.fillRect(114, 96, 28, 14);
    ctx.fillStyle = 'rgba(56,189,248,0.5)';
    ctx.beginPath();
    ctx.moveTo(46, 122);
    ctx.lineTo(74, 90);
    ctx.lineTo(90, 90);
    ctx.lineTo(62, 122);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(148, 122);
    ctx.lineTo(176, 90);
    ctx.lineTo(192, 90);
    ctx.lineTo(164, 122);
    ctx.fill();

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(92, 174);
    ctx.quadraticCurveTo(132, 192, 174, 162);
    ctx.stroke();
  } else if (faceType === 'star') {
    // Sparkling golden star eyes!
    const drawStar = (cx, cy, r) => {
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 5;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };
    drawStar(84, 108, 28);
    drawStar(172, 108, 28);

    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(128, 158, 30, 0, Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;
    ctx.stroke();
  } else if (faceType === 'ninja') {
    // Dark ninja mask + headband + intense eyes
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 256, 78);
    ctx.fillRect(0, 146, 256, 110);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(0, 56, 256, 22);
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(60, 102);
    ctx.lineTo(106, 114);
    ctx.lineTo(102, 128);
    ctx.lineTo(62, 120);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(196, 102);
    ctx.lineTo(150, 114);
    ctx.lineTo(154, 128);
    ctx.lineTo(194, 120);
    ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(74, 109, 16, 10);
    ctx.fillRect(166, 109, 16, 10);
  } else if (faceType === 'robot') {
    // Glowing cyan visor screen
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(26, 74, 204, 72);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 6;
    ctx.strokeRect(26, 74, 204, 72);
    ctx.fillStyle = '#22d3ee';
    ctx.fillRect(58, 96, 44, 28);
    ctx.fillRect(154, 96, 44, 28);
    // Pixel smile LED
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(68, 170, 120, 30);
    ctx.fillStyle = '#4ade80';
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(76 + i * 18, 178, 12, 14);
    }
  } else if (faceType === 'cat') {
    // Cute kawaii cat face
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(84, 110, 18, 0, Math.PI * 2);
    ctx.arc(172, 110, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(78, 102, 6, 0, Math.PI * 2);
    ctx.arc(166, 102, 6, 0, Math.PI * 2);
    ctx.fill();
    // Pink nose & :3 mouth
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.moveTo(118, 134);
    ctx.lineTo(138, 134);
    ctx.lineTo(128, 146);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(112, 152, 16, 0, Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(144, 152, 16, 0, Math.PI);
    ctx.stroke();
    // Whiskers
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(22, 132);
    ctx.lineTo(62, 138);
    ctx.moveTo(22, 154);
    ctx.lineTo(62, 152);
    ctx.moveTo(234, 132);
    ctx.lineTo(194, 138);
    ctx.moveTo(234, 154);
    ctx.lineTo(194, 152);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Create shirt emblem texture
function createShirtTexture(shirtColor = '#2563eb') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = shirtColor;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle glossy stripe + IT star badge
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(0, 180, 256, 26);

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(128, 110, 44, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = shirtColor;
  ctx.font = 'bold 42px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('IT', 128, 114);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildHat(hatType, accentColor = '#facc15') {
  const group = new THREE.Group();
  const plastic = (color, metal = 0.1, rough = 0.35, emissive = '#000000') =>
    new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: rough, emissive });

  if (hatType === 'cap') {
    const dome = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.34, 0.96), plastic('#ef4444'));
    dome.position.y = 0.17;
    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.1, 0.56), plastic('#dc2626'));
    brim.position.set(0, 0.04, 0.58);
    const badge = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.06), plastic('#facc15'));
    badge.position.set(0, 0.18, 0.49);
    group.add(dome, brim, badge);
  } else if (hatType === 'crown') {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.44, 0.24, 8), plastic('#facc15', 0.5, 0.25));
    base.position.y = 0.12;
    group.add(base);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.34, 4), plastic('#fde047', 0.5, 0.2));
      spike.position.set(Math.cos(a) * 0.36, 0.36, Math.sin(a) * 0.36);
      group.add(spike);
    }
    const gem = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.12), plastic('#38bdf8', 0.2, 0.1, '#0284c7'));
    gem.position.set(0, 0.14, 0.45);
    group.add(gem);
  } else if (hatType === 'wizard') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.9, 0.1, 12), plastic('#6d28d9'));
    brim.position.y = 0.04;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.54, 1.05, 10), plastic('#7c3aed'));
    cone.position.y = 0.58;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.53, 0.16, 10), plastic('#facc15'));
    band.position.y = 0.15;
    group.add(brim, cone, band);
  } else if (hatType === 'bunny') {
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.14, 0.3), plastic('#f472b6'));
    band.position.y = 0.06;
    const leftEar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.85, 0.18), plastic('#ffffff'));
    leftEar.position.set(-0.26, 0.48, 0);
    leftEar.rotation.z = 0.14;
    const leftInner = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.6, 0.06), plastic('#f472b6'));
    leftInner.position.set(0, 0, 0.09);
    leftEar.add(leftInner);

    const rightEar = leftEar.clone();
    rightEar.position.set(0.26, 0.48, 0);
    rightEar.rotation.z = -0.14;
    group.add(band, leftEar, rightEar);
  } else if (hatType === 'headphones') {
    const arch = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.14, 0.24), plastic('#0f172a'));
    arch.position.y = 0.12;
    const leftPad = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.44, 0.42), plastic('#06b6d4', 0.2, 0.2, '#0891b2'));
    leftPad.position.set(-0.54, -0.34, 0);
    const rightPad = leftPad.clone();
    rightPad.position.set(0.54, -0.34, 0);
    group.add(arch, leftPad, rightPad);
  } else if (hatType === 'knight') {
    const helm = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.42, 1.0), plastic('#94a3b8', 0.65, 0.28));
    helm.position.y = 0.18;
    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.42, 0.9), plastic('#ef4444'));
    crest.position.y = 0.48;
    const visor = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.16, 0.28), plastic('#475569', 0.7, 0.3));
    visor.position.set(0, 0.02, 0.44);
    group.add(helm, crest, visor);
  }
  return group;
}

function buildWeapon(weaponType = 'sword') {
  const group = new THREE.Group();
  const mat = (color, emissive = '#000000', metal = 0.3) =>
    new THREE.MeshStandardMaterial({ color, emissive, metalness: metal, roughness: 0.25 });

  if (weaponType === 'sword') {
    const hilt = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.14), mat('#78350f'));
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.16), mat('#facc15', '#854d0e', 0.6));
    guard.position.y = 0.2;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.25, 0.08), mat('#38bdf8', '#0284c7', 0.4));
    blade.position.y = 0.86;
    group.add(hilt, guard, blade);
  } else if (weaponType === 'wand') {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.15, 8), mat('#a855f7'));
    stick.position.y = 0.55;
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), mat('#fde047', '#ca8a04', 0.4));
    star.position.y = 1.2;
    group.add(stick, star);
  } else if (weaponType === 'hammer') {
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.15, 0.14), mat('#92400e'));
    handle.position.y = 0.52;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 0.42), mat('#ef4444', '#991b1b', 0.5));
    head.position.y = 1.12;
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.14, 0.46), mat('#facc15', '#854d0e', 0.6));
    trim.position.y = 1.12;
    group.add(handle, head, trim);
  } else if (weaponType === 'laser') {
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.18), mat('#334155'));
    const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.26, 0.92), mat('#0ea5e9', '#0369a1', 0.5));
    barrel.position.set(0, 0.2, 0.3);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.3, 0.16), mat('#4ade80', '#16a34a', 0.2));
    tip.position.set(0, 0.2, 0.78);
    group.add(grip, barrel, tip);
  }
  return group;
}

function buildBackItem(backItem) {
  if (!backItem || backItem === 'none') return null;
  const group = new THREE.Group();
  const mat = (color, emissive = '#000000', metal = 0.2, rough = 0.3) =>
    new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: emissive === '#000000' ? 0 : 0.4, metalness: metal, roughness: rough });

  if (backItem === 'hero-cape') {
    const cape = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.35, 0.08), mat('#ef4444', '#7f1d1d', 0.1));
    cape.position.set(0, 1.38, -0.42);
    cape.rotation.x = 0.18;
    const collar = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.16, 0.2), mat('#facc15', '#854d0e', 0.5));
    collar.position.set(0, 2.02, -0.32);
    group.add(cape, collar);
  } else if (backItem === 'angel-wings' || backItem === 'dragon-wings') {
    const isDragon = backItem === 'dragon-wings';
    const wingMat = isDragon
      ? mat('#f97316', '#dc2626', 0.25, 0.25)
      : mat('#f8fafc', '#bae6fd', 0.1, 0.2);
    const tipMat = isDragon
      ? mat('#facc15', '#ea580c', 0.3)
      : mat('#38bdf8', '#0284c7', 0.2);

    const makeWing = (side) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.28, 1.82, -0.38);
      const upper = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 0.1), wingMat);
      upper.position.set(side * 0.52, 0.12, -0.05);
      upper.rotation.z = side * 0.25;
      const lower = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.32, 0.09), tipMat);
      lower.position.set(side * 0.72, -0.22, -0.08);
      lower.rotation.z = side * -0.18;
      pivot.add(upper, lower);
      return pivot;
    };

    const wingL = makeWing(-1);
    const wingR = makeWing(1);
    group.add(wingL, wingR);
    group.userData = { wingL, wingR };
  } else if (backItem === 'jetpack') {
    const tankL = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.92, 10), mat('#38bdf8', '#0369a1', 0.6));
    tankL.position.set(-0.26, 1.62, -0.45);
    const tankR = tankL.clone();
    tankR.position.x = 0.26;
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.24, 0.24), mat('#334155', '#000000', 0.7));
    bridge.position.set(0, 1.68, -0.42);
    const flameL = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.46, 6), mat('#facc15', '#f97316', 0.1));
    flameL.rotation.x = Math.PI;
    flameL.position.set(-0.26, 0.96, -0.45);
    const flameR = flameL.clone();
    flameR.position.x = 0.26;
    group.add(tankL, tankR, bridge, flameL, flameR);
    group.userData = { flameL, flameR };
  }
  return group;
}

export function createRobloxPet(petId, petLevel = 1) {
  if (!petId || petId === 'none') return null;
  const lvl = Math.min(3, Math.max(1, Number(petLevel) || 1));
  const group = new THREE.Group();
  const styles = {
    'cat-scratch': { body: '#fb923c', accent: '#fef08a', ears: 'cat' },
    'robo-bit': { body: '#38bdf8', accent: '#bae6fd', ears: 'antenna' },
    'owl-wise': { body: '#a855f7', accent: '#fde047', ears: 'owl' },
    'dragon-code': { body: '#ef4444', accent: '#facc15', ears: 'horns' },
    'unicorn-solar': { body: '#ec4899', accent: '#34d399', ears: 'unicorn' },
  };
  const cfg = styles[petId] || styles['cat-scratch'];
  const mainMat = new THREE.MeshStandardMaterial({ color: cfg.body, roughness: 0.28, metalness: 0.1 });
  const accentMat = new THREE.MeshStandardMaterial({
    color: cfg.accent,
    emissive: cfg.accent,
    emissiveIntensity: 0.35,
    roughness: 0.25,
  });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#0f172a' });
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.3 });

  // Iconic Roblox Pet Simulator blocky cube pet!
  const cube = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.58, 0.62), mainMat);
  cube.castShadow = true;
  group.add(cube);

  // Cute eyes on front (+Z)
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.15, 0.05), darkMat);
  eyeL.position.set(-0.14, 0.06, 0.31);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.14;
  const shineL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.06), whiteMat);
  shineL.position.set(-0.16, 0.1, 0.32);
  const shineR = shineL.clone();
  shineR.position.x = 0.12;
  group.add(eyeL, eyeR, shineL, shineR);

  // Top traits by pet type
  if (cfg.ears === 'cat' || cfg.ears === 'owl') {
    const earL = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.24, 4), accentMat);
    earL.position.set(-0.2, 0.38, 0);
    const earR = earL.clone();
    earR.position.x = 0.2;
    group.add(earL, earR);
  } else if (cfg.ears === 'antenna') {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.28, 6), darkMat);
    rod.position.y = 0.4;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), accentMat);
    bulb.position.y = 0.56;
    group.add(rod, bulb);
  } else if (cfg.ears === 'horns') {
    const hL = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.32, 5), accentMat);
    hL.position.set(-0.2, 0.42, 0);
    hL.rotation.z = 0.28;
    const hR = hL.clone();
    hR.position.x = 0.2;
    hR.rotation.z = -0.28;
    group.add(hL, hR);
  } else if (cfg.ears === 'unicorn') {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.38, 6), accentMat);
    horn.position.set(0, 0.45, 0.12);
    horn.rotation.x = 0.25;
    group.add(horn);
  }

  // Little flapping side wings on pet
  const pWingL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.08), accentMat);
  pWingL.position.set(-0.42, 0.05, -0.05);
  const pWingR = pWingL.clone();
  pWingR.position.x = 0.42;
  group.add(pWingL, pWingR);

  // Evolution visual upgrades (Level 2 = Glowing Aura Ring, Level 3 = Double Golden Halo + Crown!)
  let haloRing1 = null;
  let haloRing2 = null;
  if (lvl >= 2) {
    haloRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.56, 0.035, 8, 28),
      new THREE.MeshStandardMaterial({
        color: lvl >= 3 ? '#facc15' : '#38bdf8',
        emissive: lvl >= 3 ? '#eab308' : '#0284c7',
        emissiveIntensity: 0.85,
      })
    );
    haloRing1.rotation.x = Math.PI / 2;
    haloRing1.position.y = -0.34;
    group.add(haloRing1);
  }
  if (lvl >= 3) {
    haloRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.028, 8, 28),
      new THREE.MeshStandardMaterial({
        color: '#f472b6',
        emissive: '#ec4899',
        emissiveIntensity: 0.9,
      })
    );
    haloRing2.rotation.x = Math.PI / 3;
    group.add(haloRing2);

    const miniCrown = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.15, 0.16, 6),
      new THREE.MeshStandardMaterial({
        color: '#facc15',
        emissive: '#ca8a04',
        emissiveIntensity: 0.5,
        metalness: 0.7,
        roughness: 0.2,
      })
    );
    miniCrown.position.set(0, 0.48, 0);
    group.add(miniCrown);
  }

  const evoScale = lvl === 3 ? 1.26 : lvl === 2 ? 1.12 : 1.0;
  group.scale.setScalar(evoScale);

  group.userData = { pWingL, pWingR, haloRing1, haloRing2 };
  return group;
}

/**
 * Builds an articulated 3D Roblox-style R6 avatar!
 */
export function createRobloxCharacter(avatarConfig = {}) {
  const {
    skinColor = '#fbbf24',
    shirtColor = '#2563eb',
    pantsColor = '#1e293b',
    face = 'happy',
    hat = 'cap',
    weapon = 'sword',
    backItem = 'none',
    pet = 'none',
    petLevel = 1,
  } = avatarConfig;

  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.35, metalness: 0.05 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.35, metalness: 0.05 });
  const shirtFrontMat = new THREE.MeshStandardMaterial({
    map: createShirtTexture(shirtColor),
    roughness: 0.35,
    metalness: 0.05,
  });
  const pantsMat = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.4, metalness: 0.05 });

  // Legs (pivoted at hips y = 1.0)
  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.27, 1.0, 0);
  const leftLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.0, 0.52), pantsMat);
  leftLegMesh.position.y = -0.5;
  leftLegMesh.castShadow = true;
  leftLegPivot.add(leftLegMesh);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.27, 1.0, 0);
  const rightLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.0, 0.52), pantsMat);
  rightLegMesh.position.y = -0.5;
  rightLegMesh.castShadow = true;
  rightLegPivot.add(rightLegMesh);

  // Torso (y = 1.0 to 2.1)
  const torsoMaterials = [shirtMat, shirtMat, shirtMat, shirtMat, shirtFrontMat, shirtMat];
  const torso = new THREE.Mesh(new THREE.BoxGeometry(1.04, 1.1, 0.58), torsoMaterials);
  torso.position.y = 1.55;
  torso.castShadow = true;
  torso.receiveShadow = true;

  // Backpack stud accent on back
  const backpack = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.72, 0.24),
    new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.4 })
  );
  backpack.position.set(0, 1.56, -0.38);
  backpack.castShadow = true;

  // Arms (pivoted at shoulders y = 2.02)
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.76, 2.02, 0);
  const leftSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.5, 0.46), shirtMat);
  leftSleeve.position.y = -0.22;
  leftSleeve.castShadow = true;
  const leftHand = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.52, 0.44), skinMat);
  leftHand.position.y = -0.72;
  leftHand.castShadow = true;
  leftArmPivot.add(leftSleeve, leftHand);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.76, 2.02, 0);
  const rightSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.5, 0.46), shirtMat);
  rightSleeve.position.y = -0.22;
  rightSleeve.castShadow = true;
  const rightHand = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.52, 0.44), skinMat);
  rightHand.position.y = -0.72;
  rightHand.castShadow = true;
  rightArmPivot.add(rightSleeve, rightHand);

  // Attach Weapon to Right Hand
  const weaponMesh = buildWeapon(weapon);
  weaponMesh.position.set(0, -0.94, 0.26);
  weaponMesh.rotation.x = Math.PI * 0.45;
  rightArmPivot.add(weaponMesh);

  // Head (Roblox rounded-box aesthetic, y = 2.55)
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 2.15, 0);
  const faceMat = new THREE.MeshStandardMaterial({
    map: createFaceTexture(face, skinColor),
    roughness: 0.3,
  });
  const headMaterials = [skinMat, skinMat, skinMat, skinMat, faceMat, skinMat];
  const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.84, 0.86), headMaterials);
  headMesh.position.y = 0.42;
  headMesh.castShadow = true;
  headPivot.add(headMesh);

  // Hat on top of head
  if (hat && hat !== 'none') {
    const hatMesh = buildHat(hat);
    hatMesh.position.y = 0.84;
    headPivot.add(hatMesh);
  }

  body.add(leftLegPivot, rightLegPivot, torso, backpack, leftArmPivot, rightArmPivot, headPivot);

  // Equipped Wings / Cape / Jetpack on back!
  const backItemMesh = buildBackItem(backItem);
  if (backItemMesh) {
    backpack.visible = false;
    body.add(backItemMesh);
  }

  // Equipped Floating 3D Roblox Pet beside character!
  const petMesh = createRobloxPet(pet, petLevel);
  if (petMesh) {
    petMesh.position.set(-1.35, 2.35, -0.2);
    root.add(petMesh);
  }

  root.userData = {
    body,
    leftLegPivot,
    rightLegPivot,
    leftArmPivot,
    rightArmPivot,
    headPivot,
    weaponMesh,
    backItemMesh,
    petMesh,
  };

  return root;
}

export function animateRobloxCharacter(char, time, mode = 'idle', attackProgress = 0) {
  const {
    body,
    leftLegPivot,
    rightLegPivot,
    leftArmPivot,
    rightArmPivot,
    headPivot,
    backItemMesh,
    petMesh,
  } = char.userData;
  if (!body) return;

  // Animate equipped wings / jetpack flames
  if (backItemMesh?.userData?.wingL) {
    const flap = Math.sin(time * (mode === 'walk' || mode === 'jump' ? 12 : 4.5)) * 0.32;
    backItemMesh.userData.wingL.rotation.y = 0.25 + flap;
    backItemMesh.userData.wingR.rotation.y = -0.25 - flap;
  }
  if (backItemMesh?.userData?.flameL) {
    const pulse = 0.8 + Math.sin(time * 24) * 0.35;
    backItemMesh.userData.flameL.scale.set(1, pulse, 1);
    backItemMesh.userData.flameR.scale.set(1, pulse, 1);
  }

  // Animate floating 3D Pet companion!
  if (petMesh) {
    petMesh.position.y = 2.35 + Math.sin(time * 4.2) * 0.22;
    petMesh.position.x = -1.32 + Math.cos(time * 2.1) * 0.14;
    petMesh.rotation.y = Math.sin(time * 1.8) * 0.25;
    if (petMesh.userData?.pWingL) {
      const pf = Math.sin(time * 14) * 0.45;
      petMesh.userData.pWingL.rotation.z = pf;
      petMesh.userData.pWingR.rotation.z = -pf;
    }
    if (petMesh.userData?.haloRing1) {
      petMesh.userData.haloRing1.rotation.z = time * 2.2;
    }
    if (petMesh.userData?.haloRing2) {
      petMesh.userData.haloRing2.rotation.y = time * 2.6;
      petMesh.userData.haloRing2.rotation.z = -time * 1.8;
    }
  }

  if (mode === 'walk') {
    const swing = Math.sin(time * 11) * 0.72;
    leftLegPivot.rotation.x = swing;
    rightLegPivot.rotation.x = -swing;
    leftArmPivot.rotation.x = -swing * 0.85;
    rightArmPivot.rotation.x = swing * 0.55 - 0.3;
    body.position.y = Math.abs(Math.sin(time * 11)) * 0.1;
    headPivot.rotation.z = Math.sin(time * 5.5) * 0.04;
  } else if (mode === 'jump') {
    leftLegPivot.rotation.x = -0.35;
    rightLegPivot.rotation.x = 0.4;
    leftArmPivot.rotation.x = -2.3;
    rightArmPivot.rotation.x = -2.1;
    body.position.y = 0;
  } else if (mode === 'attack') {
    const slash = Math.sin(attackProgress * Math.PI);
    rightArmPivot.rotation.x = -2.2 + slash * 2.8;
    rightArmPivot.rotation.z = -0.4 * slash;
    leftArmPivot.rotation.x = -0.5;
    body.position.y = slash * 0.25;
  } else if (mode === 'celebrate') {
    const bounce = Math.abs(Math.sin(time * 8)) * 0.45;
    body.position.y = bounce;
    leftArmPivot.rotation.x = -2.7 + Math.sin(time * 12) * 0.25;
    rightArmPivot.rotation.x = -2.7 - Math.sin(time * 12) * 0.25;
    leftLegPivot.rotation.x = Math.sin(time * 8) * 0.25;
    rightLegPivot.rotation.x = -Math.sin(time * 8) * 0.25;
  } else {
    // idle gentle breathing
    leftLegPivot.rotation.x = THREE.MathUtils.lerp(leftLegPivot.rotation.x, 0, 0.15);
    rightLegPivot.rotation.x = THREE.MathUtils.lerp(rightLegPivot.rotation.x, 0, 0.15);
    leftArmPivot.rotation.x = Math.sin(time * 2.2) * 0.06;
    rightArmPivot.rotation.x = -0.25 + Math.cos(time * 2.2) * 0.06;
    body.position.y = Math.sin(time * 2.5) * 0.03;
    headPivot.rotation.y = Math.sin(time * 1.4) * 0.1;
  }
}

/**
 * Builds blocky 3D Roblox-style monsters (slime, bot, spiky, boss)
 */
export function createRobloxMonster(monsterConfig = {}) {
  const {
    color = '#22c55e',
    accentColor = '#facc15',
    scale = 1.1,
    type = 'slime',
  } = monsterConfig;

  const group = new THREE.Group();
  const mainMat = new THREE.MeshStandardMaterial({ color, roughness: 0.3, metalness: 0.1 });
  const accentMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 0.35,
    roughness: 0.25,
  });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.5 });
  const eyeWhiteMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#ffffff',
    emissiveIntensity: 0.5,
  });

  if (type === 'slime') {
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.4, 1.7), mainMat);
    body.position.y = 0.7;
    body.castShadow = true;
    const topStud = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.35, 1.2), accentMat);
    topStud.position.y = 1.5;
    group.add(body, topStud);
  } else if (type === 'bot') {
    const legs = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.7, 0.9), darkMat);
    legs.position.y = 0.35;
    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.3, 1.1), mainMat);
    torso.position.y = 1.35;
    torso.castShadow = true;
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.7, 6), darkMat);
    antenna.position.y = 2.3;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), accentMat);
    bulb.position.y = 2.65;
    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.0, 0.36), accentMat);
    armL.position.set(-0.98, 1.3, 0.2);
    const armR = armL.clone();
    armR.position.set(0.98, 1.3, 0.2);
    group.add(legs, torso, antenna, bulb, armL, armR);
  } else if (type === 'spiky') {
    const core = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 1.6), mainMat);
    core.position.y = 1.0;
    core.castShadow = true;
    group.add(core);
    const spikeDirs = [
      [0, 1.95, 0, 0, 0, 0],
      [-0.95, 1.2, 0, 0, 0, Math.PI / 2],
      [0.95, 1.2, 0, 0, 0, -Math.PI / 2],
      [0, 1.2, -0.95, -Math.PI / 2, 0, 0],
    ];
    spikeDirs.forEach(([x, y, z, rx, ry, rz]) => {
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.75, 4), accentMat);
      sp.position.set(x, y, z);
      sp.rotation.set(rx, ry, rz);
      group.add(sp);
    });
  } else {
    // BOSS! Giant blocky Roblox overlord with horns & glowing armor!
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.1, 0.65), darkMat);
    legL.position.set(-0.45, 0.55, 0);
    const legR = legL.clone();
    legR.position.set(0.45, 0.55, 0);
    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.6, 1.2), mainMat);
    torso.position.y = 1.85;
    torso.castShadow = true;
    const chestCore = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.25), accentMat);
    chestCore.position.set(0, 1.85, 0.58);
    const head = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.0, 1.05), mainMat);
    head.position.y = 3.15;
    const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.8, 5), accentMat);
    hornL.position.set(-0.55, 3.85, 0);
    hornL.rotation.z = 0.3;
    const hornR = hornL.clone();
    hornR.position.set(0.55, 3.85, 0);
    hornR.rotation.z = -0.3;
    const shoulderL = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.75), accentMat);
    shoulderL.position.set(-1.25, 2.35, 0);
    const shoulderR = shoulderL.clone();
    shoulderR.position.set(1.25, 2.35, 0);
    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.25, 0.48), darkMat);
    armL.position.set(-1.25, 1.55, 0.15);
    const armR = armL.clone();
    armR.position.set(1.25, 1.55, 0.15);
    group.add(legL, legR, torso, chestCore, head, hornL, hornR, shoulderL, shoulderR, armL, armR);
  }

  // Angry glowing eyes on front
  const eyeY = type === 'boss' ? 3.2 : type === 'bot' ? 1.55 : 1.05;
  const eyeZ = type === 'boss' ? 0.54 : type === 'bot' ? 0.58 : 0.86;
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.1), eyeWhiteMat);
  eyeL.position.set(-0.32, eyeY, eyeZ);
  const eyeR = eyeL.clone();
  eyeR.position.set(0.32, eyeY, eyeZ);
  const pupilL = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.13, 0.12), darkMat);
  pupilL.position.set(-0.32, eyeY, eyeZ + 0.02);
  const pupilR = pupilL.clone();
  pupilR.position.set(0.32, eyeY, eyeZ + 0.02);
  // Angry eyebrows
  const browL = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.09, 0.12), darkMat);
  browL.position.set(-0.32, eyeY + 0.18, eyeZ + 0.02);
  browL.rotation.z = -0.25;
  const browR = browL.clone();
  browR.position.set(0.32, eyeY + 0.18, eyeZ + 0.02);
  browR.rotation.z = 0.25;

  group.add(eyeL, eyeR, pupilL, pupilR, browL, browR);
  group.scale.setScalar(scale);

  return group;
}

export function createCoinMesh() {
  const group = new THREE.Group();
  const coinMat = new THREE.MeshStandardMaterial({
    color: '#facc15',
    emissive: '#ca8a04',
    emissiveIntensity: 0.35,
    metalness: 0.7,
    roughness: 0.2,
  });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.14, 16), coinMat);
  disc.rotation.x = Math.PI / 2;
  const core = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.32, 0.18),
    new THREE.MeshStandardMaterial({ color: '#fef08a', emissive: '#eab308', emissiveIntensity: 0.4 })
  );
  group.add(disc, core);
  return group;
}

export function spawnRobloxBurst(scene, position, color = '#facc15', count = 18) {
  const particles = [];
  const palette = [color, '#facc15', '#38bdf8', '#ffffff', '#f43f5e'];
  for (let i = 0; i < count; i++) {
    const size = 0.16 + Math.random() * 0.22;
    const mat = new THREE.MeshStandardMaterial({
      color: palette[i % palette.length],
      emissive: palette[i % palette.length],
      emissiveIntensity: 0.3,
    });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(size, size, size), mat);
    mesh.position.copy(position);
    mesh.position.y += 1.0;
    const velocity = new THREE.Vector3(
      (Math.random() - 0.5) * 9,
      3 + Math.random() * 6,
      (Math.random() - 0.5) * 9
    );
    scene.add(mesh);
    particles.push({ mesh, velocity, life: 1.0 });
  }
  return particles;
}
