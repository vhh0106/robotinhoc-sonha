import {
  collection,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  getDocFromServer,
  getDocsFromServer,
  query,
  where,
  limit,
  writeBatch,
  runTransaction,
} from 'firebase/firestore';
import { db } from './config';
import {
  ALL_INITIAL_QUESTIONS,
  ALL_LESSONS,
  STAGES,
  TOPICS,
  TOPICS_BY_SUBJECT,
} from '../curriculum/index';
import {
  MYSTERY_EGG_PRICE,
  PET_CATALOG,
  getPetById,
} from '../data/shopCatalog';

export const DEFAULT_AVATAR = {
  nickname: 'Chiến Binh Tri Thức',
  skinColor: '#fbbf24',
  shirtColor: '#2563eb',
  pantsColor: '#1e293b',
  face: 'happy',
  hat: 'cap',
  weapon: 'sword',
  backItem: 'none',
  pet: 'none',
  petLevel: 1,
};

export const DEFAULT_STATS = {
  totalScore: 0,
  coins: 50,
  xp: 0,
  level: 1,
  stars: 0,
  monstersDefeated: 0,
  stagesCompleted: [],
};

export const DEFAULT_INVENTORY = {
  pets: [],
  backItems: [],
  petXp: 0,
  consumables: {
    hint5050: 1, // Starter gift so every student can try 50/50 immediately!
    shield: 1,
    heal: 1,
    doubleScore: 0,
  },
};

export function computePetLevelFromXp(petXp = 0) {
  const xp = Number(petXp) || 0;
  if (xp >= 250) return 3;
  if (xp >= 100) return 2;
  return 1;
}

export function getTodayVN() {
  return new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
}

export function getYesterdayVN() {
  const d = new Date(Date.now() - 86400000);
  return d.toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
}

export function createEmptyDailyProgress() {
  return {
    tinHocCompleted: 0,
    congNgheCompleted: 0,
    correctAnswers: 0,
    monstersDefeated: 0,
    claimedQuests: [],
  };
}

export function normalizeEngagement(rawEng) {
  const today = getTodayVN();
  const isSameDay = rawEng?.dailyDate === today;
  const dp = isSameDay && rawEng?.dailyProgress ? rawEng.dailyProgress : createEmptyDailyProgress();
  return {
    streakCount: Number(rawEng?.streakCount) || 0,
    lastActiveDate: String(rawEng?.lastActiveDate || ''),
    dailyDate: today,
    dailyProgress: {
      tinHocCompleted: Number(dp.tinHocCompleted) || 0,
      congNgheCompleted: Number(dp.congNgheCompleted) || 0,
      correctAnswers: Number(dp.correctAnswers) || 0,
      monstersDefeated: Number(dp.monstersDefeated) || 0,
      claimedQuests: Array.isArray(dp.claimedQuests) ? dp.claimedQuests : [],
    },
    badges: Array.isArray(rawEng?.badges) ? rawEng.badges : [],
  };
}

export function normalizeInventory(rawInv) {
  return {
    pets: Array.isArray(rawInv?.pets) ? rawInv.pets : [],
    backItems: Array.isArray(rawInv?.backItems) ? rawInv.backItems : [],
    petXp: Math.max(0, Math.round(Number(rawInv?.petXp) || 0)),
    consumables: {
      ...DEFAULT_INVENTORY.consumables,
      ...(rawInv?.consumables || {}),
    },
  };
}

export function extractGradeFromClassCode(classCode) {
  const m = String(classCode || '').match(/(\d)/);
  const g = m ? Number(m[1]) : 3;
  return Math.min(5, Math.max(3, g));
}

export function generatePin(length = 6) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < length; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function normalizeStudent(rawDoc, profileDoc) {
  const classCode = String(rawDoc.classCode || '3A').trim();
  const grade = extractGradeFromClassCode(classCode);
  const fullName = String(rawDoc.studentName || 'Học sinh').trim();
  const defaultNick = fullName.split(' ').slice(-2).join(' ');

  return {
    id: rawDoc.id,
    role: 'student',
    username: rawDoc.studentCode || rawDoc.id,
    studentCode: rawDoc.studentCode || '',
    fullName,
    studentName: fullName,
    className: classCode,
    classCode,
    grade,
    gender: rawDoc.gender || '',
    pin: rawDoc.pin || '',
    note: rawDoc.note || '',
    createdAt: rawDoc.createdAt || '',
    active: true,
    avatarCreated: Boolean(profileDoc?.avatarCreated),
    avatar: {
      ...DEFAULT_AVATAR,
      nickname: defaultNick,
      ...(profileDoc?.avatar || {}),
    },
    stats: {
      ...DEFAULT_STATS,
      ...(profileDoc?.stats || {}),
      stagesCompleted: Array.isArray(profileDoc?.stats?.stagesCompleted)
        ? profileDoc.stats.stagesCompleted
        : [],
    },
    inventory: normalizeInventory(profileDoc?.inventory),
    engagement: normalizeEngagement(profileDoc?.engagement),
  };
}

export function normalizeTeacher(rawDoc) {
  return {
    id: rawDoc.username,
    username: rawDoc.username,
    role: 'teacher',
    teacherRole: rawDoc.role || 'teacher',
    fullName: rawDoc.name || rawDoc.username,
    school: rawDoc.school || 'Tiểu học Sơn Hạ',
    className: rawDoc.school || 'Tiểu học Sơn Hạ',
    assignedClasses: Array.isArray(rawDoc.assignedClasses) ? rawDoc.assignedClasses : [],
    createdAt: rawDoc.createdAt || '',
  };
}

function buildCleanProfilePayload(student, overrides = {}) {
  const av = overrides.avatar || student.avatar || DEFAULT_AVATAR;
  const st = overrides.stats || student.stats || DEFAULT_STATS;
  const inv = normalizeInventory(overrides.inventory || student.inventory);
  const eng = normalizeEngagement(overrides.engagement || student.engagement);

  return {
    studentId: student.id,
    studentName: String(student.fullName || 'Học sinh').slice(0, 100),
    classCode: String(student.classCode || '3A').slice(0, 32),
    grade: extractGradeFromClassCode(student.classCode),
    avatarCreated: Boolean(overrides.avatarCreated ?? student.avatarCreated),
    avatar: {
      nickname: String(av.nickname || student.fullName || 'Chiến Binh').trim().slice(0, 24),
      skinColor: String(av.skinColor || DEFAULT_AVATAR.skinColor),
      shirtColor: String(av.shirtColor || DEFAULT_AVATAR.shirtColor),
      pantsColor: String(av.pantsColor || DEFAULT_AVATAR.pantsColor),
      face: String(av.face || DEFAULT_AVATAR.face),
      hat: String(av.hat || DEFAULT_AVATAR.hat),
      weapon: String(av.weapon || DEFAULT_AVATAR.weapon),
      backItem: String(av.backItem || 'none'),
      pet: String(av.pet || 'none'),
      petLevel: Math.min(3, Math.max(1, computePetLevelFromXp(inv.petXp))),
    },
    stats: {
      totalScore: Math.max(0, Math.round(Number(st.totalScore) || 0)),
      coins: Math.max(0, Math.round(Number(st.coins) || 0)),
      xp: Math.max(0, Math.round(Number(st.xp) || 0)),
      level: Math.max(1, Math.round(Number(st.level) || 1)),
      stars: Math.max(0, Math.round(Number(st.stars) || 0)),
      monstersDefeated: Math.max(0, Math.round(Number(st.monstersDefeated) || 0)),
      stagesCompleted: Array.isArray(st.stagesCompleted) ? st.stagesCompleted.slice(0, 200) : [],
    },
    inventory: {
      pets: inv.pets.slice(0, 30),
      backItems: inv.backItems.slice(0, 30),
      petXp: Math.max(0, Math.round(Number(inv.petXp) || 0)),
      consumables: {
        hint5050: Math.max(0, Math.round(Number(inv.consumables.hint5050) || 0)),
        shield: Math.max(0, Math.round(Number(inv.consumables.shield) || 0)),
        heal: Math.max(0, Math.round(Number(inv.consumables.heal) || 0)),
        doubleScore: Math.max(0, Math.round(Number(inv.consumables.doubleScore) || 0)),
      },
    },
    engagement: {
      streakCount: Math.max(0, Math.round(Number(eng.streakCount) || 0)),
      lastActiveDate: String(eng.lastActiveDate || '').slice(0, 32),
      dailyDate: String(eng.dailyDate || getTodayVN()).slice(0, 32),
      dailyProgress: {
        tinHocCompleted: Math.max(0, Math.round(Number(eng.dailyProgress.tinHocCompleted) || 0)),
        congNgheCompleted: Math.max(0, Math.round(Number(eng.dailyProgress.congNgheCompleted) || 0)),
        correctAnswers: Math.max(0, Math.round(Number(eng.dailyProgress.correctAnswers) || 0)),
        monstersDefeated: Math.max(0, Math.round(Number(eng.dailyProgress.monstersDefeated) || 0)),
        claimedQuests: Array.isArray(eng.dailyProgress.claimedQuests)
          ? eng.dailyProgress.claimedQuests.slice(0, 20)
          : [],
      },
      badges: Array.isArray(eng.badges) ? eng.badges.slice(0, 50) : [],
    },
    updatedAt: new Date().toISOString(),
  };
}

// =========================================================================
// REALTIME SUBSCRIPTIONS (100% Firestore onSnapshot, ZERO persistent cache)
// =========================================================================

export function subscribeStudents(onData, onError) {
  return onSnapshot(
    collection(db, 'students'),
    { includeMetadataChanges: false },
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      list.sort(
        (a, b) =>
          String(a.classCode || '').localeCompare(String(b.classCode || ''), 'vi') ||
          String(a.studentCode || a.studentName || '').localeCompare(
            String(b.studentCode || b.studentName || ''),
            'vi'
          )
      );
      onData(list);
    },
    (err) => {
      console.error('subscribeStudents error:', err);
      onError?.(err);
    }
  );
}

