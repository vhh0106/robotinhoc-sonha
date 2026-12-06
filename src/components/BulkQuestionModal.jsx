import React, { useMemo, useRef, useState } from 'react';
import {
  X,
  Upload,
  Download,
  FileText,
  Table2,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Trash2,
} from 'lucide-react';

const SAMPLE_TEXT_FORM = `Câu 1: Bộ phận nào của máy tính dùng để gõ chữ và số?
A. Chuột máy tính
B. Bàn phím
C. Màn hình
D. Loa
Đáp án: B
Giải thích: Bàn phím có các phím chữ, phím số và phím chức năng để nhập dữ liệu.

Câu 2: Phím nào dùng để xuống dòng khi soạn thảo văn bản?
A. Phím Space (Cách)
*B. Phím Enter
C. Phím Shift
D. Phím Esc
Giải thích: Nhấn phím Enter để kết thúc dòng hiện tại và chuyển xuống dòng mới.`;

const SAMPLE_TABLE_FORM = `Câu hỏi | Đáp án A | Đáp án B | Đáp án C | Đáp án D | Đáp án đúng | Giải thích
Thiết bị nào hiển thị hình ảnh cho người dùng xem? | Màn hình | Bàn phím | Chuột | Micro | A | Màn hình là thiết bị ra giúp hiển thị hình ảnh và chữ.
Để lưu văn bản đang soạn thảo, em nhấn tổ hợp phím nào? | Ctrl + C | Ctrl + V | Ctrl + S | Ctrl + Z | C | Ctrl + S là phím tắt lưu tệp nhanh.`;

function parseAnswerLetter(raw) {
  const s = String(raw || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-D1-4]/g, '');
  if (s === 'A' || s === '1') return 0;
  if (s === 'B' || s === '2') return 1;
  if (s === 'C' || s === '3') return 2;
  if (s === 'D' || s === '4') return 3;
  return -1;
}

function normalizeDifficulty(raw, fallback = 'Dễ') {
  const s = String(raw || '').trim().toLowerCase();
  if (!s) return fallback;
  if (s.includes('khó') || s === 'kho' || s === 'hard') return 'Khó';
  if (s.includes('trung') || s === 'tb' || s === 'medium') return 'Trung bình';
  if (s.includes('dễ') || s === 'de' || s === 'easy') return 'Dễ';
  return fallback;
}

// RFC-4180 compatible single CSV line splitter
function splitCsvLine(line, delimiter = ',') {
  const result = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur.trim());
  return result;
}

