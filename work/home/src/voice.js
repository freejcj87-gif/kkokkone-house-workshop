// Reads a line aloud with a voice that is on the device, so no text leaves it. Returns false when there is no such voice.
const korean = () => globalThis.speechSynthesis?.getVoices().find(v => v.localService && v.lang.toLowerCase().startsWith('ko'));
export const canSpeak = () => !!korean();
export function speak(text) { const voice = korean(); if (!voice) return false; try { const S = speechSynthesis, u = new SpeechSynthesisUtterance(text); S.cancel(); u.lang = voice.lang; u.voice = voice; u.rate = .9; u.pitch = 1.15; S.speak(u); return true; } catch { return false; } }
export const hush = () => globalThis.speechSynthesis?.cancel();