export function subscribeClasses(onData, onError) {
  return onSnapshot(
    collection(db, 'classes'),
    { includeMetadataChanges: false },
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => String(a.classCode || '').localeCompare(String(b.classCode || ''), 'vi'));
      onData(list);
    },
    (err) => {
      console.error('subscribeClasses error:', err);
      onError?.(err);
    }
  );
}

export function subscribeTeachers(onData, onError) {
  return onSnapshot(
    collection(db, 'teachers'),
    { includeMetadataChanges: false },
    (snap) => {
      const list = snap.docs.map((d) => ({ username: d.id, ...d.data() }));
      onData(list);
    },
    (err) => {
      console.error('subscribeTeachers error:', err);
      onError?.(err);
    }
  );
}

export function subscribeProfiles(onData, onError) {
  return onSnapshot(
    collection(db, 'robo_profiles'),
    { includeMetadataChanges: false },
    (snap) => {
      const map = {};
      snap.docs.forEach((d) => {
        map[d.id] = { studentId: d.id, ...d.data() };
      });
      onData(map);
    },
    (err) => {
      console.error('subscribeProfiles error:', err);
      onError?.(err);
    }
  );
}

export function subscribeQuestions(onData, onError) {
  return onSnapshot(
    collection(db, 'robo_questions'),
    { includeMetadataChanges: false },
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => {
        if ((a.subject || '') !== (b.subject || '')) {
          return (a.subject || '').localeCompare(b.subject || '');
        }
        if (Number(a.grade) !== Number(b.grade)) return Number(a.grade) - Number(b.grade);
        return String(a.id).localeCompare(String(b.id));
      });
      onData(list);
    },
    (err) => {
      console.error('subscribeQuestions error:', err);
      onError?.(err);
    }
  );
}

export function subscribeAttempts(onData, onError, studentId = null) {
  const ref = studentId
    ? query(collection(db, 'robo_attempts'), where('studentId', '==', studentId))
    : collection(db, 'robo_attempts');

  return onSnapshot(
    ref,
    { includeMetadataChanges: false },
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      onData(list);
    },
    (err) => {
      console.error('subscribeAttempts error:', err);
      onError?.(err);
    }
  );
}

export function subscribeRaids(onData, onError) {
  return onSnapshot(
    collection(db, 'robo_raids'),
    { includeMetadataChanges: false },
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      onData(list);
    },
    (err) => {
      console.error('subscribeRaids error:', err);
      onError?.(err);
    }
  );
}

export function subscribeAssignments(onData, onError) {
  return onSnapshot(
    collection(db, 'robo_assignments'),
    { includeMetadataChanges: false },
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      onData(list);
    },
    (err) => {
      console.error('subscribeAssignments error:', err);
      onError?.(err);
    }
  );
}

export function subscribeSubmissions(onData, onError) {
  return onSnapshot(
    collection(db, 'robo_submissions'),
    { includeMetadataChanges: false },
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => new Date(b.submittedAt || 0) - new Date(a.submittedAt || 0));
      onData(list);
    },
    (err) => {
      console.error('subscribeSubmissions error:', err);
      onError?.(err);
    }
  );
}

export function subscribeTeamBattles(onData, onError) {
  return onSnapshot(
    collection(db, 'robo_team_battles'),
    { includeMetadataChanges: false },
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      onData(list);
    },
    (err) => {
      console.error('subscribeTeamBattles error:', err);
      onError?.(err);
    }
  );
}

export function subscribeDuels(onData, onError) {
  return onSnapshot(
    collection(db, 'robo_duels'),
    { includeMetadataChanges: false },
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      onData(list);
    },
    (err) => {
      console.error('subscribeDuels error:', err);
      onError?.(err);
    }
  );
}

// =========================================================================
// SERVER-AUTHORITATIVE LOGIN (getDocFromServer / getDocsFromServer — NO CACHE)
// =========================================================================

export async function loginTeacherServer(username, password) {
  const cleanUser = String(username || '').trim();
  const cleanPass = String(password || '').trim();
  if (!cleanUser || !cleanPass) {
    throw new Error('Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu giáo viên!');
  }

  let matched = null;
  const directSnap = await getDocFromServer(doc(db, 'teachers', cleanUser));
  if (directSnap.exists()) {
    matched = { username: directSnap.id, ...directSnap.data() };
  } else {
    const allSnap = await getDocsFromServer(collection(db, 'teachers'));
    allSnap.docs.forEach((d) => {
      const data = { username: d.id, ...d.data() };
      if (String(data.username || '').toLowerCase() === cleanUser.toLowerCase()) {
        matched = data;
      }
    });
  }

  if (!matched) {
    throw new Error('Không tìm thấy tài khoản giáo viên này trên Firebase!');
  }
  if (String(matched.password || '').trim() !== cleanPass) {
    throw new Error('Sai mật khẩu giáo viên! Vui lòng kiểm tra lại.');
  }

  return normalizeTeacher(matched);
}

export async function loginStudentServer({ studentId, studentCode, pin }) {
  const cleanPin = String(pin || '').trim().toUpperCase();
  const cleanCode = String(studentCode || '').trim().toUpperCase();

  let studentDoc = null;
  if (studentId) {
    const snap = await getDocFromServer(doc(db, 'students', studentId));
    if (snap.exists()) {
      studentDoc = { id: snap.id, ...snap.data() };
    }
  } else if (cleanCode) {
    const snap = await getDocsFromServer(collection(db, 'students'));
    snap.docs.forEach((d) => {
      const data = { id: d.id, ...d.data() };
      const code = String(data.studentCode || '').trim().toUpperCase();
      const name = String(data.studentName || '').trim().toUpperCase();
      if (code === cleanCode || name === cleanCode) {
        studentDoc = data;
      }
    });
  }

  if (!studentDoc) {
    throw new Error('Không tìm thấy tài khoản học sinh trong danh sách Firebase!');
  }

  const expectedPin = String(studentDoc.pin || '').trim().toUpperCase();
  if (expectedPin && cleanPin !== expectedPin) {
    throw new Error('Mã PIN không chính xác! Hãy kiểm tra lại mã PIN 6 ký tự thầy/cô đã cấp.');
  }

  const profSnap = await getDocFromServer(doc(db, 'robo_profiles', studentDoc.id));
  const profileDoc = profSnap.exists() ? profSnap.data() : null;

  return normalizeStudent(studentDoc, profileDoc);
}

// =========================================================================
// SEED 282 SGK QUESTIONS TO FIRESTORE (IF EMPTY)
// =========================================================================

let seedingPromise = null;

export async function seedCurriculumQuestionsIfEmpty() {
  if (seedingPromise) return seedingPromise;
  seedingPromise = (async () => {
    const existing = await getDocsFromServer(query(collection(db, 'robo_questions'), limit(1)));
    if (!existing.empty) return { seeded: false, count: 0 };

    const now = new Date().toISOString();
    const CHUNK = 150;
    for (let i = 0; i < ALL_INITIAL_QUESTIONS.length; i += CHUNK) {
      const batch = writeBatch(db);
      const slice = ALL_INITIAL_QUESTIONS.slice(i, i + CHUNK);
      slice.forEach((q) => {
        batch.set(doc(db, 'robo_questions', q.id), {
          id: q.id,
          subject: q.subject,
          grade: Number(q.grade),
          topic: q.topic,
          lessonId: q.lessonId,
          lessonName: q.lessonName || '',
          difficulty: q.difficulty,
          isAdvanced: Boolean(q.isAdvanced),
          question: q.question,
          options: q.options,
          correctIndex: Number(q.correctIndex),
          explanation: q.explanation || '',
          points: Number(q.points) || 100,
          createdAt: now,
          updatedAt: now,
        });
      });
      await batch.commit();
    }
    return { seeded: true, count: ALL_INITIAL_QUESTIONS.length };
  })().finally(() => {
    seedingPromise = null;
  });
  return seedingPromise;
}

// =========================================================================
// STUDENT PROFILE: AVATAR, SHOP, PETS, DAILY QUESTS & ATTEMPTS
// =========================================================================

export async function saveStudentAvatarRealtime(student, avatar) {
  const profRef = doc(db, 'robo_profiles', student.id);
  const snap = await getDocFromServer(profRef);
  const existing = snap.exists() ? snap.data() : null;

  const mergedAvatar = {
    ...(existing?.avatar || student.avatar || DEFAULT_AVATAR),
    ...avatar,
  };

  const payload = buildCleanProfilePayload(student, {
    avatarCreated: true,
    avatar: mergedAvatar,
    stats: existing?.stats || student.stats || DEFAULT_STATS,
    inventory: existing?.inventory || student.inventory,
    engagement: existing?.engagement || student.engagement,
  });

  await setDoc(profRef, payload);
  return { ...student, ...payload };
}

