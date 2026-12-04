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
} from 'firebase/firestore';
import { db } from './config';
import {
  ALL_INITIAL_QUESTIONS,
  ALL_LESSONS,
  STAGES,
  TOPICS,
  TOPICS_BY_SUBJECT,
} from '../curriculum/index';

export const DEFAULT_AVATAR = {
  nickname: 'Chiến Binh Tri Thức',
  skinColor: '#fbbf24',
  shirtColor: '#2563eb',
  pantsColor: '#1e293b',
  face: 'happy',
  hat: 'cap',
  weapon: 'sword',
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

// =========================================================================
// REALTIME SUBSCRIPTIONS (100% Firestore onSnapshot, ZERO persistent cache)
// =========================================================================

export function subscribeStudents(onData, onError) {
  return onSnapshot(
    collection(db, 'students'),
    { includeMetadataChanges: false },
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      list.sort((a, b) =>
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

export function subscribeSingleProfile(studentId, onData, onError) {
  if (!studentId) return () => {};
  return onSnapshot(
    doc(db, 'robo_profiles', studentId),
    { includeMetadataChanges: false },
    (snap) => {
      onData(snap.exists() ? { studentId: snap.id, ...snap.data() } : null);
    },
    (err) => {
      console.error('subscribeSingleProfile error:', err);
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

// =========================================================================
// SERVER-AUTHORITATIVE LOGIN (getDocFromServer / getDocsFromServer — NO CACHE)
// =========================================================================

export async function loginTeacherServer(username, password) {
  const cleanUser = String(username || '').trim();
  const cleanPass = String(password || '').trim();
  if (!cleanUser || !cleanPass) {
    throw new Error('Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu giáo viên!');
  }

  // First try direct doc lookup from server
  let matched = null;
  const directSnap = await getDocFromServer(doc(db, 'teachers', cleanUser));
  if (directSnap.exists()) {
    matched = { username: directSnap.id, ...directSnap.data() };
  } else {
    // Fallback case-insensitive lookup directly from Firestore server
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

  // Fetch student's realtime 3D profile directly from Firestore server
  const profSnap = await getDocFromServer(doc(db, 'robo_profiles', studentDoc.id));
  const profileDoc = profSnap.exists() ? profSnap.data() : null;

  return normalizeStudent(studentDoc, profileDoc);
}

// =========================================================================
// SEED 282 SGK QUESTIONS TO FIRESTORE (IF EMPTY OR ON TEACHER REQUEST)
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
// STUDENT PROFILE (3D AVATAR & STATS) — REALTIME WRITES
// =========================================================================

export async function saveStudentAvatarRealtime(student, avatar) {
  const profRef = doc(db, 'robo_profiles', student.id);
  const snap = await getDocFromServer(profRef);
  const existing = snap.exists() ? snap.data() : null;

  const cleanAvatar = {
    nickname: String(avatar?.nickname || student.fullName).trim().slice(0, 24),
    skinColor: String(avatar?.skinColor || DEFAULT_AVATAR.skinColor),
    shirtColor: String(avatar?.shirtColor || DEFAULT_AVATAR.shirtColor),
    pantsColor: String(avatar?.pantsColor || DEFAULT_AVATAR.pantsColor),
    face: String(avatar?.face || DEFAULT_AVATAR.face),
    hat: String(avatar?.hat || DEFAULT_AVATAR.hat),
    weapon: String(avatar?.weapon || DEFAULT_AVATAR.weapon),
  };

  const payload = {
    studentId: student.id,
    studentName: student.fullName,
    classCode: student.classCode,
    grade: extractGradeFromClassCode(student.classCode),
    avatarCreated: true,
    avatar: cleanAvatar,
    stats: existing?.stats || { ...DEFAULT_STATS },
    updatedAt: new Date().toISOString(),
  };

  await setDoc(profRef, payload);
  return {
    ...student,
    avatarCreated: true,
    avatar: cleanAvatar,
    stats: payload.stats,
  };
}

export async function saveAttemptRealtime(student, payload) {
  const stage = STAGES.find((s) => s.id === payload.stageId) || STAGES[0];
  const now = new Date().toISOString();
  const attemptId = `att_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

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
    score: Math.max(0, Math.round(Number(payload.score) || 0)),
    coinsEarned: Math.max(0, Math.round(Number(payload.coinsEarned) || 0)),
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

  // 1. Write new attempt directly to Firestore
  await setDoc(doc(db, 'robo_attempts', attemptId), attemptDoc);

  // 2. Compute fresh cumulative stats directly from server profile + attempts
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

  const nextProfile = {
    studentId: student.id,
    studentName: student.fullName,
    classCode: student.classCode,
    grade: extractGradeFromClassCode(student.classCode),
    avatarCreated: Boolean(existingProf?.avatarCreated ?? student.avatarCreated),
    avatar: existingProf?.avatar || student.avatar || { ...DEFAULT_AVATAR },
    stats: nextStats,
    updatedAt: now,
  };

  await setDoc(profRef, nextProfile);
  return { attempt: attemptDoc, stats: nextStats };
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

  // Strictly match existing Firestore security rule hasOnly for `students`!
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
  const now = new Date().toISOString();

  const nextStats = {
    ...prevStats,
    totalScore: Math.max(0, (Number(prevStats.totalScore) || 0) + bonusPoints),
    coins: Math.max(0, (Number(prevStats.coins) || 0) + Math.round(bonusPoints / 2)),
  };

  await setDoc(profRef, {
    studentId: student.id,
    studentName: student.fullName,
    classCode: student.classCode,
    grade: extractGradeFromClassCode(student.classCode),
    avatarCreated: Boolean(existing?.avatarCreated ?? student.avatarCreated),
    avatar: existing?.avatar || student.avatar || { ...DEFAULT_AVATAR },
    stats: nextStats,
    updatedAt: now,
  });
}

// =========================================================================
// TEACHER CRUD: `robo_questions` COLLECTION (REALTIME)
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

  await setDoc(doc(db, 'robo_questions', id), payload);
  return payload;
}

export async function deleteQuestionRealtime(questionId) {
  await deleteDoc(doc(db, 'robo_questions', questionId));
}

// =========================================================================
// LIVE COMPUTATIONS (PURE FUNCTIONS OVER REALTIME SNAPSHOTS)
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
