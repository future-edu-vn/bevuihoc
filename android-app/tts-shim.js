/* Chỉ dùng trong bản APK (Capacitor). WebView của Android không có speechSynthesis
   và không tải file từ link được. Tệp này:
   1) giả lập speechSynthesis bằng plugin đọc tiếng của Android (TextToSpeech);
   2) cung cấp window.apkSaveFile(tên, nội dung) để lưu/chia sẻ file sao lưu. */
(function () {
  window.NO_SW = 1;
  window.IS_APK = 1;
  var C = window.Capacitor || {};
  function call(plugin, method, opts) {
    if (C.Plugins && C.Plugins[plugin] && typeof C.Plugins[plugin][method] === 'function') return C.Plugins[plugin][method](opts || {});
    if (typeof C.nativePromise === 'function') return C.nativePromise(plugin, method, opts || {});
    return Promise.reject(new Error('Capacitor bridge unavailable'));
  }
  /* --- Lưu file sao lưu: ghi vào bộ nhớ tạm rồi mở bảng Chia sẻ của Android --- */
  window.apkSaveFile = function (name, text) {
    return call('Filesystem', 'writeFile', { path: name, data: text, directory: 'CACHE', encoding: 'utf8' })
      .then(function (r) { return call('Share', 'share', { title: name, dialogTitle: 'Lưu file sao lưu', files: [r.uri] }); });
  };
  /* --- Giọng đọc --- */
  if ('speechSynthesis' in window && window.speechSynthesis) return;
  var voices = [];
  function V(name, lang) { return { name: name, lang: lang, localService: true, default: false, voiceURI: name }; }
  var synth = {
    speaking: false, pending: false, paused: false, onvoiceschanged: null,
    getVoices: function () { return voices.slice(); },
    speak: function (u) {
      var lang = (u.voice && u.voice.lang) || u.lang || 'en-US';
      synth.speaking = true;
      if (typeof u.onstart === 'function') try { u.onstart({}); } catch (e) { }
      call('TextToSpeech', 'speak', { text: String(u.text || ''), lang: lang, rate: Math.max(0.1, Math.min(2, +u.rate || 1)), pitch: +u.pitch || 1, volume: 1, category: 'playback', queueStrategy: 0 })
        .then(function () { synth.speaking = false; if (typeof u.onend === 'function') try { u.onend({}); } catch (e) { } })
        .catch(function (e) { synth.speaking = false; if (typeof u.onerror === 'function') try { u.onerror({ error: String(e) }); } catch (x) { } });
    },
    cancel: function () { synth.speaking = false; call('TextToSpeech', 'stop').catch(function () { }); },
    pause: function () { }, resume: function () { }
  };
  window.SpeechSynthesisUtterance = function (text) {
    this.text = text || ''; this.lang = 'en-US'; this.rate = 1; this.pitch = 1; this.volume = 1; this.voice = null;
    this.onend = null; this.onstart = null; this.onerror = null;
  };
  window.speechSynthesis = synth;
  function refresh() {
    var out = [];
    var chk = function (lang, name) {
      return call('TextToSpeech', 'isLanguageSupported', { lang: lang })
        .then(function (r) { if (r && r.supported) out.push(V(name, lang)); }).catch(function () { });
    };
    Promise.all([chk('en-US', 'Android English (US)'), chk('en-GB', 'Android English (UK)'), chk('vi-VN', 'Android Tiếng Việt')]).then(function () {
      voices = out;
      if (typeof synth.onvoiceschanged === 'function') try { synth.onvoiceschanged(); } catch (e) { }
    });
  }
  refresh();
})();