export async function buyShopItemRealtime(student, { type, itemId, price }) {
  const profRef = doc(db, 'robo_profiles', student.id);
  const snap = await getDocFromServer(profRef);
  const existing = snap.exists() ? snap.data() : null;
  const stats = { ...DEFAULT_STATS, ...(existing?.stats || student.stats || {}) };
  const inventory = normalizeInventory(existing?.inventory || student.inventory);
  const engagement = normalizeEngagement(existing?.engagement || student.engagement);
  const avatar = { ...DEFAULT_AVATAR, ...(existing?.avatar || student.avatar || {}) };

  if (stats.coins < price) {
    throw new Error(`Em cần thêm ${price - stats.coins} Xu nữa để mua vật phẩm này!`);
  }

  if (type === 'pet') {
    if (inventory.pets.includes(itemId)) {
      throw new Error('Em đã sở hữu thú cưng 3D này rồi!');
    }
    stats.coins -= price;
    inventory.pets = [...inventory.pets, itemId];
    avatar.pet = itemId;
    if (!engagement.badges.includes('pet-owner')) {
      engagement.badges = [...engagement.badges, 'pet-owner'];
    }
  } else if (type === 'backItem') {
    if (inventory.backItems.includes(itemId)) {
      throw new Error('Em đã sở hữu trang bị 3D này rồi!');
    }
    stats.coins -= price;
    inventory.backItems = [...inventory.backItems, itemId];
    avatar.backItem = itemId;
  } else if (type === 'consumable') {
    stats.coins -= price;
    inventory.consumables[itemId] = (Number(inventory.consumables[itemId]) || 0) + 1;
  }

  const payload = buildCleanProfilePayload(student, {
    avatarCreated: Boolean(existing?.avatarCreated ?? student.avatarCreated),
    avatar,
    stats,
    inventory,
    engagement,
  });
  await setDoc(profRef, payload);
  return payload;
}

export async function hatchMysteryEggRealtime(student) {
  const profRef = doc(db, 'robo_profiles', student.id);
  const snap = await getDocFromServer(profRef);
  const existing = snap.exists() ? snap.data() : null;
  const stats = { ...DEFAULT_STATS, ...(existing?.stats || student.stats || {}) };
  const inventory = normalizeInventory(existing?.inventory || student.inventory);
  const engagement = normalizeEngagement(existing?.engagement || student.engagement);
  const avatar = { ...DEFAULT_AVATAR, ...(existing?.avatar || student.avatar || {}) };

  if (stats.coins < MYSTERY_EGG_PRICE) {
    throw new Error(`Cần ${MYSTERY_EGG_PRICE} Xu để ấp Trứng Bí Ẩn!`);
  }

  // Weighted roll favoring unowned pets so kids stay excited!
  const weights = [35, 28, 20, 12, 5];
  let roll = Math.random() * 100;
  let chosen = PET_CATALOG[0];
  for (let i = 0; i < PET_CATALOG.length; i++) {
    roll -= weights[i];
    if (roll <= 0) {
      chosen = PET_CATALOG[i];
      break;
    }
  }

  const alreadyOwned = inventory.pets.includes(chosen.id);
  let refund = 0;
  stats.coins -= MYSTERY_EGG_PRICE;
  if (alreadyOwned) {
    refund = 80;
    stats.coins += refund;
  } else {
    inventory.pets = [...inventory.pets, chosen.id];
    avatar.pet = chosen.id;
    if (!engagement.badges.includes('pet-owner')) {
      engagement.badges = [...engagement.badges, 'pet-owner'];
    }
  }

  const payload = buildCleanProfilePayload(student, {
    avatarCreated: Boolean(existing?.avatarCreated ?? student.avatarCreated),
    avatar,
    stats,
    inventory,
    engagement,
  });
  await setDoc(profRef, payload);
  return { pet: chosen, alreadyOwned, refund };
}

export async function equipCosmeticRealtime(student, { field, value }) {
  const profRef = doc(db, 'robo_profiles', student.id);
  const snap = await getDocFromServer(profRef);
  const existing = snap.exists() ? snap.data() : null;
  const avatar = { ...DEFAULT_AVATAR, ...(existing?.avatar || student.avatar || {}), [field]: value };

  const payload = buildCleanProfilePayload(student, {
    avatarCreated: Boolean(existing?.avatarCreated ?? student.avatarCreated),
    avatar,
    stats: existing?.stats || student.stats,
    inventory: existing?.inventory || student.inventory,
    engagement: existing?.engagement || student.engagement,
  });
  await setDoc(profRef, payload);
  return payload;
}

export async function feedPetRealtime(student, foodPrice = 30, xpGain = 50) {
  const profRef = doc(db, 'robo_profiles', student.id);
  const snap = await getDocFromServer(profRef);
  const existing = snap.exists() ? snap.data() : null;
  const stats = { ...DEFAULT_STATS, ...(existing?.stats || student.stats || {}) };
  const inventory = normalizeInventory(existing?.inventory || student.inventory);
  const avatar = { ...DEFAULT_AVATAR, ...(existing?.avatar || student.avatar || {}) };

  if (!avatar.pet || avatar.pet === 'none') {
    throw new Error('Em hãy mua và trang bị 1 Thú cưng 3D trước khi cho ăn nhé!');
  }
  if (stats.coins < foodPrice) {
    throw new Error(`Em cần ${foodPrice} Xu để mua thức ăn cho Pet!`);
  }
  const prevLevel = computePetLevelFromXp(inventory.petXp);
  stats.coins -= foodPrice;
  inventory.petXp = (inventory.petXp || 0) + xpGain;
  const nextLevel = computePetLevelFromXp(inventory.petXp);
  avatar.petLevel = nextLevel;

  const payload = buildCleanProfilePayload(student, {
    avatarCreated: Boolean(existing?.avatarCreated ?? student.avatarCreated),
    avatar,
    stats,
    inventory,
    engagement: existing?.engagement || student.engagement,
  });
  await setDoc(profRef, payload);
  return { prevLevel, nextLevel, evolved: nextLevel > prevLevel, petXp: inventory.petXp };
}

export async function awardMinigameRewardRealtime(student, { coins = 30, xp = 40, score = 100 } = {}) {
  const profRef = doc(db, 'robo_profiles', student.id);
  const snap = await getDocFromServer(profRef);
  const existing = snap.exists() ? snap.data() : null;
  const stats = { ...DEFAULT_STATS, ...(existing?.stats || student.stats || {}) };
  const inventory = normalizeInventory(existing?.inventory || student.inventory);
  const engagement = normalizeEngagement(existing?.engagement || student.engagement);

  stats.coins += Math.max(0, Math.round(Number(coins) || 0));
  stats.xp += Math.max(0, Math.round(Number(xp) || 0));
  stats.totalScore += Math.max(0, Math.round(Number(score) || 0));
  stats.level = Math.floor(stats.xp / 200) + 1;
  if (existing?.avatar?.pet && existing.avatar.pet !== 'none') {
    inventory.petXp = (inventory.petXp || 0) + 15;
  }

  const today = getTodayVN();
  const yesterday = getYesterdayVN();
  if (engagement.lastActiveDate !== today) {
    engagement.streakCount =
      engagement.lastActiveDate === yesterday ? engagement.streakCount + 1 : 1;
    engagement.lastActiveDate = today;
  }

  const payload = buildCleanProfilePayload(student, {
    avatarCreated: Boolean(existing?.avatarCreated ?? student.avatarCreated),
    avatar: existing?.avatar || student.avatar,
    stats,
    inventory,
    engagement,
  });
  await setDoc(profRef, payload);
  return payload;
}

export async function consumePowerUpRealtime(student, itemId) {
  const profRef = doc(db, 'robo_profiles', student.id);
  const snap = await getDocFromServer(profRef);
  const existing = snap.exists() ? snap.data() : null;
  const inventory = normalizeInventory(existing?.inventory || student.inventory);
  if ((Number(inventory.consumables[itemId]) || 0) <= 0) return false;
  inventory.consumables[itemId] -= 1;

  const payload = buildCleanProfilePayload(student, {
    avatarCreated: Boolean(existing?.avatarCreated ?? student.avatarCreated),
    avatar: existing?.avatar || student.avatar,
    stats: existing?.stats || student.stats,
    inventory,
    engagement: existing?.engagement || student.engagement,
  });
  await setDoc(profRef, payload);
  return true;
}

export async function claimDailyQuestRealtime(student, quest) {
  const profRef = doc(db, 'robo_profiles', student.id);
  const snap = await getDocFromServer(profRef);
  const existing = snap.exists() ? snap.data() : null;
  const stats = { ...DEFAULT_STATS, ...(existing?.stats || student.stats || {}) };
  const inventory = normalizeInventory(existing?.inventory || student.inventory);
  const engagement = normalizeEngagement(existing?.engagement || student.engagement);

  if (engagement.dailyProgress.claimedQuests.includes(quest.id)) {
    throw new Error('Em đã nhận phần thưởng nhiệm vụ này hôm nay rồi!');
  }

  engagement.dailyProgress.claimedQuests = [...engagement.dailyProgress.claimedQuests, quest.id];
  stats.coins += quest.rewardCoins || 0;
  stats.xp += quest.rewardXp || 0;
  stats.level = Math.floor(stats.xp / 200) + 1;

  if (quest.rewardItem) {
    const cur = Number(inventory.consumables[quest.rewardItem.id]) || 0;
    inventory.consumables[quest.rewardItem.id] = cur + (quest.rewardItem.qty || 1);
  }

  const payload = buildCleanProfilePayload(student, {
    avatarCreated: Boolean(existing?.avatarCreated ?? student.avatarCreated),
    avatar: existing?.avatar || student.avatar,
    stats,
    inventory,
    engagement,
  });
  await setDoc(profRef, payload);
  return payload;
}