function parseQuizTextBlocks(rawText, defaultDifficulty) {
  const lines = String(rawText || '')
    .replace(/\r\n/g, '\n')
    .split('\n');

  // Split into question blocks whenever a blank line OR a new "Câu X:" / "1." header appears (after seeing options)
  const blocks = [];
  let curBlock = [];
  let seenOptionInBlock = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    const isNewQuestionHeader = /^(câu\s*\d+\s*[:.)-]|\d+\s*[:.)]\s+)/i.test(line);
    if (!line) {
      if (curBlock.length > 0) {
        blocks.push(curBlock);
        curBlock = [];
        seenOptionInBlock = false;
      }
      continue;
    }
    if (isNewQuestionHeader && seenOptionInBlock && curBlock.length > 0) {
      blocks.push(curBlock);
      curBlock = [line];
      seenOptionInBlock = false;
      continue;
    }
    if (/^\*?\s*[A-Da-d]\s*[\*\.\)\:\-]\s*/.test(line)) {
      seenOptionInBlock = true;
    }
    curBlock.push(line);
  }
  if (curBlock.length > 0) blocks.push(curBlock);

  return blocks.map((blockLines, idx) => {
    const questionLines = [];
    const options = [];
    let starCorrectIdx = -1;
    let explicitCorrectIdx = -1;
    let explanation = '';
    let difficulty = defaultDifficulty;

    for (const line of blockLines) {
      // Answer key line: "Đáp án: B" / "ĐA: C" / "Answer: A"
      const ansMatch = line.match(/^(?:đáp\s*án(?:\s*đúng)?|đa|answer|key)\s*[:=\-]\s*(.+)$/i);
      if (ansMatch) {
        explicitCorrectIdx = parseAnswerLetter(ansMatch[1]);
        continue;
      }

      // Explanation line: "Giải thích: ..." / "Ghi nhớ: ..."
      const expMatch = line.match(/^(?:giải\s*thích|ghi\s*nhớ(?:\s*sgk)?|gt)\s*[:=\-]\s*(.+)$/i);
      if (expMatch) {
        explanation = expMatch[1].trim();
        continue;
      }

      // Difficulty line: "Độ khó: Trung bình"
      const diffMatch = line.match(/^(?:độ\s*khó|mức\s*độ)\s*[:=\-]\s*(.+)$/i);
      if (diffMatch) {
        difficulty = normalizeDifficulty(diffMatch[1], defaultDifficulty);
        continue;
      }

      // Option line: "*B. Bàn phím" or "A. Chuột" or "C) Màn hình"
      const optMatch = line.match(/^(\*)?\s*([A-Da-d])\s*(\*)?\s*[\.\)\:\-]\s*(.+)$/);
      if (optMatch) {
        const isStarred = Boolean(optMatch[1] || optMatch[3]);
        const letterIdx = 'ABCD'.indexOf(optMatch[2].toUpperCase());
        const text = optMatch[4].trim();
        if (letterIdx >= 0) {
          options[letterIdx] = text;
          if (isStarred) starCorrectIdx = letterIdx;
        }
        continue;
      }

      // Otherwise treat as question line (strip leading "Câu 1:" or "1.")
      if (options.length === 0) {
        const cleaned = line.replace(/^(?:câu\s*\d+\s*[:.)\-]\s*|\d+\s*[:.)]\s+)/i, '').trim();
        if (cleaned) questionLines.push(cleaned);
      }
    }

    const question = questionLines.join(' ').trim();
    const cleanOptions = options.map((o) => String(o || '').trim()).filter(Boolean);
    const correctIndex = explicitCorrectIdx >= 0 ? explicitCorrectIdx : starCorrectIdx;

    const errors = [];
    if (!question) errors.push('Thiếu nội dung câu hỏi');
    if (cleanOptions.length < 2) errors.push('Cần ít nhất 2 đáp án (A, B, C, D)');
    if (correctIndex < 0 || correctIndex >= cleanOptions.length) {
      errors.push('Thiếu đáp án đúng (ghi "Đáp án: A/B/C/D" hoặc thêm dấu * trước đáp án đúng)');
    }

    return {
      key: `blk_${idx}`,
      index: idx + 1,
      question,
      options: cleanOptions,
      correctIndex,
      explanation,
      difficulty,
      valid: errors.length === 0,
      errorText: errors.join(' • '),
    };
  });
}

