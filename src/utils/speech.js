// Vietnamese Web Speech API (Text-to-Speech) helper — super helpful for Grade 3 elementary students!

class SpeechHelper {
  constructor() {
    this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    this.autoRead = false;
  }

  getVietnameseVoice() {
    if (!this.supported) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => v.lang?.toLowerCase().startsWith('vi')) ||
      voices.find((v) => v.name?.toLowerCase().includes('vietnam')) ||
      null
    );
  }

  stop() {
    if (!this.supported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }

  speak(text, onEnd) {
    if (!this.supported || !text) return false;
    this.stop();
    try {
      const utter = new SpeechSynthesisUtterance(String(text));
      utter.lang = 'vi-VN';
      utter.rate = 0.96;
      utter.pitch = 1.05;
      const viVoice = this.getVietnameseVoice();
      if (viVoice) utter.voice = viVoice;
      if (onEnd) {
        utter.onend = onEnd;
        utter.onerror = onEnd;
      }
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      return false;
    }
  }

  speakQuestion(questionObj, onEnd) {
    if (!questionObj) return false;
    const letters = ['A', 'B', 'C', 'D'];
    const optsText = (questionObj.options || [])
      .map((opt, idx) => `Đáp án ${letters[idx]}: ${opt}`)
      .join('. ');
    const full = `Câu hỏi: ${questionObj.question}. ${optsText}`;
    return this.speak(full, onEnd);
  }
}

export const speech = new SpeechHelper();