export async function saveAttemptRealtime(student, payload) {
  const stage = STAGES.find((s) => s.id === payload.stageId) || STAGES[0];
  const now = new Date().toISOString();
  const attemptId = `att_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

  // Apply equipped Pet passive bonuses!
  const petObj = getPetById(student?.avatar?.pet);
  const scoreMult = 1 + (petObj?.scoreBonusPct || 0) / 100;
  const coinMult = 1 + (petObj?.coinBonusPct || 0) / 100;

  const finalScore = Math.max(0, Math.round((Number(payload.score) || 0) * scoreMult));
  const finalCoins = Math.max(0, Math.round((Number(payload.coinsEarned) || 0) * coinMult));

  const cleanAnswers = (payload.answers || []).slice(0, 100).map((a) => ({
    questionId: String(a.questionId || ''),
    subject: String(a.subject || stage.subject || 'tin-hoc'),
    topic: String(a.topic || stage.topic || ''),
    correct: Boolean(a.correct),
  }));

  const attemptDoc = {
    id: attemptId,
    studentId: student.id,
    studentName: student.fullName,
    classCode: student.classCode,
    subject: stage.subject || 'tin-hoc',
    stageId: stage.id,
    lessonId: stage.lessonId || '',
    mode: stage.mode === 'advanced' ? 'advanced' : 'lesson',
    stageName: stage.name,
    grade: Number(stage.grade) || 3,
    score: finalScore,
    coinsEarned: finalCoins,
    xpEarned: Math.max(0, Math.round(Number(payload.xpEarned) || 0)),
    stars: Math.min(3, Math.max(0, Math.round(Number(payload.stars) || 0))),
    monstersDefeated: Math.max(0, Math.round(Number(payload.monstersDefeated) || 0)),
    totalQuestions: Math.max(0, Math.round(Number(payload.totalQuestions) || 0)),
    correctCount: Math.max(0, Math.round(Number(payload.correctCount) || 0)),
    durationSeconds: Math.max(0, Math.round(Number(payload.durationSeconds) || 0)),
    completed: Boolean(payload.completed),
    answers: cleanAnswers,
    createdAt: now,
  };

  await setDoc(doc(db, 'robo_attempts', attemptId), attemptDoc);

  const profRef = doc(db, 'robo_profiles', student.id);
  const [profSnap, stuAttemptsSnap] = await Promise.all([
    getDocFromServer(profRef),
    getDocsFromServer(query(collection(db, 'robo_attempts'), where('studentId', '==', student.id))),
  ]);

  const existingProf = profSnap.exists() ? profSnap.data() : null;
  const prevStats = existingProf?.stats || { ...DEFAULT_STATS };
  const allStuAttempts = stuAttemptsSnap.docs.map((d) => d.data());

  const bestStarsByStage = {};
  allStuAttempts.forEach((a) => {
    bestStarsByStage[a.stageId] = Math.max(bestStarsByStage[a.stageId] || 0, Number(a.stars) || 0);
  });
  const totalStars = Object.values(bestStarsByStage).reduce((a, b) => a + b, 0);

  const stagesCompleted = Array.isArray(prevStats.stagesCompleted)
    ? [...prevStats.stagesCompleted]
    : [];
  if (attemptDoc.completed && !stagesCompleted.includes(stage.id)) {
    stagesCompleted.push(stage.id);
  }

  const nextXp = (Number(prevStats.xp) || 0) + attemptDoc.xpEarned;
  const nextStats = {
    totalScore: (Number(prevStats.totalScore) || 0) + attemptDoc.score,
    coins: (Number(prevStats.coins) || 0) + attemptDoc.coinsEarned,
    xp: nextXp,
    level: Math.floor(nextXp / 200) + 1,
    stars: totalStars,
    monstersDefeated: (Number(prevStats.monstersDefeated) || 0) + attemptDoc.monstersDefeated,
    stagesCompleted,
  };

  // Update Daily Streak 🔥, Daily Quest progress & Achievement Badges!
  const engagement = normalizeEngagement(existingProf?.engagement);
  const today = getTodayVN();
  const yesterday = getYesterdayVN();
  if (engagement.lastActiveDate !== today) {
    engagement.streakCount =
      engagement.lastActiveDate === yesterday ? engagement.streakCount + 1 : 1;
    engagement.lastActiveDate = today;
  }
  engagement.dailyProgress.correctAnswers += attemptDoc.correctCount;
  engagement.dailyProgress.monstersDefeated += attemptDoc.monstersDefeated;
  if (attemptDoc.completed) {
    if (attemptDoc.subject === 'cong-nghe') engagement.dailyProgress.congNgheCompleted += 1;
    else engagement.dailyProgress.tinHocCompleted += 1;
  }

  const badgeSet = new Set(engagement.badges || []);
  if (attemptDoc.completed) badgeSet.add('first-win');
  if (attemptDoc.stars >= 3) badgeSet.add('perfect-3star');
  if (engagement.streakCount >= 3) badgeSet.add('streak-3');
  const playedTinHoc = allStuAttempts.some((a) => a.completed && a.subject === 'tin-hoc');
  const playedCongNghe = allStuAttempts.some((a) => a.completed && a.subject === 'cong-nghe');
  if (playedTinHoc && playedCongNghe) badgeSet.add('dual-subject');
  engagement.badges = [...badgeSet];

  const nextProfile = buildCleanProfilePayload(student, {
    avatarCreated: Boolean(existingProf?.avatarCreated ?? student.avatarCreated),
    avatar: existingProf?.avatar || student.avatar,
    stats: nextStats,
    inventory: existingProf?.inventory || student.inventory,
    engagement,
  });

  await setDoc(profRef, nextProfile);
  return { attempt: attemptDoc, stats: nextStats };
}

// =========================================================================
// LIVE CLASSROOM BOSS RAID (`robo_raids`) — MULTIPLAYER REALTIME
// =========================================================================

export async function createRaidRoomRealtime({
  hostName,
  title,
  subject = 'all',
  grade = 0,
  classFilter = 'all',
  bossName = 'Đại Ma Vương Siêu Cấp',
  bossColor = '#dc2626',
  bossMaxHp = 1500,
  questionIds = [],
  rewardCoins = 100,
}) {
  const id = `raid_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const code = String(Math.floor(1000 + Math.random() * 9000));
  const now = new Date().toISOString();

  const payload = {
    id,
    code,
    title: String(title || 'Đấu Trùm Cả Lớp 3D').slice(0, 150),
    hostName: String(hostName || 'Giáo viên').slice(0, 100),
    subject: ['all', 'tin-hoc', 'cong-nghe'].includes(subject) ? subject : 'all',
    grade: [0, 3, 4, 5].includes(Number(grade)) ? Number(grade) : 0,
    classFilter: String(classFilter || 'all').slice(0, 32),
    status: 'waiting',
    bossName: String(bossName || 'Đại Ma Vương').slice(0, 100),
    bossColor: String(bossColor || '#dc2626').slice(0, 32),
    bossMaxHp: Math.min(100000, Math.max(100, Number(bossMaxHp) || 1500)),
    bossHp: Math.min(100000, Math.max(100, Number(bossMaxHp) || 1500)),
    questionIds: (questionIds || []).slice(0, 100),
    players: {},
    recentHits: [],
    rewardCoins: Math.min(5000, Math.max(0, Number(rewardCoins) || 100)),
    createdAt: now,
    updatedAt: now,
  };

  await setDoc(doc(db, 'robo_raids', id), payload);
  return payload;
}

export async function updateRaidStatusRealtime(raidId, status) {
  await updateDoc(doc(db, 'robo_raids', raidId), {
    status,
    updatedAt: new Date().toISOString(),
  });
}

export async function updateRaidQuestionsRealtime(raidId, questionIds) {
  const cleanIds = Array.isArray(questionIds)
    ? [...new Set(questionIds.map((id) => String(id)))].slice(0, 100)
    : [];
  await updateDoc(doc(db, 'robo_raids', raidId), {
    questionIds: cleanIds,
    updatedAt: new Date().toISOString(),
  });
}

export async function deleteRaidRoomRealtime(raidId) {
  // Clean up lobby presence & chat subcollections before deleting the room doc
  try {
    const [presSnap, msgSnap] = await Promise.all([
      getDocsFromServer(collection(db, 'robo_raids', raidId, 'presence')),
      getDocsFromServer(collection(db, 'robo_raids', raidId, 'messages')),
    ]);
    const docsToDelete = [...presSnap.docs, ...msgSnap.docs];
    for (let i = 0; i < docsToDelete.length; i += 200) {
      const batch = writeBatch(db);
      docsToDelete.slice(i, i + 200).forEach((d) => batch.delete(d.ref));
      await batch.commit();
    }
  } catch (err) {
    console.warn('Subcollection cleanup note:', err?.message);
  }
  await deleteDoc(doc(db, 'robo_raids', raidId));
}

// -------------------------------------------------------------------------
// SHARED 3D BOSS RAID WAITING LOBBY: PRESENCE & REALTIME CHAT SUBCOLLECTIONS
// -------------------------------------------------------------------------

const BLOCKED_WORDS = [
  'địt', 'đụ', 'lồn', 'cặc', 'đéo', 'buồi', 'vãi lồn', 'vcl', 'vl', 'dm', 'đm', 'đmm',
  'ngu', 'óc chó', 'chó chết', 'súc vật', 'mất dạy', 'fuck', 'shit', 'bitch', 'asshole',
];