function parseTableRows(rawText, defaultDifficulty) {
  const lines = String(rawText || '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const items = [];
  lines.forEach((line, idx) => {
    // Auto-detect delimiter: Tab (Excel paste) > Pipe (|) > Semicolon (;) > Comma (,)
    let delimiter = ',';
    if (line.includes('\t')) delimiter = '\t';
    else if (line.includes('|')) delimiter = '|';
    else if (line.includes(';')) delimiter = ';';

    const cols = splitCsvLine(line, delimiter);
    // Skip header line
    if (
      idx === 0 &&
      cols[0] &&
      /^(stt|câu\s*hỏi|question|nội\s*dung)/i.test(cols[0].replace(/^\uFEFF/, ''))
    ) {
      return;
    }

    // Support optional STT column if col 0 is pure integer and there are >= 7 cols
    let start = 0;
    if (/^\d+$/.test(cols[0]) && cols.length >= 7) {
      start = 1;
    }

    const question = (cols[start] || '').trim();
    const options = [cols[start + 1], cols[start + 2], cols[start + 3], cols[start + 4]]
      .map((o) => String(o || '').trim())
      .filter(Boolean);
    const correctIndex = parseAnswerLetter(cols[start + 5]);
    const explanation = (cols[start + 6] || '').trim();
    const difficulty = normalizeDifficulty(cols[start + 7], defaultDifficulty);

    const errors = [];
    if (!question) errors.push('Thiếu cột Câu hỏi');
    if (options.length < 2) errors.push('Cần đủ các cột đáp án A, B, C, D');
    if (correctIndex < 0 || correctIndex >= options.length) {
      errors.push('Cột Đáp án đúng phải là A, B, C hoặc D');
    }

    items.push({
      key: `row_${idx}`,
      index: items.length + 1,
      question,
      options,
      correctIndex,
      explanation,
      difficulty,
      valid: errors.length === 0,
      errorText: errors.join(' • '),
    });
  });
  return items;
}

export default function BulkQuestionModal({
  lessons = [],
  topicsBySubject = {},
  defaultSubject = 'tin-hoc',
  defaultGrade = 3,
  onSaveBulk,
  onClose,
}) {
  const fileInputRef = useRef(null);
  const [formatMode, setFormatMode] = useState('text'); // 'text' | 'table'
  const [subject, setSubject] = useState(defaultSubject === 'cong-nghe' ? 'cong-nghe' : 'tin-hoc');
  const [grade, setGrade] = useState([3, 4, 5].includes(Number(defaultGrade)) ? Number(defaultGrade) : 3);
  const [lessonId, setLessonId] = useState(() => {
    const first = lessons.find((l) => l.subject === defaultSubject && Number(l.grade) === Number(defaultGrade));
    return first?.id || `${defaultSubject === 'cong-nghe' ? 'cn' : 'th'}${defaultGrade}-b01`;
  });
  const [difficulty, setDifficulty] = useState('Dễ');
  const [points, setPoints] = useState(100);
  const [rawText, setRawText] = useState(SAMPLE_TEXT_FORM);
  const [excludedKeys, setExcludedKeys] = useState([]);
  const [saving, setSaving] = useState(false);

  const matchingLessons = useMemo(
    () => lessons.filter((l) => l.subject === subject && Number(l.grade) === Number(grade)),
    [lessons, subject, grade]
  );

  const handleChangeSubjectOrGrade = (nextSubject, nextGrade) => {
    setSubject(nextSubject);
    setGrade(nextGrade);
    const first = lessons.find((l) => l.subject === nextSubject && Number(l.grade) === Number(nextGrade));
    setLessonId(first?.id || `${nextSubject === 'cong-nghe' ? 'cn' : 'th'}${nextGrade}-adv`);
  };

  const parsedAll = useMemo(() => {
    if (!rawText.trim()) return [];
    return formatMode === 'text'
      ? parseQuizTextBlocks(rawText, difficulty)
      : parseTableRows(rawText, difficulty);
  }, [rawText, formatMode, difficulty]);

  const visibleItems = useMemo(
    () => parsedAll.filter((it) => !excludedKeys.includes(it.key)),
    [parsedAll, excludedKeys]
  );

  const validItems = useMemo(() => visibleItems.filter((it) => it.valid), [visibleItems]);
  const invalidItems = useMemo(() => visibleItems.filter((it) => !it.valid), [visibleItems]);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || '');
      if (file.name.toLowerCase().endsWith('.csv') || file.name.toLowerCase().endsWith('.tsv')) {
        setFormatMode('table');
      }
      setExcludedKeys([]);
      setRawText(content);
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  const handleDownloadCsvTemplate = () => {
    const csv = [
      'Câu hỏi,Đáp án A,Đáp án B,Đáp án C,Đáp án D,Đáp án đúng,Giải thích,Độ khó',
      '"Bộ phận nào dùng để gõ chữ và số vào máy tính?","Chuột","Bàn phím","Màn hình","Loa","B","Bàn phím giúp nhập chữ và số vào máy tính.","Dễ"',
      '"Để lưu tệp văn bản nhanh, em nhấn tổ hợp phím nào?","Ctrl + C","Ctrl + V","Ctrl + S","Ctrl + P","C","Ctrl + S dùng để lưu tệp văn bản.","Trung bình"',
    ].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Mau_Nhap_Nhanh_Cau_Hoi_RoboTinHoc.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async () => {
    if (validItems.length === 0 || saving) return;
    setSaving(true);
    try {
      const matchedLesson = lessons.find((l) => l.id === lessonId);
      const isAdv = lessonId.endsWith('-adv');
      const topic =
        matchedLesson?.topic || topicsBySubject[subject]?.[0] || 'Nội dung tổng hợp';
      const lessonName =
        matchedLesson?.title || (isAdv ? `Nâng cao Lớp ${grade}` : 'Tổng hợp');

      const payloads = validItems.map((it) => ({
        subject,
        grade: Number(grade),
        lessonId,
        lessonName,
        topic,
        difficulty: it.difficulty || difficulty,
        isAdvanced: isAdv || it.difficulty === 'Khó',
        question: it.question,
        options: it.options,
        correctIndex: it.correctIndex,
        explanation: it.explanation,
        points: Number(points) || 100,
      }));
      await onSaveBulk(payloads);
      onClose();
    } catch (err) {
      alert('Lỗi lưu hàng loạt câu hỏi: ' + (err?.message || err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 md:p-5">
      <div className="w-full max-w-6xl max-h-[92vh] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        {/* Top Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> NHẬP HÀNG LOẠT REALTIME LÊN FIREBASE
            </div>
            <h3 className="text-xl font-black">Nhập Nhanh Nhiều Câu Hỏi Theo Form Chuẩn</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shared Target Metadata Bar */}
        <div className="px-6 py-3.5 bg-slate-50 border-b border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          <div>
            <label className="block text-[11px] font-extrabold text-slate-500 mb-1">Môn học áp dụng</label>
            <select
              value={subject}
              onChange={(e) => handleChangeSubjectOrGrade(e.target.value, grade)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
            >
              <option value="tin-hoc">💻 Tin học</option>
              <option value="cong-nghe">🔧 Công nghệ</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-extrabold text-slate-500 mb-1">Khối lớp</label>
            <select
              value={grade}
              onChange={(e) => handleChangeSubjectOrGrade(subject, Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
            >
              <option value={3}>Lớp 3</option>
              <option value={4}>Lớp 4</option>
              <option value={5}>Lớp 5</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="block text-[11px] font-extrabold text-slate-500 mb-1">Bài học SGK</label>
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
              <option value={`${subject === 'cong-nghe' ? 'cn' : 'th'}${grade}-adv`}>
                🔥 Nâng cao Lớp {grade}
              </option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-extrabold text-slate-500 mb-1">Độ khó</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full px-2 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
              >
                <option value="Dễ">Dễ</option>
                <option value="Trung bình">Trung bình</option>
                <option value="Khó">Khó</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-extrabold text-slate-500 mb-1">Điểm</label>
              <input
                type="number"
                min={10}
                max={1000}
                step={10}
                value={points}
                onChange={(e) => setPoints(Number(e.target.value) || 100)}
                className="w-full px-2.5 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
              />
            </div>
          </div>
        </div>

        {/* Main Split Body: Left Form Input | Right Live Preview */}
        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Format Tabs + Paste Textarea */}
          <div className="lg:col-span-6 flex flex-col space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setFormatMode('text');
                    setExcludedKeys([]);
                    if (rawText === SAMPLE_TABLE_FORM) setRawText(SAMPLE_TEXT_FORM);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 cursor-pointer ${
                    formatMode === 'text' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" /> Mẫu 1: Văn bản Word / AI
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFormatMode('table');
                    setExcludedKeys([]);
                    if (rawText === SAMPLE_TEXT_FORM) setRawText(SAMPLE_TABLE_FORM);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 cursor-pointer ${
                    formatMode === 'table' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  <Table2 className="w-3.5 h-3.5" /> Mẫu 2: Excel / CSV / Dấu |
                </button>
              </div>
            </div>

            {/* Format Guide Hint + Quick Upload/Download */}
            <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 text-xs text-sky-900 space-y-2">
              {formatMode === 'text' ? (
                <div>
                  <strong>Cấu trúc Mẫu 1 (dán từ Word / ChatGPT / Gemini):</strong> Mỗi câu cách nhau 1 dòng trống. Ghi đáp án đúng bằng{' '}
                  <code className="bg-white px-1 py-0.5 rounded font-mono font-bold">Đáp án: B</code> hoặc thêm dấu{' '}
                  <code className="bg-white px-1 py-0.5 rounded font-mono font-bold">*</code> trước phương án đúng (vd:{' '}
                  <code className="bg-white px-1 py-0.5 rounded font-mono font-bold">*B. Bàn phím</code>).
                </div>
              ) : (
                <div>
                  <strong>Cấu trúc Mẫu 2 (mỗi dòng 1 câu — copy thẳng từ Excel hoặc dùng dấu |):</strong>{' '}
                  <code className="bg-white px-1 py-0.5 rounded font-mono">
                    Câu hỏi | A | B | C | D | Đáp án (A/B/C/D) | Giải thích
                  </code>
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setExcludedKeys([]);
                    setRawText(formatMode === 'text' ? SAMPLE_TEXT_FORM : SAMPLE_TABLE_FORM);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white hover:bg-sky-100 border border-sky-300 text-sky-800 font-extrabold cursor-pointer"
                >
                  📋 Nạp ví dụ mẫu
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold flex items-center gap-1 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" /> Mở file .TXT / .CSV
                </button>
                <button
                  type="button"
                  onClick={handleDownloadCsvTemplate}
                  className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Tải file mẫu Excel (.CSV)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setExcludedKeys([]);
                    setRawText('');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 font-extrabold cursor-pointer"
                >
                  Xóa trắng
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.csv,.tsv"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </div>

            <textarea
              rows={13}
              value={rawText}
              onChange={(e) => {
                setExcludedKeys([]);
                setRawText(e.target.value);
              }}
              placeholder="Dán danh sách câu hỏi vào đây theo mẫu phía trên..."
              className="w-full flex-1 min-h-[260px] p-3.5 rounded-2xl border-2 border-slate-300 focus:border-indigo-500 focus:outline-none font-mono text-xs leading-relaxed text-slate-800"
            />
          </div>

          {/* Right: Live Parsed Preview & Validation */}
          <div className="lg:col-span-6 flex flex-col space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-black text-slate-900 text-sm">
                Xem Trước & Kiểm Lỗi Tự Động ({visibleItems.length} câu)
              </div>
              <div className="flex items-center gap-2 text-xs font-extrabold">
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                  ✅ Hợp lệ: {validItems.length}
                </span>
                {invalidItems.length > 0 && (
                  <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-700">
                    ⚠️ Lỗi: {invalidItems.length}
                  </span>
                )}
              </div>
            </div>

            <div className="flex-1 max-h-[380px] overflow-y-auto space-y-2.5 pr-1">
              {visibleItems.length === 0 ? (
                <div className="h-56 flex flex-col items-center justify-center text-center text-slate-400 text-xs font-bold border-2 border-dashed border-slate-200 rounded-2xl p-6">
                  Dán danh sách câu hỏi bên trái hoặc mở file .TXT / .CSV để xem trước tại đây!
                </div>
              ) : (
                visibleItems.map((item) => (
                  <div
                    key={item.key}
                    className={`p-3.5 rounded-2xl border space-y-2 ${
                      item.valid
                        ? 'bg-slate-50 border-slate-200'
                        : 'bg-rose-50 border-rose-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-extrabold text-xs md:text-sm text-slate-900">
                        <span className="inline-block mr-1.5 px-1.5 py-0.5 rounded bg-slate-900 text-white text-[10px]">
                          #{item.index}
                        </span>
                        {item.question || <span className="text-rose-600 italic">(Thiếu nội dung câu hỏi)</span>}
                      </div>
                      <button
                        type="button"
                        onClick={() => setExcludedKeys((prev) => [...prev, item.key])}
                        title="Loại bỏ câu này"
                        className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {!item.valid && (
                      <div className="text-xs font-bold text-rose-700 flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>{item.errorText}</span>
                      </div>
                    )}

                    {item.options.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {item.options.map((opt, oi) => {
                          const isCorrect = oi === item.correctIndex;
                          return (
                            <div
                              key={oi}
                              className={`px-2.5 py-1.5 rounded-xl text-xs border flex items-center gap-1.5 ${
                                isCorrect
                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-extrabold'
                                  : 'bg-white border-slate-200 text-slate-700'
                              }`}
                            >
                              <span className="font-black">{['A', 'B', 'C', 'D'][oi]}.</span>
                              <span className="truncate">{opt}</span>
                              {isCorrect && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 ml-auto shrink-0" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {item.explanation && (
                      <div className="text-[11px] text-sky-800 bg-sky-50 px-2.5 py-1.5 rounded-lg border border-sky-100">
                        <strong>Giải thích:</strong> {item.explanation}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Bottom Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-bold text-slate-500">
            {invalidItems.length > 0
              ? `Hệ thống chỉ lưu ${validItems.length} câu hợp lệ (bỏ qua ${invalidItems.length} câu lỗi).`
              : `Sẵn sàng lưu đồng thời ${validItems.length} câu hỏi lên Firestore Realtime!`}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-sm cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="button"
              disabled={saving || validItems.length === 0}
              onClick={handleSubmit}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black text-sm flex items-center gap-2 cursor-pointer shadow-md disabled:opacity-45"
            >
              <Upload className="w-4 h-4" />
              {saving ? 'Đang lưu lên Firebase...' : `LƯU ${validItems.length} CÂU HỎI LÊN FIREBASE`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
