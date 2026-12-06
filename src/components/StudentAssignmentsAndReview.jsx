import React, { useEffect, useMemo, useState } from 'react';
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  XCircle,
  BookOpen,
  RotateCcw,
  Volume2,
  Award,
  Sparkles,
} from 'lucide-react';
import {
  awardMinigameRewardRealtime,
  submitAssignmentRealtime,
} from '../firebase/realtimeService';
import { sound } from '../utils/sound';
import { speech } from '../utils/speech';

export default function StudentAssignmentsAndReview({
  user,
  assignments = [],
  submissions = [],
  attempts = [],
  questions = [],
}) {
  const [subTab, setSubTab] = useState('assignments'); // 'assignments' | 'mistakes'

  // Active timed exam state
  const [activeExam, setActiveExam] = useState(null);
  const [examQuestions, setExamQuestions] = useState([]);
  const [answersMap, setAnswersMap] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [examStartMs, setExamStartMs] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [examResult, setExamResult] = useState(null);

  // Smart Mistake Review Drill State
  const [reviewIdx, setReviewIdx] = useState(null);
  const [reviewSelected, setReviewSelected] = useState(null);
  const [masteredIds, setMasteredIds] = useState([]);

  const myAssignments = useMemo(
    () =>
      assignments.filter(
        (a) => a.classFilter === 'all' || a.classFilter === user?.classCode
      ),
    [assignments, user?.classCode]
  );

  const mySubByAssign = useMemo(() => {
    const map = {};
    submissions
      .filter((s) => s.studentId === user?.id)
      .forEach((s) => {
        if (!map[s.assignmentId]) map[s.assignmentId] = s;
      });
    return map;
  }, [submissions, user?.id]);

  // Extract unique questions student ever missed across all 3D attempts!
  const mistakeQuestions = useMemo(() => {
    const wrongIds = new Set();
    attempts
      .filter((a) => a.studentId === user?.id)
      .forEach((a) => {
        (a.answers || []).forEach((ans) => {
          if (!ans.correct && ans.questionId) wrongIds.add(ans.questionId);
        });
      });
    const byId = new Map(questions.map((q) => [q.id, q]));
    return [...wrongIds]
      .map((id) => byId.get(id))
      .filter(Boolean)
      .filter((q) => !masteredIds.includes(q.id));
  }, [attempts, user?.id, questions, masteredIds]);

  // Live countdown timer for active timed exam
  useEffect(() => {
    if (!activeExam || examResult) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitExam(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeExam?.id, examResult]);

  const startExam = (assign) => {
    const byId = new Map(questions.map((q) => [q.id, q]));
    const qs = (assign.questionIds || []).map((id) => byId.get(id)).filter(Boolean);
    if (qs.length === 0) return;
    sound.click();
    setActiveExam(assign);
    setExamQuestions(qs);
    setAnswersMap({});
    setExamResult(null);
    setSecondsLeft((assign.durationMinutes || 15) * 60);
    setExamStartMs(Date.now());
  };

  const handleSubmitExam = async (auto = false) => {
    if (!activeExam || submitting || examResult) return;
    if (!auto) {
      const unanswered = examQuestions.length - Object.keys(answersMap).length;
      if (unanswered > 0 && !window.confirm(`Em còn ${unanswered} câu chưa chọn đáp án. Vẫn nộp bài?`)) {
        return;
      }
    }
    setSubmitting(true);
    try {
      const answers = examQuestions.map((q) => {
        const chosen = answersMap[q.id];
        return {
          questionId: q.id,
          selectedIndex: chosen ?? -1,
          correct: chosen === q.correctIndex,
        };
      });
      const durationSeconds = Math.max(5, Math.round((Date.now() - examStartMs) / 1000));
      const res = await submitAssignmentRealtime(user, activeExam, { answers, durationSeconds });
      sound.victory();
      setExamResult(res);
    } catch (err) {
      alert('Lỗi nộp bài: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReviewAnswer = async (q, optIdx) => {
    if (reviewSelected !== null) return;
    setReviewSelected(optIdx);
    const ok = optIdx === q.correctIndex;
    if (ok) {
      sound.victory();
      await awardMinigameRewardRealtime(user, { coins: 25, xp: 20, score: 50 }).catch(() => {});
      setTimeout(() => {
        setMasteredIds((prev) => [...prev, q.id]);
        setReviewSelected(null);
        setReviewIdx(null);
      }, 1400);
    } else {
      sound.wrong();
    }
  };

  // ==================== ACTIVE TIMED EXAM VIEW ====================
  if (activeExam) {
    const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const secs = String(secondsLeft % 60).padStart(2, '0');
    const answeredCount = Object.keys(answersMap).length;

    return (
      <div className="space-y-5">
        <div className="sticky top-24 z-10 rounded-2xl bg-slate-900/95 border-2 border-indigo-400/50 p-4 flex flex-wrap items-center justify-between gap-3 shadow-xl">
          <div>
            <div className="text-xs font-extrabold text-sky-300 uppercase">📝 ĐANG LÀM BÀI KIỂM TRA CÓ HẸN GIỜ</div>
            <h2 className="text-lg md:text-xl font-black text-white">{activeExam.title}</h2>
          </div>
          <div className="flex items-center gap-3">
            {!examResult && (
              <>
                <div
                  className={`px-4 py-2 rounded-xl font-mono font-black text-lg flex items-center gap-1.5 ${
                    secondsLeft < 60
                      ? 'bg-rose-500 text-white animate-pulse'
                      : 'bg-amber-400 text-slate-950'
                  }`}
                >
                  <Clock className="w-5 h-5" /> {mins}:{secs}
                </div>
                <button
                  disabled={submitting}
                  onClick={() => handleSubmitExam(false)}
                  className="blox-btn px-5 py-2.5 rounded-xl bg-emerald-400 text-slate-950 font-black text-sm cursor-pointer disabled:opacity-50"
                >
                  {submitting ? 'Đang chấm...' : `NỘP BÀI (${answeredCount}/${examQuestions.length})`}
                </button>
              </>
            )}
            {examResult && (
              <button
                onClick={() => {
                  setActiveExam(null);
                  setExamResult(null);
                }}
                className="px-4 py-2 rounded-xl bg-sky-500 text-slate-950 font-black text-sm cursor-pointer"
              >
                ← Quay lại danh sách
              </button>
            )}
          </div>
        </div>

        {examResult && (
          <div className="rounded-3xl bg-gradient-to-r from-emerald-900/85 via-indigo-900/85 to-slate-900 border-2 border-yellow-400 p-6 text-center space-y-3 blox-card">
            <div className="text-4xl">🏆</div>
            <h3 className="text-2xl font-black text-yellow-300">
              Điểm của em: {examResult.submission.score10} / 10 ({examResult.submission.evaluation})
            </h3>
            <p className="text-sm text-sky-100 font-bold">
              Trả lời đúng <strong>{examResult.submission.correctCount}/{examResult.submission.totalQuestions}</strong> câu trong {examResult.submission.durationSeconds} giây • Thưởng nóng{' '}
              <strong className="text-yellow-300">+{examResult.bonusCoins} Xu Roblox</strong>!
            </p>
          </div>
        )}

        <div className="space-y-4">
          {examQuestions.map((q, idx) => {
            const chosen = answersMap[q.id];
            const reveal = Boolean(examResult && activeExam.showAnswersAfterSubmit);
            return (
              <div
                key={q.id}
                className="rounded-2xl bg-slate-900/90 border border-white/15 p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-black text-white text-base">
                    <span className="inline-block mr-2 px-2 py-0.5 rounded-lg bg-sky-500 text-slate-950 text-xs">
                      Câu {idx + 1}
                    </span>
                    {q.question}
                  </div>
                  <button
                    type="button"
                    onClick={() => speech.speakQuestion(q)}
                    className="p-2 rounded-lg bg-sky-500/20 text-sky-300 hover:bg-sky-500/35 cursor-pointer shrink-0"
                    title="Nghe đọc câu hỏi"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                {q.imageUrl && (
                  <img
                    src={q.imageUrl}
                    alt="Minh họa câu hỏi"
                    className="max-h-56 rounded-xl border border-white/15 object-contain bg-white/5"
                  />
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, oi) => {
                    const isChosen = chosen === oi;
                    const isCorrect = oi === q.correctIndex;
                    let cls = isChosen
                      ? 'bg-sky-500/30 border-sky-400 text-white ring-2 ring-sky-400/50'
                      : 'bg-slate-800/80 border-slate-700 text-slate-200 hover:border-slate-500';
                    if (reveal) {
                      if (isCorrect) cls = 'bg-emerald-500/25 border-emerald-400 text-emerald-200';
                      else if (isChosen && !isCorrect) cls = 'bg-rose-500/25 border-rose-400 text-rose-200';
                    }
                    return (
                      <button
                        key={oi}
                        disabled={Boolean(examResult)}
                        onClick={() => {
                          sound.click();
                          setAnswersMap((p) => ({ ...p, [q.id]: oi }));
                        }}
                        className={`p-3 rounded-xl border-2 text-left flex items-center gap-2.5 text-sm font-bold transition cursor-pointer ${cls}`}
                      >
                        <span className="w-6 h-6 rounded-lg bg-white/15 flex items-center justify-center font-black text-xs shrink-0">
                          {['A', 'B', 'C', 'D'][oi]}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {reveal && q.explanation && (
                  <div className="text-xs text-sky-200 bg-sky-950/60 border border-sky-400/30 p-3 rounded-xl">
                    <strong>📘 Ghi nhớ SGK:</strong> {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Sub-tab Switcher */}
      <div className="flex flex-wrap gap-2 bg-slate-900/85 p-2 rounded-2xl border border-white/10">
        <button
          onClick={() => setSubTab('assignments')}
          className={`flex-1 min-w-[200px] py-2.5 px-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 cursor-pointer ${
            subTab === 'assignments'
              ? 'bg-sky-500 text-slate-950 shadow'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <ClipboardList className="w-4 h-4" /> Phiếu Kiểm Tra 15p ({myAssignments.filter((a) => a.status === 'open').length} đang mở)
        </button>
        <button
          onClick={() => setSubTab('mistakes')}
          className={`flex-1 min-w-[200px] py-2.5 px-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 cursor-pointer ${
            subTab === 'mistakes'
              ? 'bg-amber-400 text-slate-950 shadow'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <RotateCcw className="w-4 h-4" /> Sổ Tay Ôn Câu Sai x2 Xu ({mistakeQuestions.length})
        </button>
      </div>

      {/* TAB A: TIMED ASSIGNMENTS */}
      {subTab === 'assignments' && (
        <div className="space-y-3">
          {myAssignments.length === 0 ? (
            <div className="rounded-3xl bg-slate-900/85 border border-white/10 p-12 text-center space-y-2">
              <div className="text-5xl">📝</div>
              <div className="text-lg font-black text-white">Hiện chưa có bài kiểm tra nào được giao!</div>
              <div className="text-xs text-slate-400">
                Khi thầy/cô giao phiếu bài tập hoặc kiểm tra 15 phút cho lớp {user.className}, phiếu sẽ tự động xuất hiện ngay tại đây.
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myAssignments.map((a) => {
                const sub = mySubByAssign[a.id];
                const isOpen = a.status === 'open';
                return (
                  <div
                    key={a.id}
                    className="rounded-3xl bg-slate-900/90 border-2 border-indigo-400/35 p-5 flex flex-col justify-between gap-4 blox-card"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-black ${
                            sub
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                              : isOpen
                              ? 'bg-yellow-400/20 text-yellow-300 border border-yellow-400/40'
                              : 'bg-slate-700 text-slate-300'
                          }`}
                        >
                          {sub ? `✅ Đã nộp: ${sub.score10}/10đ` : isOpen ? '🔥 Chưa làm' : '🔒 Đã đóng'}
                        </span>
                        <span className="text-slate-300 font-bold flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-sky-400" /> {a.durationMinutes} phút • {a.questionIds?.length || 0} câu
                        </span>
                      </div>
                      <h3 className="text-lg font-black text-white">{a.title}</h3>
                      {a.description && <p className="text-xs text-slate-300">{a.description}</p>}
                      {a.dueDate && (
                        <div className="text-xs text-amber-300 font-bold">⏰ Hạn nộp: {a.dueDate}</div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      {sub ? (
                        <div className="text-xs font-extrabold text-emerald-300 flex items-center gap-1.5">
                          <Award className="w-4 h-4" /> Xếp loại: {sub.evaluation} ({sub.correctCount}/{sub.totalQuestions} đúng)
                        </div>
                      ) : isOpen ? (
                        <button
                          onClick={() => startExam(a)}
                          className="blox-btn w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950 font-black text-sm cursor-pointer"
                        >
                          🚀 BẮT ĐẦU LÀM BÀI NGAY!
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400 font-bold">Phiếu kiểm tra này đã đóng</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB B: SMART MISTAKE NOTEBOOK */}
      {subTab === 'mistakes' && (
        <div className="space-y-4">
          <div className="rounded-3xl bg-gradient-to-r from-amber-600/80 to-orange-700/80 border border-yellow-300/50 p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-yellow-200" /> Sổ Tay Ôn Lại Câu Sai Thông Minh
              </h3>
              <p className="text-xs md:text-sm text-amber-100 font-semibold mt-0.5">
                Tự động lưu những câu em từng trả lời nhầm trong các ải 3D — làm đúng lại mỗi câu nhận ngay <strong>+25 Xu Roblox</strong>!
              </p>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-slate-950/40 text-yellow-300 font-black text-sm">
              <Sparkles className="w-4 h-4 inline mr-1" /> Còn {mistakeQuestions.length} câu cần ôn
            </span>
          </div>

          {mistakeQuestions.length === 0 ? (
            <div className="rounded-3xl bg-slate-900/85 border border-emerald-400/30 p-10 text-center space-y-2">
              <div className="text-5xl">🌟</div>
              <div className="text-lg font-black text-emerald-300">Tuyệt vời! Em không còn câu sai nào tồn đọng!</div>
              <div className="text-xs text-slate-400">
                Hãy tiếp tục chinh phục các ải 3D SGK hoặc Ải Nâng Cao để tích lũy thêm Xu nhé!
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {mistakeQuestions.map((q, idx) => {
                const isOpen = reviewIdx === idx;
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl bg-slate-900/90 border border-white/15 p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-black text-sky-300">
                          {q.subject === 'cong-nghe' ? '🔧 Công nghệ' : '💻 Tin học'} Lớp {q.grade} • {q.lessonName}
                        </span>
                        <div className="font-black text-white text-sm md:text-base mt-0.5">{q.question}</div>
                      </div>
                      <button
                        onClick={() => {
                          setReviewIdx(isOpen ? null : idx);
                          setReviewSelected(null);
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-yellow-400 text-slate-950 font-black text-xs shrink-0 cursor-pointer"
                      >
                        {isOpen ? 'Đóng' : 'Luyện lại (+25 Xu)'}
                      </button>
                    </div>

                    {isOpen && (
                      <div className="space-y-3 pt-2 border-t border-white/10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, oi) => {
                            let cls = 'bg-slate-800 hover:bg-sky-600/30 border-slate-600 text-slate-100';
                            if (reviewSelected !== null) {
                              if (oi === q.correctIndex) cls = 'bg-emerald-500/25 border-emerald-400 text-emerald-200';
                              else if (reviewSelected === oi) cls = 'bg-rose-500/25 border-rose-400 text-rose-200';
                            }
                            return (
                              <button
                                key={oi}
                                disabled={reviewSelected !== null}
                                onClick={() => handleReviewAnswer(q, oi)}
                                className={`p-3 rounded-xl border-2 text-left text-sm font-bold flex items-center gap-2 cursor-pointer ${cls}`}
                              >
                                <span className="font-black">{['A', 'B', 'C', 'D'][oi]}.</span>
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>

                        {reviewSelected !== null && (
                          <div className="text-xs font-bold flex items-center gap-2">
                            {reviewSelected === q.correctIndex ? (
                              <span className="text-emerald-300 flex items-center gap-1">
                                <CheckCircle2 className="w-4 h-4" /> Xuất sắc! Đã xóa câu sai & thưởng +25 Xu!
                              </span>
                            ) : (
                              <span className="text-rose-300 flex items-center gap-1">
                                <XCircle className="w-4 h-4" /> Chưa đúng! Ghi nhớ: {q.explanation || q.options[q.correctIndex]}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
