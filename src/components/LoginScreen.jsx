import React, { useMemo, useState } from 'react';
import {
  LogIn,
  GraduationCap,
  Gamepad2,
  Sparkles,
  Wifi,
  Search,
  KeyRound,
  School,
  Users,
  Eye,
  EyeOff,
} from 'lucide-react';
import AvatarPreview3D from './AvatarPreview3D';
import { loginStudentServer, loginTeacherServer } from '../firebase/realtimeService';
import { sound } from '../utils/sound';

const DEMO_HERO = {
  skinColor: '#fbbf24',
  shirtColor: '#2563eb',
  pantsColor: '#1e293b',
  face: 'star',
  hat: 'crown',
  weapon: 'sword',
  backItem: 'angel-wings',
  pet: 'cat-scratch',
};

export default function LoginScreen({
  students = [],
  classes = [],
  teachersCount = 0,
  questionsCount = 0,
  syncError = '',
  onLogin,
}) {
  const [tab, setTab] = useState('student'); // student | teacher
  const [studentLoginMode, setStudentLoginMode] = useState('picker'); // picker | code

  // Student Picker mode
  const [selectedClass, setSelectedClass] = useState('');
  const [studentSearch, setStudentSearch] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [studentCodeInput, setStudentCodeInput] = useState('');
  const [pinInput, setPinInput] = useState('');

  // Teacher login
  const [teacherUsername, setTeacherUsername] = useState('');
  const [teacherPassword, setTeacherPassword] = useState('');
  const [showTeacherPass, setShowTeacherPass] = useState(false);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const classList = useMemo(() => {
    const set = new Set([
      ...classes.map((c) => c.classCode),
      ...students.map((s) => s.classCode),
    ]);
    return [...set].filter(Boolean).sort((a, b) => a.localeCompare(b, 'vi'));
  }, [classes, students]);

  const activeClass = selectedClass || classList[0] || '';

  const filteredStudentsInClass = useMemo(() => {
    const kw = studentSearch.trim().toLowerCase();
    return students.filter((s) => {
      const matchClass = !activeClass || s.classCode === activeClass;
      const matchKw =
        !kw ||
        s.fullName.toLowerCase().includes(kw) ||
        String(s.studentCode || '').toLowerCase().includes(kw);
      return matchClass && matchKw;
    });
  }, [students, activeClass, studentSearch]);

  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload =
        studentLoginMode === 'picker'
          ? { studentId: selectedStudentId, pin: pinInput }
          : { studentCode: studentCodeInput, pin: pinInput };

      if (studentLoginMode === 'picker' && !selectedStudentId) {
        throw new Error('Vui lòng chọn tên của em trong danh sách lớp!');
      }
      if (studentLoginMode === 'code' && !studentCodeInput.trim()) {
        throw new Error('Vui lòng nhập Mã học sinh (ví dụ: 5B-02)!');
      }

      const loggedUser = await loginStudentServer(payload);
      sound.correct();
      onLogin(loggedUser);
    } catch (err) {
      sound.wrong();
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleTeacherSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const loggedTeacher = await loginTeacherServer(teacherUsername, teacherPassword);
      sound.correct();
      onLogin(loggedTeacher);
    } catch (err) {
      sound.wrong();
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-900 via-indigo-950 to-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 bg-slate-900/90 backdrop-blur-xl border-2 border-sky-400/35 rounded-3xl overflow-hidden blox-card">
        {/* Left Hero Showcase */}
        <div className="lg:col-span-5 bg-gradient-to-b from-sky-600/30 via-indigo-900/60 to-slate-950 p-6 md:p-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/20 border border-emerald-400/40 text-emerald-300 text-xs font-extrabold">
              <Wifi className="w-3.5 h-3.5 animate-pulse" />
              Kết nối Trực Tuyến • Trường Tiểu học Sơn Hạ
            </div>
            <h1 className="mt-3 text-3xl font-black text-white leading-tight">
              RoboTin Học <span className="text-yellow-400">& Công Nghệ 3D</span>
            </h1>
            <p className="mt-2 text-sky-200 text-sm font-semibold leading-relaxed">
              Vừa chơi vừa học theo bộ sách{' '}
              <strong className="text-yellow-300">SGK Kết nối tri thức Lớp 3–5</strong> với 88 ải 3D, Nuôi Thú cưng & Đấu Trùm Cả Lớp!
            </p>
          </div>

          <div className="my-2">
            <AvatarPreview3D avatar={DEMO_HERO} height={240} action="celebrate" />
          </div>

          <div className="space-y-2">
            <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                <div className="text-base font-black text-sky-300">{students.length}</div>
                <div className="text-slate-300 text-[11px]">Học sinh live</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                <div className="text-base font-black text-emerald-300">{classList.length}</div>
                <div className="text-slate-300 text-[11px]">Lớp học live</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                <div className="text-base font-black text-amber-300">{questionsCount || 282}</div>
                <div className="text-slate-300 text-[11px]">Câu hỏi SGK</div>
              </div>
            </div>
            <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-center gap-1.5">
              <School className="w-3.5 h-3.5 text-sky-400" />
              <span>Tiểu học Sơn Hạ • {teachersCount} tài khoản giáo viên đồng bộ trực tiếp</span>
            </div>
          </div>
        </div>

        {/* Right Login Form */}
        <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-center space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl font-black text-white">Đăng Nhập Học Tập 3D</h2>
              <p className="text-slate-400 text-xs font-semibold mt-0.5">
                {tab === 'student'
                  ? 'Chọn tên của em và nhập Mã PIN thầy/cô đã cấp để vào đấu trường!'
                  : 'Cổng quản lý lớp học, ngân hàng SGK và Đấu Trùm Cả Lớp'}
              </p>
            </div>
            <div className="flex bg-slate-800 p-1 rounded-2xl border border-white/10">
              <button
                type="button"
                onClick={() => {
                  setTab('student');
                  setError('');
                }}
                className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition cursor-pointer ${
                  tab === 'student'
                    ? 'bg-sky-500 text-slate-950 shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Gamepad2 className="w-4 h-4" /> Học sinh
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('teacher');
                  setError('');
                }}
                className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition cursor-pointer ${
                  tab === 'teacher'
                    ? 'bg-amber-400 text-slate-950 shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <GraduationCap className="w-4 h-4" /> Giáo viên
              </button>
            </div>
          </div>

          {syncError && (
            <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-400/50 text-rose-200 text-xs font-bold">
              ⚠️ Lỗi kết nối Firebase: {syncError}
            </div>
          )}

          {/* ==================== STUDENT LOGIN (REAL `students` ROSTER) ==================== */}
          {tab === 'student' && (
            <form onSubmit={handleStudentSubmit} className="space-y-4">
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setStudentLoginMode('picker')}
                  className={`px-3 py-1.5 rounded-lg font-extrabold cursor-pointer ${
                    studentLoginMode === 'picker'
                      ? 'bg-indigo-500/35 border border-indigo-400 text-indigo-200'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <Users className="w-3.5 h-3.5 inline mr-1" />
                  Chọn Lớp & Tên em
                </button>
                <button
                  type="button"
                  onClick={() => setStudentLoginMode('code')}
                  className={`px-3 py-1.5 rounded-lg font-extrabold cursor-pointer ${
                    studentLoginMode === 'code'
                      ? 'bg-indigo-500/35 border border-indigo-400 text-indigo-200'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <KeyRound className="w-3.5 h-3.5 inline mr-1" />
                  Nhập Mã HS (vd: 5B-02)
                </button>
              </div>

              {studentLoginMode === 'picker' ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-extrabold uppercase text-sky-300 mb-1.5">
                        1. Chọn Lớp ({classList.length} lớp)
                      </label>
                      <select
                        value={activeClass}
                        onChange={(e) => {
                          setSelectedClass(e.target.value);
                          setSelectedStudentId('');
                        }}
                        className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-800 border-2 border-slate-700 focus:border-sky-400 focus:outline-none text-white font-bold text-sm"
                      >
                        {classList.map((c) => (
                          <option key={c} value={c}>
                            Lớp {c} ({students.filter((s) => s.classCode === c).length} HS)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase text-sky-300 mb-1.5">
                        Tìm nhanh tên hoặc mã HS
                      </label>
                      <div className="relative">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          value={studentSearch}
                          onChange={(e) => {
                            const val = e.target.value;
                            setStudentSearch(val);
                            const kw = val.trim().toLowerCase();
                            if (kw) {
                              const matches = students.filter(
                                (s) =>
                                  (!activeClass || s.classCode === activeClass) &&
                                  (s.fullName.toLowerCase().includes(kw) ||
                                    String(s.studentCode || '').toLowerCase().includes(kw))
                              );
                              if (matches.length === 1) {
                                setSelectedStudentId(matches[0].id);
                              }
                            }
                          }}
                          placeholder="Gõ tên em..."
                          className="w-full pl-9 pr-3 py-2.5 rounded-2xl bg-slate-800 border-2 border-slate-700 focus:border-sky-400 focus:outline-none text-white font-bold text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase text-sky-300 mb-1.5">
                      2. Chọn Họ và tên em ({filteredStudentsInClass.length} học sinh)
                    </label>
                    <select
                      required
                      value={selectedStudentId}
                      onChange={(e) => setSelectedStudentId(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-2xl bg-slate-800 border-2 border-slate-700 focus:border-sky-400 focus:outline-none text-white font-bold text-sm"
                    >
                      <option value="">-- Bấm để chọn tên em --</option>
                      {filteredStudentsInClass.map((s) => (
                        <option key={s.id} value={s.id}>
                          [{s.studentCode || s.classCode}] {s.fullName}
                          {s.avatarCreated ? ' ✨ (Đã có nhân vật 3D)' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              ) : (
                <div>
                  <label className="block text-xs font-extrabold uppercase text-sky-300 mb-1.5">
                    Mã học sinh (hoặc Họ tên đầy đủ)
                  </label>
                  <input
                    required
                    value={studentCodeInput}
                    onChange={(e) => setStudentCodeInput(e.target.value)}
                    placeholder="Ví dụ: 5B-02 hoặc 4D-29"
                    className="w-full px-4 py-3 rounded-2xl bg-slate-800 border-2 border-slate-700 focus:border-sky-400 focus:outline-none text-white font-bold"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-extrabold uppercase text-sky-300 mb-1.5">
                  3. Nhập Mã PIN (6 ký tự do thầy/cô cấp)
                </label>
                <input
                  required
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value.toUpperCase())}
                  placeholder="Nhập mã PIN (vd: CE83FA)..."
                  className="w-full px-4 py-3 rounded-2xl bg-slate-800 border-2 border-slate-700 focus:border-sky-400 focus:outline-none text-white font-mono font-black tracking-widest uppercase"
                />
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-400/50 text-rose-200 text-sm font-bold">
                  ⚠️ {error}
                </div>
              )}

              <button
                disabled={loading}
                type="submit"
                className="blox-btn w-full py-3.5 rounded-2xl bg-gradient-to-r from-sky-400 to-blue-500 text-slate-950 font-black text-base flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-5 h-5" />
                {loading ? 'Đang xác thực trên Firebase...' : 'Đăng Nhập & Chọn Môn Chơi 3D!'}
              </button>

              <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-400/20 text-xs text-sky-200 leading-relaxed">
                <Sparkles className="w-3.5 h-3.5 inline text-yellow-400 mr-1" />
                Lần đầu đăng nhập, em sẽ tự thiết kế <strong>Nhân vật 3D Roblox</strong> của riêng mình, sau đó chọn môn <strong>Tin học</strong> hoặc <strong>Công nghệ</strong> để vượt ải!
              </div>
            </form>
          )}

          {/* ==================== TEACHER LOGIN (REAL `teachers` COLLECTION) ==================== */}
          {tab === 'teacher' && (
            <form onSubmit={handleTeacherSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold uppercase text-amber-300 mb-1.5">
                  Tên đăng nhập Giáo viên / Admin
                </label>
                <input
                  required
                  value={teacherUsername}
                  onChange={(e) => setTeacherUsername(e.target.value)}
                  placeholder="Nhập tài khoản giáo viên trên Firebase..."
                  className="w-full px-4 py-3 rounded-2xl bg-slate-800 border-2 border-slate-700 focus:border-amber-400 focus:outline-none text-white font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-amber-300 mb-1.5">
                  Mật khẩu
                </label>
                <div className="relative">
                  <input
                    required
                    type={showTeacherPass ? 'text' : 'password'}
                    value={teacherPassword}
                    onChange={(e) => setTeacherPassword(e.target.value)}
                    placeholder="Nhập mật khẩu..."
                    className="w-full px-4 pr-11 py-3 rounded-2xl bg-slate-800 border-2 border-slate-700 focus:border-amber-400 focus:outline-none text-white font-bold"
                  />
                  <button
                    type="button"
                    onClick={() => setShowTeacherPass((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-white cursor-pointer"
                    title={showTeacherPass ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  >
                    {showTeacherPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-400/50 text-rose-200 text-sm font-bold">
                  ⚠️ {error}
                </div>
              )}

              <button
                disabled={loading}
                type="submit"
                className="blox-btn w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black text-base flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <GraduationCap className="w-5 h-5" />
                {loading ? 'Đang xác thực trên Firebase...' : 'Vào Cổng Giáo Viên Realtime'}
              </button>

              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-400/25 text-xs text-amber-200 leading-relaxed">
                Dùng đúng tài khoản trong collection <code className="font-mono font-bold">teachers</code> trên Firebase của <strong>Trường Tiểu học Sơn Hạ</strong>. Mọi thay đổi tài khoản học sinh và câu hỏi sẽ đồng bộ trực tiếp ngay lập tức!
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