export function sanitizeLobbyChatText(raw) {
  let clean = String(raw || '').replace(/\s+/g, ' ').trim().slice(0, 120);
  if (!clean) return '';
  BLOCKED_WORDS.forEach((word) => {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(^|\\s)${escaped}(?=\\s|$|[!?.,])`, 'gi');
    clean = clean.replace(re, '$1***');
  });
  return clean;
}

export function subscribeRaidPresence(raidId, onData, onError) {
  if (!raidId) return () => {};
  return onSnapshot(
    collection(db, 'robo_raids', raidId, 'presence'),
    { includeMetadataChanges: false },
    (snap) => {
      const list = snap.docs.map((d) => ({ studentId: d.id, ...d.data() }));
      onData(list);
    },
    (err) => {
      console.error('subscribeRaidPresence error:', err);
      onError?.(err);
    }
  );
}

export function subscribeRaidMessages(raidId, onData, onError) {
  if (!raidId) return () => {};
  return onSnapshot(
    collection(db, 'robo_raids', raidId, 'messages'),
    { includeMetadataChanges: false },
    (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')))
        .slice(-60);
      onData(list);
    },
    (err) => {
      console.error('subscribeRaidMessages error:', err);
      onError?.(err);
    }
  );
}

export async function upsertRaidPresenceRealtime(raidId, student, state = {}) {
  if (!raidId || !student?.id) return;
  const av = student.avatar || DEFAULT_AVATAR;
  const payload = {
    studentId: student.id,
    name: String(student.fullName || 'Học sinh').slice(0, 100),
    nickname: String(av.nickname || student.fullName || 'Chiến Binh').slice(0, 64),
    classCode: String(student.classCode || student.className || '3A').slice(0, 32),
    avatar: {
      nickname: String(av.nickname || student.fullName || 'Chiến Binh').slice(0, 64),
      skinColor: String(av.skinColor || DEFAULT_AVATAR.skinColor).slice(0, 32),
      shirtColor: String(av.shirtColor || DEFAULT_AVATAR.shirtColor).slice(0, 32),
      pantsColor: String(av.pantsColor || DEFAULT_AVATAR.pantsColor).slice(0, 32),
      face: String(av.face || DEFAULT_AVATAR.face).slice(0, 32),
      hat: String(av.hat || DEFAULT_AVATAR.hat).slice(0, 32),
      weapon: String(av.weapon || DEFAULT_AVATAR.weapon).slice(0, 32),
      backItem: String(av.backItem || 'none').slice(0, 32),
      pet: String(av.pet || 'none').slice(0, 32),
    },
    x: Math.max(-20, Math.min(20, Number(state.x) || 0)),
    z: Math.max(-16, Math.min(18, Number(state.z) || 0)),
    rotY: Math.max(-50, Math.min(50, Number(state.rotY) || 0)),
    action: ['idle', 'walk', 'jump', 'celebrate', 'attack'].includes(state.action)
      ? state.action
      : 'idle',
    emote: String(state.emote || '').slice(0, 16),
    emoteAt: Math.max(0, Math.round(Number(state.emoteAt) || 0)),
    bubbleText: String(state.bubbleText || '').slice(0, 120),
    bubbleAt: Math.max(0, Math.round(Number(state.bubbleAt) || 0)),
    updatedAt: new Date().toISOString(),
  };

  await setDoc(doc(db, 'robo_raids', raidId, 'presence', student.id), payload);
}

export async function removeRaidPresenceRealtime(raidId, studentId) {
  if (!raidId || !studentId) return;
  await deleteDoc(doc(db, 'robo_raids', raidId, 'presence', studentId)).catch(() => {});
}

export async function sendRaidMessageRealtime(raidId, sender, text, emote = '') {
  const cleanText = sanitizeLobbyChatText(text);
  if (!raidId || !cleanText) return null;

  const isTeacher = sender?.role === 'teacher';
  const msgId = `msg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const payload = {
    id: msgId,
    senderId: String(sender?.id || sender?.username || 'guest').slice(0, 128),
    senderName: String(sender?.fullName || 'Người chơi').slice(0, 100),
    nickname: String(
      isTeacher
        ? `Thầy/Cô ${sender?.fullName || 'Giáo viên'}`
        : sender?.avatar?.nickname || sender?.fullName || 'Chiến Binh'
    ).slice(0, 64),
    classCode: String(isTeacher ? 'Giáo viên' : sender?.classCode || sender?.className || '').slice(0, 32),
    role: isTeacher ? 'teacher' : 'student',
    text: cleanText,
    emote: String(emote || '').slice(0, 16),
    createdAt: new Date().toISOString(),
  };

  await setDoc(doc(db, 'robo_raids', raidId, 'messages', msgId), payload);
  return payload;
}

export async function joinRaidRealtime(raidId, student) {
  const raidRef = doc(db, 'robo_raids', raidId);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(raidRef);
    if (!snap.exists()) throw new Error('Phòng Đấu Trùm không còn tồn tại!');
    const data = snap.data();
    const players = { ...(data.players || {}) };
    if (!players[student.id]) {
      players[student.id] = {
        studentId: student.id,
        name: student.fullName,
        nickname: student.avatar?.nickname || student.fullName,
        classCode: student.classCode,
        damage: 0,
        correct: 0,
        answered: 0,
        rewardClaimed: false,
      };
      tx.update(raidRef, {
        players,
        updatedAt: new Date().toISOString(),
      });
    }
  });
}

export async function submitRaidHitRealtime(raidId, student, { damage = 100, isCorrect = true }) {
  const raidRef = doc(db, 'robo_raids', raidId);
  return runTransaction(db, async (tx) => {
    const snap = await tx.get(raidRef);
    if (!snap.exists()) throw new Error('Phòng Đấu Trùm đã đóng!');
    const data = snap.data();
    if (data.status !== 'active') return { bossHp: data.bossHp, status: data.status };

    const players = { ...(data.players || {}) };
    const prevP = players[student.id] || {
      studentId: student.id,
      name: student.fullName,
      nickname: student.avatar?.nickname || student.fullName,
      classCode: student.classCode,
      damage: 0,
      correct: 0,
      answered: 0,
      rewardClaimed: false,
    };

    const actualDamage = isCorrect ? Math.max(0, Math.round(Number(damage) || 100)) : 0;
    const nextHp = Math.max(0, (Number(data.bossHp) || 0) - actualDamage);
    const nextStatus = nextHp <= 0 ? 'victory' : 'active';

    players[student.id] = {
      ...prevP,
      damage: (Number(prevP.damage) || 0) + actualDamage,
      correct: (Number(prevP.correct) || 0) + (isCorrect ? 1 : 0),
      answered: (Number(prevP.answered) || 0) + 1,
    };

    let recentHits = Array.isArray(data.recentHits) ? [...data.recentHits] : [];
    if (isCorrect) {
      recentHits.unshift({
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        studentName: student.fullName,
        classCode: student.classCode,
        damage: actualDamage,
        at: new Date().toISOString(),
      });
      recentHits = recentHits.slice(0, 15);
    }

    tx.update(raidRef, {
      bossHp: nextHp,
      status: nextStatus,
      players,
      recentHits,
      updatedAt: new Date().toISOString(),
    });

    return { bossHp: nextHp, status: nextStatus };
  });
}

export async function claimRaidRewardRealtime(raidId, student, rewardCoins = 100) {
  const raidRef = doc(db, 'robo_raids', raidId);
  const profRef = doc(db, 'robo_profiles', student.id);

  let alreadyClaimed = false;
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(raidRef);
    if (!snap.exists()) return;
    const data = snap.data();
    const players = { ...(data.players || {}) };
    if (players[student.id]?.rewardClaimed) {
      alreadyClaimed = true;
      return;
    }
    if (players[student.id]) {
      players[student.id] = { ...players[student.id], rewardClaimed: true };
      tx.update(raidRef, { players, updatedAt: new Date().toISOString() });
    }
  });

  if (alreadyClaimed) return { claimed: false };

  const profSnap = await getDocFromServer(profRef);
  const existing = profSnap.exists() ? profSnap.data() : null;
  const stats = { ...DEFAULT_STATS, ...(existing?.stats || student.stats || {}) };
  const engagement = normalizeEngagement(existing?.engagement || student.engagement);
  const bonusCoins = Number(rewardCoins) || 100;
  stats.coins += bonusCoins;
  stats.totalScore += bonusCoins * 2;
  stats.xp += 150;
  stats.level = Math.floor(stats.xp / 200) + 1;
  if (!engagement.badges.includes('raid-hero')) {
    engagement.badges = [...engagement.badges, 'raid-hero'];
  }

  const payload = buildCleanProfilePayload(student, {
    avatarCreated: Boolean(existing?.avatarCreated ?? student.avatarCreated),
    avatar: existing?.avatar || student.avatar,
    stats,
    inventory: existing?.inventory || student.inventory,
    engagement,
  });
  await setDoc(profRef, payload);
  return { claimed: true, bonusCoins };
}

// =========================================================================
// TEACHER CRUD: SHARED `students` & `classes` COLLECTIONS (STRICT SCHEMA)
// =========================================================================

async function ensureClassExists(classCode, teacherName = '') {
  const clean = String(classCode || '').trim().toUpperCase();
  if (!clean) return;
  const classRef = doc(db, 'classes', clean);
  const snap = await getDocFromServer(classRef);
  if (!snap.exists()) {
    await setDoc(classRef, {
      id: clean,
      classCode: clean,
      name: `Lớp ${clean}`,
      grade: extractGradeFromClassCode(clean),
      teacherName: String(teacherName || '').slice(0, 100),
      createdAt: new Date().toISOString(),
    });
  }
}

