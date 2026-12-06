import React, { useMemo, useState } from 'react';
import { Sparkles, X, CheckCircle2, Wand2, Upload } from 'lucide-react';
import { generateQuestionsSmart } from '../utils/aiTeacherHelper';

export default function AiQuestionModal({
  lessons = [],
  topicsBySubject = {},
  defaultSubject = 'tin-hoc',
  defaultGrade = 3,
  onSaveBulk,
  onClose,
}) {
  const [subject, setSubject] = useState(defaultSubject === 'cong-nghe' ? 'cong-nghe' : 'tin-hoc');
  const [grade, setGrade] = useState([3, 4, 5].includes(Number(defaultGrade)) ? Number(defaultGrade) : 3);
  const [lessonId, setLessonId] = useState(() => {
    const f = lessons.find((l) => l.subject === defaultSubject && Number(l.grade) === Number(defaultGrade));
    return f?.id || `${defaultSubject === 'cong-nghe' ? 'cn' : 'th'}${defaultGrade}-b01`;
  });
  const [count, setCount] = useState(5);
  const [sourceText, setSourceText] = useState('');
  const [geminiKey, setGeminiKey] = useState('');
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState([]);
  const [saving, setSaving] = useState(false);

  const matchingLessons = useMemo(
    () => lessons.filter((l) => l.subject === subject && Number(l.grade) === Number(grade)),
    [lessons, subject, grade]
  );

  const selectedLesson = matchingLessons.find((l) => l.id === lessonId);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const items = await generateQuestionsSmart({
        subject,
        grade,
        lessonTitle: selectedLesson?.title || '',
        topic: selectedLesson?.topic || topicsBySubject[subject]?.[0] || '',
        sourceText,
        count,
        geminiApiKey: geminiKey,
      });
      setGenerated(items);
    } catch (err) {
      alert('Lỗi sinh câu hỏi: ' + err.message);
    } finally {
      setGenerating(false);
    }
  };

  const handleSaveAll = async () => {
    if (generated.length === 0 || saving) return;
    setSaving(true);
    try {
      const payloads = generated.map((g) => ({
        subject,
        grade,
        lessonId,
        lessonName: selectedLesson?.title || `Tổng hợp Lớp ${grade}`,
        topic: selectedLesson?.topic || topicsBySubject[subject]?.[0] || 'Tổng hợp',
        difficulty: g.difficulty || 'Dễ',
        isAdvanced: g.difficulty === 'Khó',
        question: g.question,
        options: g.options,
        correctIndex: g.correctIndex,
        explanation: g.explanation,
        points: g.difficulty === 'Khó' ? 150 : 100,
      }));
      await onSaveBulk(payloads);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-indigo-900 to-purple-900 text-white flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-yellow-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> TRỢ LÝ GIÁO VIÊN THÔNG MINH (GÓI 9)
            </div>
            <h3 className="text-xl font-black">Tự Động Sinh Câu Hỏi Theo Bài SGK</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-extrabold text-slate-600 mb-1">Môn học</label>
              <select
                value={subject}
                onChange={(e) => {
                  const ns = e.target.value;
                  setSubject(ns);
                  const f = lessons.find((l) => l.subject === ns && Number(l.grade) === grade);
                  setLessonId(f?.id || `${ns === 'cong-nghe' ? 'cn' : 'th'}${grade}-b01`);
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
              >
                <option value="tin-hoc">💻 Tin học</option>
                <option value="cong-nghe">🔧 Công nghệ</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-extrabold text-slate-600 mb-1">Khối lớp</label>
              <select
                value={grade}
                onChange={(e) => {
                  const ng = Number(e.target.value);
                  setGrade(ng);
                  const f = lessons.find((l) => l.subject === subject && Number(l.grade) === ng);
                  setLessonId(f?.id || `${subject === 'cong-nghe' ? 'cn' : 'th'}${ng}-b01`);
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
              >
                <option value={3}>Lớp 3</option>
                <option value={4}>Lớp 4</option>
                <option value={5}>Lớp 5</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-extrabold text-slate-600 mb-1">Bài học SGK</label>
              <select
                value={lessonId}
                onChange={(e) => setLessonId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
              >
                {matchingLessons.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-extrabold text-slate-600 mb-1">Số câu muốn sinh</label>
              <select
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
              >
                <option value={3}>3 câu hỏi</option>
                <option value={5}>5 câu hỏi</option>
                <option value={8}>8 câu hỏi</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">
              Dán đoạn văn bản SGK / Ghi nhớ bài học (tùy chọn — giúp sinh câu hỏi sát ý từng câu!)
            </label>
            <textarea
              rows={3}
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Ví dụ: Bàn phím là thiết bị dùng để nhập chữ và số vào máy tính. Màn hình là thiết bị ra dùng để hiển thị hình ảnh..."
              className="w-full p-3 rounded-xl border border-slate-300 text-xs font-medium"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <input
              type="password"
              value={geminiKey}
              onChange={(e) => setGeminiKey(e.target.value)}
              placeholder="Gemini API Key (không bắt buộc — bỏ trống vẫn chạy Trợ lý nội bộ tức thì!)"
              className="flex-1 min-w-[260px] px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
            <button
              type="button"
              disabled={generating}
              onClick={handleGenerate}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-black text-xs flex items-center gap-1.5 cursor-pointer shadow"
            >
              <Wand2 className="w-4 h-4" />
              {generating ? 'Đang sinh câu hỏi...' : `✨ SINH ${count} CÂU HỎI NGAY`}
            </button>
          </div>

          {generated.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-slate-200">
              <div className="text-xs font-black text-emerald-700">
                ✅ Đã sinh xong {generated.length} câu hỏi — thầy/cô xem lại rồi bấm Lưu:
              </div>
              {generated.map((q, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="font-extrabold text-sm text-slate-900">
                    Câu {idx + 1}: {q.question}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {q.options.map((o, oi) => (
                      <div
                        key={oi}
                        className={`px-2.5 py-1.5 rounded-lg text-xs border flex items-center gap-1.5 ${
                          oi === q.correctIndex
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold'
                            : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        <span className="font-black">{['A', 'B', 'C', 'D'][oi]}.</span>
                        <span>{o}</span>
                        {oi === q.correctIndex && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 ml-auto shrink-0" />}
                      </div>
                    ))}
                  </div>
                  {q.explanation && (
                    <div className="text-[11px] text-sky-800">📘 {q.explanation}</div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded-xl bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer">
            Đóng
          </button>
          <button
            disabled={generated.length === 0 || saving}
            onClick={handleSaveAll}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm flex items-center gap-1.5 cursor-pointer disabled:opacity-45"
          >
            <Upload className="w-4 h-4" />
            {saving ? 'Đang lưu...' : `LƯU ${generated.length} CÂU VÀO NGÂN HÀNG SGK`}
          </button>
        </div>
      </div>
    </div>
  );
}
