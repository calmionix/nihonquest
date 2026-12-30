/**
 * Helper Web Speech API (ja-JP) untuk audio pelafalan bahasa Jepang.
 * Gratis, langsung jalan di browser tanpa API key.
 */
export function speakJapanese(text: string, slow = false): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = slow ? 0.65 : 0.95;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const jaVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith("ja")) ||
      voices.find((v) => v.name.toLowerCase().includes("japan"));
    if (jaVoice) {
      utterance.voice = jaVoice;
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    // Abaikan jika browser memblokir autoplay audio
  }
}