export async function createStudentInFirestore(data, teacherName = '') {
  const classCode = String(data.classCode || '3A').trim().toUpperCase();
  const studentName = String(data.studentName || '').trim();
  if (!studentName) throw new Error('Vui lòng nhập Họ và tên học sinh.');

  const now = new Date().toISOString();
  const id = `stu_${classCode}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  const studentCode = String(data.studentCode || `${classCode}-${Math.floor(10 + Math.random() * 89)}`).trim();
  const pin = String(data.pin || generatePin(6)).trim().toUpperCase();

  const docPayload = {
    id,
    studentName: studentName.slice(0, 100),
    classCode: classCode.slice(0, 32),
    studentCode: studentCode.slice(0, 64),
    gender: String(data.gender || 'Nam').slice(0, 20),
    pin: pin.slice(0, 32),
    note: String(data.note || '').slice(0, 500),
    createdAt: now,
  };

  await Promise.all([
    setDoc(doc(db, 'students', id), docPayload),
    ensureClassExists(classCode, teacherName),
  ]);
  return docPayload;
}

export async function bulkCreateStudentsInFirestore(items, teacherName = '') {
  const now = new Date().toISOString();
  const created = [];
  const classSet = new Set();
  const batch = writeBatch(db);

  items.forEach((item, idx) => {
    const studentName = String(item.studentName || '').trim();
    if (!studentName) return;
    const classCode = String(item.classCode || '3A').trim().toUpperCase();
    classSet.add(classCode);
    const id = `stu_${classCode}_${Date.now()}_${idx}`;
    const studentCode = String(item.studentCode || `${classCode}-${String(idx + 1).padStart(2, '0')}`).trim();
    const pin = String(item.pin || generatePin(6)).trim().toUpperCase();

    const docPayload = {
      id,
      studentName: studentName.slice(0, 100),
      classCode: classCode.slice(0, 32),
      studentCode: studentCode.slice(0, 64),
      gender: String(item.gender || 'Nam').slice(0, 20),
      pin: pin.slice(0, 32),
      note: '',
      createdAt: now,
    };
    batch.set(doc(db, 'students', id), docPayload);
    created.push(docPayload);
  });

  if (created.length > 0) {
    await batch.commit();
    await Promise.all([...classSet].map((c) => ensureClassExists(c, teacherName)));
  }
  return created;
}

export async function updateStudentInFirestore(student, updates) {
  const classCode = String(updates.classCode ?? student.classCode).trim().toUpperCase();
  const payload = {
    id: student.id,
    studentName: String(updates.studentName ?? student.fullName).trim().slice(0, 100),
    classCode: classCode.slice(0, 32),
    studentCode: String(updates.studentCode ?? student.studentCode ?? '').trim().slice(0, 64),
    gender: String(updates.gender ?? student.gender ?? 'Nam').slice(0, 20),
    pin: String(updates.pin ?? student.pin ?? generatePin(6)).trim().toUpperCase().slice(0, 32),
    note: String(updates.note ?? student.note ?? '').slice(0, 500),
    createdAt: student.createdAt || new Date().toISOString(),
  };

  await setDoc(doc(db, 'students', student.id), payload);
  if (updates.resetAvatar) {
    const profRef = doc(db, 'robo_profiles', student.id);
    const snap = await getDocFromServer(profRef);
    if (snap.exists()) {
      await updateDoc(profRef, { avatarCreated: false, updatedAt: new Date().toISOString() });
    }
  }
}

export async function deleteStudentInFirestore(studentId) {
  await deleteDoc(doc(db, 'students', studentId));
  await deleteDoc(doc(db, 'robo_profiles', studentId)).catch(() => {});
}

export async function awardBonusPointsRealtime(student, bonusPoints = 50) {
  const profRef = doc(db, 'robo_profiles', student.id);
  const snap = await getDocFromServer(profRef);
  const existing = snap.exists() ? snap.data() : null;
  const prevStats = existing?.stats || { ...DEFAULT_STATS };

  const nextStats = {
    ...prevStats,
    totalScore: Math.max(0, (Number(prevStats.totalScore) || 0) + bonusPoints),
    coins: Math.max(0, (Number(prevStats.coins) || 0) + Math.round(bonusPoints / 2)),
  };

  const payload = buildCleanProfilePayload(student, {
    avatarCreated: Boolean(existing?.avatarCreated ?? student.avatarCreated),
    avatar: existing?.avatar || student.avatar,
    stats: nextStats,
    inventory: existing?.inventory || student.inventory,
    engagement: existing?.engagement || student.engagement,
  });
  await setDoc(profRef, payload);
}

// =========================================================================
// TEACHER CRUD: `robo_questions` COLLECTION
// =========================================================================

export async function saveQuestionRealtime(mode, data) {
  const subject = data.subject === 'cong-nghe' ? 'cong-nghe' : 'tin-hoc';
  const grade = Number(data.grade) || 3;
  const lessonId =
    data.lessonId || `${subject === 'cong-nghe' ? 'cn' : 'th'}${grade}-adv`;
  const matchedLesson = ALL_LESSONS.find((l) => l.id === lessonId);
  const topic =
    data.topic || matchedLesson?.topic || TOPICS_BY_SUBJECT[subject]?.[0] || TOPICS[0];
  const lessonName =
    matchedLesson?.title || (data.isAdvanced ? `Nâng cao Lớp ${grade}` : 'Tổng hợp');
  const now = new Date().toISOString();
  const id = mode === 'edit' && data.id ? data.id : `q_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  const payload = {
    id,
    subject,
    grade,
    topic,
    lessonId,
    lessonName,
    difficulty: ['Dễ', 'Trung bình', 'Khó'].includes(data.difficulty) ? data.difficulty : 'Dễ',
    isAdvanced: Boolean(data.isAdvanced) || data.difficulty === 'Khó',
    question: String(data.question || '').trim().slice(0, 1000),
    options: (data.options || []).map((o) => String(o || '').trim()),
    correctIndex: Number(data.correctIndex) || 0,
    explanation: String(data.explanation || '').trim().slice(0, 1000),
    points: Math.min(1000, Math.max(10, Number(data.points) || 100)),
    createdAt: data.createdAt || now,
    updatedAt: now,
  };
  if (data.imageUrl && String(data.imageUrl).trim()) {
    payload.imageUrl = String(data.imageUrl).trim().slice(0, 195000);
  }

  await setDoc(doc(db, 'robo_questions', id), payload);
  return payload;
}

export async function bulkSaveQuestionsRealtime(items = []) {
  if (!Array.isArray(items) || items.length === 0) return [];
  const now = new Date().toISOString();
  const baseTs = Date.now();
  const created = [];

  const CHUNK = 150;
  for (let i = 0; i < items.length; i += CHUNK) {
    const batch = writeBatch(db);
    const slice = items.slice(i, i + CHUNK);
    slice.forEach((data, offset) => {
      const subject = data.subject === 'cong-nghe' ? 'cong-nghe' : 'tin-hoc';
      const grade = [3, 4, 5].includes(Number(data.grade)) ? Number(data.grade) : 3;
      const lessonId =
        String(data.lessonId || `${subject === 'cong-nghe' ? 'cn' : 'th'}${grade}-adv`).slice(0, 64);
      const matchedLesson = ALL_LESSONS.find((l) => l.id === lessonId);
      const topic = String(
        data.topic || matchedLesson?.topic || TOPICS_BY_SUBJECT[subject]?.[0] || TOPICS[0] || 'Tổng hợp'
      ).slice(0, 200);
      const lessonName = String(
        data.lessonName || matchedLesson?.title || (data.isAdvanced ? `Nâng cao Lớp ${grade}` : 'Tổng hợp')
      ).slice(0, 200);
      const difficulty = ['Dễ', 'Trung bình', 'Khó'].includes(data.difficulty)
        ? data.difficulty
        : 'Dễ';
      const cleanOptions = (data.options || [])
        .map((o) => String(o || '').trim().slice(0, 500))
        .filter(Boolean)
        .slice(0, 6);
      const cleanQuestion = String(data.question || '').trim().slice(0, 1000);
      if (!cleanQuestion || cleanOptions.length < 2) return;

      const idx = i + offset;
      const id = `q_${baseTs}_${idx}_${Math.random().toString(36).slice(2, 6)}`;
      const correctIndex = Math.min(
        cleanOptions.length - 1,
        Math.max(0, Math.round(Number(data.correctIndex) || 0))
      );

      const payload = {
        id,
        subject,
        grade,
        topic,
        lessonId,
        lessonName,
        difficulty,
        isAdvanced: Boolean(data.isAdvanced) || difficulty === 'Khó',
        question: cleanQuestion,
        options: cleanOptions,
        correctIndex,
        explanation: String(data.explanation || '').trim().slice(0, 1000),
        points: Math.min(1000, Math.max(10, Math.round(Number(data.points) || 100))),
        createdAt: now,
        updatedAt: now,
      };
      batch.set(doc(db, 'robo_questions', id), payload);
      created.push(payload);
    });
    await batch.commit();
  }
  return created;
}

export async function deleteQuestionRealtime(questionId) {
  await deleteDoc(doc(db, 'robo_questions', questionId));
}

// =========================================================================
// GÓI 5: TIMED ASSIGNMENTS / 15-MIN QUIZZES (`robo_assignments` & `robo_submissions`)
// =========================================================================

export async function createAssignmentRealtime({
  title,
  description = '',
  hostName,
  classFilter = 'all',
  subject = 'all',
  grade = 0,
  durationMinutes = 15,
  dueDate = '',
  showAnswersAfterSubmit = true,
  questionIds = [],
}) {
  const id = `asg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const now = new Date().toISOString();
  const payload = {
    id,
    title: String(title || 'Kiểm tra 15 phút').trim().slice(0, 200),
    description: String(description || '').trim().slice(0, 500),
    hostName: String(hostName || 'Giáo viên').slice(0, 100),
    classFilter: String(classFilter || 'all').slice(0, 32),
    subject: ['all', 'tin-hoc', 'cong-nghe'].includes(subject) ? subject : 'all',
    grade: [0, 3, 4, 5].includes(Number(grade)) ? Number(grade) : 0,
    durationMinutes: Math.min(180, Math.max(1, Math.round(Number(durationMinutes) || 15))),
    dueDate: String(dueDate || '').slice(0, 64),
    status: 'open',
    showAnswersAfterSubmit: Boolean(showAnswersAfterSubmit),
    questionIds: (questionIds || []).slice(0, 100),
    createdAt: now,
    updatedAt: now,
  };
  await setDoc(doc(db, 'robo_assignments', id), payload);
  return payload;
}

export async function updateAssignmentStatusRealtime(assignId, status) {
  await updateDoc(doc(db, 'robo_assignments', assignId), {
    status: status === 'closed' ? 'closed' : 'open',
    updatedAt: new Date().toISOString(),
  });
}

export async function deleteAssignmentRealtime(assignId) {
  await deleteDoc(doc(db, 'robo_assignments', assignId));
}

export async function submitAssignmentRealtime(student, assignment, { answers = [], durationSeconds = 0 }) {
  const totalQuestions = Math.max(1, answers.length);
  const correctCount = answers.filter((a) => a.correct).length;
  const score10 = Number(((correctCount / totalQuestions) * 10).toFixed(1));
  const evaluation =
    score10 >= 8 ? 'Hoàn thành tốt' : score10 >= 5 ? 'Hoàn thành' : 'Cần cố gắng';

  const id = `sub_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const now = new Date().toISOString();

  const payload = {
    id,
    assignmentId: assignment.id,
    assignmentTitle: String(assignment.title || '').slice(0, 200),
    studentId: student.id,
    studentName: String(student.fullName || 'Học sinh').slice(0, 100),
    classCode: String(student.classCode || student.className || '').slice(0, 32),
    score10,
    correctCount,
    totalQuestions,
    durationSeconds: Math.max(0, Math.round(Number(durationSeconds) || 0)),
    evaluation,
    answers: answers.slice(0, 100).map((a) => ({
      questionId: String(a.questionId || ''),
      selectedIndex: Number(a.selectedIndex ?? -1),
      correct: Boolean(a.correct),
    })),
    submittedAt: now,
  };

  await setDoc(doc(db, 'robo_submissions', id), payload);
  // Reward student for completing timed quiz!
  const bonusCoins = Math.round(score10 * 10) + 20;
  await awardMinigameRewardRealtime(student, {
    coins: bonusCoins,
    xp: Math.round(score10 * 12) + 30,
    score: Math.round(score10 * 30),
  }).catch(() => {});

  return { submission: payload, bonusCoins };
}

