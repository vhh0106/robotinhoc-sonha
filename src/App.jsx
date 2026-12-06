import React, { useEffect, useMemo, useState } from 'react';
import LoginScreen from './components/LoginScreen';
import StudentPortal from './components/StudentPortal';
import TeacherDashboard from './components/TeacherDashboard';
import {
  ALL_LESSONS,
  STAGES,
  SUBJECTS,
  TOPICS,
  TOPICS_BY_SUBJECT,
} from './curriculum/index';
import {
  normalizeStudent,
  seedCurriculumQuestionsIfEmpty,
  subscribeAssignments,
  subscribeAttempts,
  subscribeClasses,
  subscribeDuels,
  subscribeProfiles,
  subscribeQuestions,
  subscribeRaids,
  subscribeStudents,
  subscribeSubmissions,
  subscribeTeachers,
  subscribeTeamBattles,
} from './firebase/realtimeService';

export default function App() {
  // Strictly in-memory session — ZERO localStorage / sessionStorage caching!
  const [session, setSession] = useState(null); // null | { role: 'teacher', teacher } | { role: 'student', studentId, fallbackUser }

  // 100% live Firestore onSnapshot state
  const [rawStudents, setRawStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [profilesMap, setProfilesMap] = useState({});
  const [questions, setQuestions] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [raids, setRaids] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [teamBattles, setTeamBattles] = useState([]);
  const [duels, setDuels] = useState([]);
  const [booting, setBooting] = useState(true);
  const [syncError, setSyncError] = useState('');
  const [lastSyncAt, setLastSyncAt] = useState(null);

  useEffect(() => {
    let loadedFlags = { students: false, classes: false, teachers: false };
    const markReady = (key) => {
      loadedFlags[key] = true;
      setLastSyncAt(new Date());
      if (loadedFlags.students && loadedFlags.classes && loadedFlags.teachers) {
        setBooting(false);
      }
    };

    const handleErr = (err) => {
      setSyncError(err?.message || 'Lỗi kết nối Firestore Realtime');
      setBooting(false);
    };

    const unsubStudents = subscribeStudents((data) => {
      setRawStudents(data);
      markReady('students');
    }, handleErr);

    const unsubClasses = subscribeClasses((data) => {
      setClasses(data);
      markReady('classes');
    }, handleErr);

    const unsubTeachers = subscribeTeachers((data) => {
      setTeachers(data);
      markReady('teachers');
    }, handleErr);

    const unsubProfiles = subscribeProfiles((map) => {
      setProfilesMap(map);
      setLastSyncAt(new Date());
    }, (err) => console.warn('robo_profiles listener warning:', err?.message));

    const unsubQuestions = subscribeQuestions((list) => {
      setQuestions(list);
      setLastSyncAt(new Date());
    }, (err) => console.warn('robo_questions listener warning:', err?.message));

    const unsubAttempts = subscribeAttempts((list) => {
      setAttempts(list);
      setLastSyncAt(new Date());
    }, (err) => console.warn('robo_attempts listener warning:', err?.message));

    const unsubRaids = subscribeRaids((list) => {
      setRaids(list);
      setLastSyncAt(new Date());
    }, (err) => console.warn('robo_raids listener warning:', err?.message));

    const unsubAssignments = subscribeAssignments((list) => {
      setAssignments(list);
      setLastSyncAt(new Date());
    }, (err) => console.warn('robo_assignments listener warning:', err?.message));

    const unsubSubmissions = subscribeSubmissions((list) => {
      setSubmissions(list);
      setLastSyncAt(new Date());
    }, (err) => console.warn('robo_submissions listener warning:', err?.message));

    const unsubTeamBattles = subscribeTeamBattles((list) => {
      setTeamBattles(list);
      setLastSyncAt(new Date());
    }, (err) => console.warn('robo_team_battles listener warning:', err?.message));

    const unsubDuels = subscribeDuels((list) => {
      setDuels(list);
      setLastSyncAt(new Date());
    }, (err) => console.warn('robo_duels listener warning:', err?.message));

    // Seed the 282 SGK questions into Firestore once if robo_questions is empty
    seedCurriculumQuestionsIfEmpty().catch((err) => {
      console.warn('Seed questions note:', err?.message);
    });

    return () => {
      unsubStudents();
      unsubClasses();
      unsubTeachers();
      unsubProfiles();
      unsubQuestions();
      unsubAttempts();
      unsubRaids();
      unsubAssignments();
      unsubSubmissions();
      unsubTeamBattles();
      unsubDuels();
    };
  }, []);

  // Merge shared `students` docs with live `robo_profiles` docs reactively
  const students = useMemo(
    () => rawStudents.map((raw) => normalizeStudent(raw, profilesMap[raw.id])),
    [rawStudents, profilesMap]
  );

  // Live current user derived directly from realtime Firestore snapshots!
  const activeStudent = useMemo(() => {
    if (session?.role !== 'student') return null;
    const live = students.find((s) => s.id === session.studentId);
    return live || session.fallbackUser || null;
  }, [session, students]);

  const handleLogin = (loggedInUser) => {
    if (loggedInUser.role === 'teacher') {
      setSession({ role: 'teacher', teacher: loggedInUser });
    } else {
      setSession({
        role: 'student',
        studentId: loggedInUser.id,
        fallbackUser: loggedInUser,
      });
    }
  };

  const handleLogout = () => {
    setSession(null);
  };

  if (booting) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white gap-3 p-4 text-center">
        <div className="text-5xl animate-bounce">🔥</div>
        <div className="font-game text-xl font-bold text-sky-300">
          Đang kết nối Realtime Firebase Firestore (Không bộ nhớ đệm)...
        </div>
        <div className="text-xs text-slate-400">
          Trường Tiểu học Sơn Hạ • gen-lang-client-0677896995
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <LoginScreen
        students={students}
        classes={classes}
        teachersCount={teachers.length}
        questionsCount={questions.length}
        syncError={syncError}
        onLogin={handleLogin}
      />
    );
  }

  if (session.role === 'teacher') {
    return (
      <TeacherDashboard
        user={session.teacher}
        students={students}
        classes={classes}
        teachers={teachers}
        questions={questions}
        attempts={attempts}
        raids={raids}
        assignments={assignments}
        submissions={submissions}
        teamBattles={teamBattles}
        subjects={SUBJECTS}
        topics={TOPICS}
        topicsBySubject={TOPICS_BY_SUBJECT}
        lessons={ALL_LESSONS}
        stages={STAGES}
        lastSyncAt={lastSyncAt}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <StudentPortal
      user={activeStudent}
      students={students}
      questions={questions}
      attempts={attempts}
      raids={raids}
      assignments={assignments}
      submissions={submissions}
      teamBattles={teamBattles}
      duels={duels}
      subjects={SUBJECTS}
      stages={STAGES}
      lastSyncAt={lastSyncAt}
      onLogout={handleLogout}
    />
  );
}
