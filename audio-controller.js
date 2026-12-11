/* One current request across screens; never substitute a voice from another language. */
(() => {
  'use strict';
  let sequence = 0, current = null, clipPlayer = null, wolofManifest = null, wolofClipCount = 0, wolofManifestLoaded = false;
  const locales = ['en-US', 'es-ES', 'fr-FR', 'ar-SA', 'de-DE', 'wo-SN'];
  const languageCode = locale => String(locale || 'en-US').replace(/_/g, '-').split('-')[0].toLowerCase();
  const clipKey = text => String(text || '').normalize('NFC').trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ');
  const emit = (state, detail = '') => window.dispatchEvent(new CustomEvent('learning-audio-state', { detail: { state, detail } }));
  const errorMessage = status => ({ unavailable: 'Aucune voix disponible pour cette phrase dans cette langue. Vérifie les voix installées.', unsupported: 'Cette langue ne possède pas encore de voix sur cet appareil.', not_ready: 'Les voix se préparent. Réessaie dans un instant.', timeout: 'La voix ne répond pas. Vérifie ta connexion ou les voix installées.', error: 'Lecture audio indisponible. Réessaie ou vérifie les voix installées.' }[status] || '');
  function settle(id, status) {
    if (!current || current.id !== String(id)) return;
    const request = current; current = null; clearTimeout(request.timer);
    const message = errorMessage(status);
    emit(message ? 'error' : 'idle', message); request.resolve(status);
  }
  function stopEngines() {
    try { window.AndroidTTS?.stop?.(); } catch (_) {}
    try { window.speechSynthesis?.cancel(); } catch (_) {}
    if (clipPlayer) { clipPlayer.onended = null; clipPlayer.onerror = null; clipPlayer.pause(); clipPlayer.removeAttribute('src'); clipPlayer.load(); clipPlayer = null; }
  }
  function stop() {
    const id = current?.id;
    if (id) settle(id, 'cancelled');
    stopEngines();
  }
  function browserVoice(language) {
    if (!window.speechSynthesis) return null;
    const code = languageCode(language);
    const voices = speechSynthesis.getVoices().filter(v => languageCode(v.lang) === code);
    voices.sort((a, b) => {
      const score = v => (String(v.lang).toLowerCase() === String(language).toLowerCase() ? 20 : 0) + (/natural|neural|premium|enhanced/i.test(v.name) ? 100 : 0) + (v.localService ? 5 : 0);
      return score(b) - score(a);
    });
    return voices[0] || null;
  }
  async function getWolofManifest() {
    if (!wolofManifest) wolofManifest = Promise.resolve().then(() => typeof fetch === 'function' ? fetch('audio/wo/manifest.json') : { ok: false }).then(r => r.ok ? r.json() : { clips: [] }).catch(() => ({ clips: [] })).then(data => { wolofClipCount = (data.clips || []).length; wolofManifestLoaded = true; window.dispatchEvent(new Event('learning-audio-voices')); return data; });
    return wolofManifest;
  }
  async function playInBrowser(phrase, rate, language, id) {
    if (languageCode(language) === 'wo') {
      const manifest = await getWolofManifest();
      if (current?.id !== id) return;
      const clip = (manifest.clips || []).find(item => clipKey(item.text) === clipKey(phrase) && /^audio\/wo\/[a-zA-Z0-9_-]+\.(wav|mp3|ogg)$/.test(item.file));
      if (clip) {
        const player = new Audio(clip.file); clipPlayer = player;
        player.playbackRate = Math.max(.65, Math.min(rate / .82, 1.35));
        player.onplaying = () => { if (current?.id === id) emit('speaking'); };
        player.onended = () => { if (clipPlayer === player) clipPlayer = null; settle(id, 'done'); };
        player.onerror = () => settle(id, 'error');
        try { await player.play(); } catch (_) { settle(id, 'error'); }
        return;
      }
    }
    if (!window.speechSynthesis) { settle(id, 'unavailable'); return; }
    let voice = browserVoice(language);
    if (!voice && speechSynthesis.getVoices().length === 0) {
      await new Promise(resolve => setTimeout(resolve, 600));
      if (current?.id !== id) return;
      voice = browserVoice(language);
    }
    if (!voice) { settle(id, 'unavailable'); return; }
    const u = new SpeechSynthesisUtterance(phrase); u.lang = voice.lang; u.voice = voice; u.rate = rate;
    u.onstart = () => { if (current?.id === id) emit('speaking'); };
    u.onend = () => settle(id, 'done'); u.onerror = () => settle(id, 'error');
    speechSynthesis.speak(u);
  }
  function speak(text, rate = 0.78, language = 'en-US') {
    stop();
    const phrase = String(text || '').trim();
    if (!phrase) return Promise.resolve('empty');
    const id = `${Date.now()}-${++sequence}`;
    const safeRate = Math.max(.45, Math.min(Number(rate) || .78, 1.25));
    return new Promise(resolve => {
      current = { id, resolve, timer: setTimeout(() => { if (current?.id === id) { settle(id, 'timeout'); stopEngines(); } }, Math.max(20000, phrase.length * 240)) };
      emit('preparing');
      try {
        if (window.AndroidTTS?.speakRequest) { AndroidTTS.speakRequest(phrase, safeRate, language, id); return; }
        playInBrowser(phrase, safeRate, language, id).catch(() => settle(id, 'error'));
      } catch (_) { settle(id, 'error'); }
    });
  }
  function preload(text, rate = 0.78, language = 'en-US') {
    if (languageCode(language) !== 'en') return;
    try { window.AndroidTTS?.preload?.(String(text), rate); } catch (_) {}
  }
  function getLanguageStatus(language) {
    try { if (window.AndroidTTS?.getLanguageStatus) return JSON.parse(AndroidTTS.getLanguageStatus(language)); } catch (_) {}
    const voice = browserVoice(language);
    if (languageCode(language) === 'wo') {
      getWolofManifest();
      if (wolofClipCount > 0) return { language: 'wo', locale: language, available: true, ready: true, ttsAvailable: !!voice, bundledCount: wolofClipCount, voice: 'Wolof · audio des leçons', requiresNetwork: false, message: 'Audio wolof embarqué pour les leçons' };
      if (!wolofManifestLoaded && !voice) return { language: 'wo', locale: language, available: false, ready: false, bundledCount: 0, voice: 'Préparation audio', message: 'Vérification des leçons audio' };
    }
    return { language: languageCode(language), locale: language, available: !!voice, ready: true, ttsAvailable: !!voice, bundledCount: 0, voice: voice?.name || 'Voix à installer', requiresNetwork: voice ? !voice.localService : false, message: voice ? 'Voix disponible' : 'Aucune voix dans cette langue sur cet appareil' };
  }
  function getLanguages() {
    try { if (window.AndroidTTS?.getAvailableLanguages) return JSON.parse(AndroidTTS.getAvailableLanguages()); } catch (_) {}
    return locales.map(getLanguageStatus);
  }
  function installVoices() { try { window.AndroidTTS?.installVoices?.(); } catch (_) {} }
  window.onNativeTtsFinished = (id, status = 'done') => settle(id, status);
  window.onNativeTtsStarted = id => { if (current?.id === String(id)) emit('speaking'); };
  window.onNativeAudioInterrupted = () => { stop(); window.dispatchEvent(new Event('learning-interrupted')); };
  window.LearningAudio = { speak, stop, preload, getLanguages, getLanguageStatus, installVoices, isBusy: () => current !== null };
  window.addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { stop(); try { window.AndroidSpeech?.cancelRecognition?.(); } catch (_) {} window.dispatchEvent(new Event('learning-interrupted')); }
  });
})();