// =========================================================================
// GÓI 7: 4-TEAM BATTLE (`robo_team_battles`) & 1V1 SPEED DUELS (`robo_duels`)
// =========================================================================

const DEFAULT_TEAMS_META = [
  { id: 't1', name: 'Tổ 1 — Lửa Đỏ', color: '#ef4444', emoji: '🔴' },
  { id: 't2', name: 'Tổ 2 — Sấm Xanh', color: '#3b82f6', emoji: '🔵' },
  { id: 't3', name: 'Tổ 3 — Rừng Xanh', color: '#10b981', emoji: '🟢' },
  { id: 't4', name: 'Tổ 4 — Tia Chớp Vàng', color: '#eab308', emoji: '🟡' },
];

export async function createTeamBattleRealtime({
  title,
  hostName,
  subject = 'all',
  grade = 0,
  classFilter = 'all',
  teamCount = 4,
  targetScore = 1000,
  questionIds = [],
}) {
  const id = `tb_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const code = String(Math.floor(1000 + Math.random() * 9000));
  const now = new Date().toISOString();
  const safeTeamCount = [2, 3, 4].includes(Number(teamCount)) ? Number(teamCount) : 4;

  const teams = {};
  DEFAULT_TEAMS_META.slice(0, safeTeamCount).forEach((t) => {
    teams[t.id] = { ...t, score: 0, correct: 0 };
  });

  const payload = {
    id,
    code,
    title: String(title || 'Thi Đấu Kéo Co 4 Tổ!').trim().slice(0, 150),
    hostName: String(hostName || 'Giáo viên').slice(0, 100),
    subject: ['all', 'tin-hoc', 'cong-nghe'].includes(subject) ? subject : 'all',
    grade: [0, 3, 4, 5].includes(Number(grade)) ? Number(grade) : 0,
    classFilter: String(classFilter || 'all').slice(0, 32),
    teamCount: safeTeamCount,
    targetScore: Math.min(50000, Math.max(100, Math.round(Number(targetScore) || 1000))),
    status: 'waiting',
    questionIds: (questionIds || []).slice(0, 100),
    teams,
    players: {},
    winnerTeamId: '',
    createdAt: now,
    updatedAt: now,
  };
  await setDoc(doc(db, 'robo_team_battles', id), payload);
  return payload;
}

export async function updateTeamBattleStatusRealtime(battleId, status) {
  await updateDoc(doc(db, 'robo_team_battles', battleId), {
    status: ['waiting', 'active', 'finished'].includes(status) ? status : 'active',
    updatedAt: new Date().toISOString(),
  });
}

export async function deleteTeamBattleRealtime(battleId) {
  await deleteDoc(doc(db, 'robo_team_battles', battleId));
}

export async function joinTeamBattleRealtime(battleId, student, teamId) {
  const ref = doc(db, 'robo_team_battles', battleId);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists()) throw new Error('Phòng Đấu Tổ không tồn tại!');
    const data = snap.data();
    const players = { ...(data.players || {}) };
    players[student.id] = {
      studentId: student.id,
      name: student.fullName,
      classCode: student.classCode,
      teamId,
      score: players[student.id]?.score || 0,
      correct: players[student.id]?.correct || 0,
    };
    tx.update(ref, { players, updatedAt: new Date().toISOString() });
  });
}

export async function submitTeamAnswerRealtime(battleId, student, teamId, isCorrect, pts = 100) {
  const ref = doc(db, 'robo_team_battles', battleId);
  return runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists()) throw new Error('Phòng Đấu Tổ đã đóng!');
    const data = snap.data();
    if (data.status !== 'active') return data;

    const teams = { ...(data.teams || {}) };
    const players = { ...(data.players || {}) };
    const gained = isCorrect ? Math.max(10, Math.round(pts)) : 0;

    if (teams[teamId]) {
      teams[teamId] = {
        ...teams[teamId],
        score: (Number(teams[teamId].score) || 0) + gained,
        correct: (Number(teams[teamId].correct) || 0) + (isCorrect ? 1 : 0),
      };
    }

    const prevP = players[student.id] || {
      studentId: student.id,
      name: student.fullName,
      classCode: student.classCode,
      teamId,
      score: 0,
      correct: 0,
    };
    players[student.id] = {
      ...prevP,
      teamId,
      score: (Number(prevP.score) || 0) + gained,
      correct: (Number(prevP.correct) || 0) + (isCorrect ? 1 : 0),
    };

    let nextStatus = data.status;
    let winnerTeamId = data.winnerTeamId || '';
    if (teams[teamId] && teams[teamId].score >= (Number(data.targetScore) || 1000)) {
      nextStatus = 'finished';
      winnerTeamId = teamId;
    }

    tx.update(ref, {
      teams,
      players,
      status: nextStatus,
      winnerTeamId,
      updatedAt: new Date().toISOString(),
    });
    return { status: nextStatus, winnerTeamId, teamScore: teams[teamId]?.score || 0 };
  });
}

export async function createDuelChallengeRealtime({ raidId = '', challenger, opponent, questionIds = [] }) {
  const id = `duel_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const now = new Date().toISOString();
  const payload = {
    id,
    raidId: String(raidId || '').slice(0, 128),
    challengerId: challenger.id,
    challengerName: String(challenger.fullName || challenger.name || 'Học sinh').slice(0, 100),
    challengerClass: String(challenger.classCode || '').slice(0, 32),
    opponentId: opponent.studentId || opponent.id,
    opponentName: String(opponent.name || opponent.fullName || 'Bạn học').slice(0, 100),
    opponentClass: String(opponent.classCode || '').slice(0, 32),
    status: 'pending',
    questionIds: (questionIds || []).slice(0, 10),
    scores: {
      [challenger.id]: { score: 0, correct: 0, finished: false },
      [opponent.studentId || opponent.id]: { score: 0, correct: 0, finished: false },
    },
    winnerId: '',
    createdAt: now,
    updatedAt: now,
  };
  await setDoc(doc(db, 'robo_duels', id), payload);
  return payload;
}

export async function respondDuelChallengeRealtime(duelId, accept = true) {
  await updateDoc(doc(db, 'robo_duels', duelId), {
    status: accept ? 'active' : 'declined',
    updatedAt: new Date().toISOString(),
  });
}

export async function submitDuelResultRealtime(duelId, student, { score = 0, correct = 0 }) {
  const ref = doc(db, 'robo_duels', duelId);
  const res = await runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists()) return null;
    const data = snap.data();
    const scores = { ...(data.scores || {}) };
    scores[student.id] = {
      score: Math.max(0, Math.round(Number(score) || 0)),
      correct: Math.max(0, Math.round(Number(correct) || 0)),
      finished: true,
    };
    const p1 = scores[data.challengerId];
    const p2 = scores[data.opponentId];
    let nextStatus = data.status;
    let winnerId = data.winnerId || '';
    if (p1?.finished && p2?.finished) {
      nextStatus = 'finished';
      if (p1.score > p2.score) winnerId = data.challengerId;
      else if (p2.score > p1.score) winnerId = data.opponentId;
      else winnerId = 'draw';
    }
    tx.update(ref, {
      scores,
      status: nextStatus,
      winnerId,
      updatedAt: new Date().toISOString(),
    });
    return { status: nextStatus, winnerId };
  });

  if (res?.status === 'finished' && (res.winnerId === student.id || res.winnerId === 'draw')) {
    await awardMinigameRewardRealtime(student, {
      coins: res.winnerId === student.id ? 50 : 25,
      xp: 40,
      score: Number(score) || 100,
    }).catch(() => {});
  }
  return res;
}

// =========================================================================
// LIVE COMPUTATIONS: INDIVIDUAL & CLASS COMPETITION LEADERBOARDS + ANALYTICS
// =========================================================================

export function computeLeaderboard(students, attempts, { className = 'all', subject = 'all' } = {}) {
  let list = [...students];
  if (className && className !== 'all') {
    list = list.filter((s) => s.classCode === className);
  }

  return list
    .map((s) => {
      let stuAtt = attempts.filter((a) => a.studentId === s.id);
      if (subject && subject !== 'all') {
        stuAtt = stuAtt.filter((a) => (a.subject || 'tin-hoc') === subject);
      }
      const totalQ = stuAtt.reduce((acc, a) => acc + (a.totalQuestions || 0), 0);
      const correctQ = stuAtt.reduce((acc, a) => acc + (a.correctCount || 0), 0);
      const accuracy = totalQ > 0 ? Math.round((correctQ / totalQ) * 100) : 0;

      const score =
        subject === 'all'
          ? s.stats?.totalScore || 0
          : stuAtt.reduce((acc, a) => acc + (a.score || 0), 0);
      const stars =
        subject === 'all'
          ? s.stats?.stars || 0
          : Object.values(
              stuAtt.reduce((map, a) => {
                map[a.stageId] = Math.max(map[a.stageId] || 0, a.stars || 0);
                return map;
              }, {})
            ).reduce((a, b) => a + b, 0);
      const monsters =
        subject === 'all'
          ? s.stats?.monstersDefeated || 0
          : stuAtt.reduce((acc, a) => acc + (a.monstersDefeated || 0), 0);

      return {
        id: s.id,
        fullName: s.fullName,
        studentCode: s.studentCode,
        className: s.classCode,
        grade: s.grade,
        avatar: s.avatar,
        avatarCreated: s.avatarCreated,
        streakCount: s.engagement?.streakCount || 0,
        badges: s.engagement?.badges || [],
        totalScore: score,
        coins: s.stats?.coins || 0,
        xp: s.stats?.xp || 0,
        level: s.stats?.level || 1,
        stars,
        monstersDefeated: monsters,
        stagesCompleted:
          subject === 'all'
            ? s.stats?.stagesCompleted?.length || 0
            : new Set(stuAtt.filter((a) => a.completed).map((a) => a.stageId)).size,
        attemptsCount: stuAtt.length,
        accuracy,
      };
    })
    .sort((a, b) => b.totalScore - a.totalScore || b.stars - a.stars || b.accuracy - a.accuracy);
}

export function computeClassLeaderboard(students, attempts, subject = 'all') {
  const individual = computeLeaderboard(students, attempts, { className: 'all', subject });
  const map = {};

  individual.forEach((stu) => {
    const cls = stu.className || 'Khác';
    if (!map[cls]) {
      map[cls] = {
        className: cls,
        studentCount: 0,
        participatingCount: 0,
        totalScore: 0,
        totalStars: 0,
        totalMonsters: 0,
        totalAttempts: 0,
        accSum: 0,
        accCount: 0,
        mvp: null,
      };
    }
    const row = map[cls];
    row.studentCount += 1;
    if (stu.avatarCreated || stu.attemptsCount > 0 || stu.totalScore > 0) {
      row.participatingCount += 1;
    }
    row.totalScore += stu.totalScore;
    row.totalStars += stu.stars;
    row.totalMonsters += stu.monstersDefeated;
    row.totalAttempts += stu.attemptsCount;
    if (stu.attemptsCount > 0) {
      row.accSum += stu.accuracy;
      row.accCount += 1;
    }
    if (!row.mvp || stu.totalScore > row.mvp.totalScore) {
      row.mvp = { fullName: stu.fullName, totalScore: stu.totalScore, avatar: stu.avatar };
    }
  });

  return Object.values(map)
    .map((c) => ({
      ...c,
      avgScore: c.studentCount > 0 ? Math.round(c.totalScore / c.studentCount) : 0,
      avgAccuracy: c.accCount > 0 ? Math.round(c.accSum / c.accCount) : 0,
    }))
    .sort((a, b) => b.totalScore - a.totalScore || b.totalStars - a.totalStars || a.className.localeCompare(b.className, 'vi'));
}

export function computeAnalytics(students, questions, attempts, subject = 'all') {
  const scopedAttempts =
    subject === 'all'
      ? attempts
      : attempts.filter((a) => (a.subject || 'tin-hoc') === subject);
  const scopedQuestions =
    subject === 'all'
      ? questions
      : questions.filter((q) => (q.subject || 'tin-hoc') === subject);

  const totalQ = scopedAttempts.reduce((acc, a) => acc + (a.totalQuestions || 0), 0);
  const correctQ = scopedAttempts.reduce((acc, a) => acc + (a.correctCount || 0), 0);
  const avgAccuracy = totalQ > 0 ? Math.round((correctQ / totalQ) * 100) : 0;

  const activeTopics = subject === 'all' ? TOPICS : TOPICS_BY_SUBJECT[subject] || TOPICS;
  const topicMap = {};
  activeTopics.forEach((t) => {
    topicMap[t] = { topic: t, total: 0, correct: 0, accuracy: 0 };
  });
  const questionMissMap = {};

  scopedAttempts.forEach((a) => {
    (a.answers || []).forEach((ans) => {
      const t = ans.topic || 'Khác';
      if (!topicMap[t]) topicMap[t] = { topic: t, total: 0, correct: 0, accuracy: 0 };
      topicMap[t].total += 1;
      if (ans.correct) topicMap[t].correct += 1;
      if (ans.questionId) {
        if (!questionMissMap[ans.questionId]) {
          questionMissMap[ans.questionId] = { questionId: ans.questionId, total: 0, wrong: 0 };
        }
        questionMissMap[ans.questionId].total += 1;
        if (!ans.correct) questionMissMap[ans.questionId].wrong += 1;
      }
    });
  });

  const topicStats = Object.values(topicMap).map((item) => ({
    ...item,
    shortTopic: item.topic.length > 22 ? item.topic.slice(0, 20) + '…' : item.topic,
    accuracy: item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0,
  }));

  const classMap = {};
  students.forEach((s) => {
    if (!classMap[s.classCode]) {
      classMap[s.classCode] = {
        className: s.classCode,
        studentCount: 0,
        activeCount: 0,
        totalScore: 0,
        totalQ: 0,
        correctQ: 0,
      };
    }
    classMap[s.classCode].studentCount += 1;
    if (s.avatarCreated) classMap[s.classCode].activeCount += 1;
    const stuAtt = scopedAttempts.filter((a) => a.studentId === s.id);
    const sc =
      subject === 'all'
        ? s.stats?.totalScore || 0
        : stuAtt.reduce((sum, a) => sum + (a.score || 0), 0);
    classMap[s.classCode].totalScore += sc;
    stuAtt.forEach((a) => {
      classMap[s.classCode].totalQ += a.totalQuestions || 0;
      classMap[s.classCode].correctQ += a.correctCount || 0;
    });
  });

  const classStats = Object.values(classMap)
    .map((c) => ({
      className: c.className,
      studentCount: c.studentCount,
      activeCount: c.activeCount,
      avgScore: c.studentCount > 0 ? Math.round(c.totalScore / c.studentCount) : 0,
      accuracy: c.totalQ > 0 ? Math.round((c.correctQ / c.totalQ) * 100) : 0,
    }))
    .sort((a, b) => a.className.localeCompare(b.className, 'vi'));

  const hardestQuestions = Object.values(questionMissMap)
    .filter((q) => q.wrong > 0)
    .map((item) => {
      const qObj = questions.find((q) => q.id === item.questionId);
      return {
        ...item,
        wrongRate: Math.round((item.wrong / item.total) * 100),
        question: qObj?.question || '(Câu hỏi đã xóa)',
        subject: qObj?.subject || 'tin-hoc',
        grade: qObj?.grade || 3,
        lessonName: qObj?.lessonName || '',
        topic: qObj?.topic || '-',
      };
    })
    .sort((a, b) => b.wrongRate - a.wrongRate || b.wrong - a.wrong)
    .slice(0, 6);

  const studentReports = students.map((s) => {
    const stuAtt = scopedAttempts.filter((a) => a.studentId === s.id);
    const tq = stuAtt.reduce((acc, a) => acc + (a.totalQuestions || 0), 0);
    const cq = stuAtt.reduce((acc, a) => acc + (a.correctCount || 0), 0);
    const acc = tq > 0 ? Math.round((cq / tq) * 100) : 0;
    const completedSet = new Set(stuAtt.filter((a) => a.completed).map((a) => a.stageId));
    const stars = Object.values(
      stuAtt.reduce((map, a) => {
        map[a.stageId] = Math.max(map[a.stageId] || 0, a.stars || 0);
        return map;
      }, {})
    ).reduce((a, b) => a + b, 0);

    let evaluation = 'Chưa tham gia';
    if (stuAtt.length > 0) {
      if (acc >= 80 && stars >= 2) evaluation = 'Hoàn thành tốt';
      else if (acc >= 50) evaluation = 'Hoàn thành';
      else evaluation = 'Cần cố gắng';
    }
    return {
      id: s.id,
      fullName: s.fullName,
      studentCode: s.studentCode,
      className: s.classCode,
      grade: s.grade,
      avatarCreated: s.avatarCreated,
      attemptsCount: stuAtt.length,
      totalScore:
        subject === 'all'
          ? s.stats?.totalScore || 0
          : stuAtt.reduce((sum, a) => sum + (a.score || 0), 0),
      stars: subject === 'all' ? s.stats?.stars || 0 : stars,
      monstersDefeated: stuAtt.reduce((sum, a) => sum + (a.monstersDefeated || 0), 0),
      stagesCompleted:
        subject === 'all'
          ? s.stats?.stagesCompleted?.length || 0
          : completedSet.size,
      accuracy: acc,
      evaluation,
    };
  });

  return {
    summary: {
      totalStudents: students.length,
      studentsWithAvatar: students.filter((s) => s.avatarCreated).length,
      totalQuestions: scopedQuestions.length,
      tinHocQuestions: questions.filter((q) => (q.subject || 'tin-hoc') === 'tin-hoc').length,
      congNgheQuestions: questions.filter((q) => q.subject === 'cong-nghe').length,
      totalAttempts: scopedAttempts.length,
      avgAccuracy,
      totalMonstersDefeated: scopedAttempts.reduce((acc, a) => acc + (a.monstersDefeated || 0), 0),
    },
    topicStats,
    classStats,
    hardestQuestions,
    studentReports,
  };
}
