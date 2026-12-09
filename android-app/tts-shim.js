/* Chỉ dùng trong bản APK: WebView của Android không có speechSynthesis.
   Tệp này giả lập speechSynthesis bằng plugin đọc tiếng của Android (TextToSpeech). */
(function () {
  window.NO_SW = 1;
  window.IS_APK = 1;
  if ('speechSynthesis' in window) return;
  var C = window.Capacitor || {};
  var T = (C.Plugins && C.Plugins.TextToSpeech) || (C.registerPlugin && C.registerPlugin('TextToSpeech'));
  if (!T) return;
  var voices = [], handler = null;
  function V(name, lang) { return { name: name, lang: lang, localService: true, default: false, voiceURI: name }; }
  function refresh() {
    var out = [];
    var chk = function (lang, name) {
      return T.isLanguageSupported({ lang: lang }).then(function (r) { if (r && r.supported) out.push(V(name, lang)); }).catch(function () { });
    };
    Promise.all([chk('en-US', 'Android English (US)'), chk('en-GB', 'Android English (UK)'), chk('vi-VN', 'Android Tiếng Việt')]).then(function () {
      voices = out;
      if (typeof synth.onvoiceschanged === 'function') try { synth.onvoiceschanged(); } catch (e) { }
    });
  }
  window.SpeechSynthesisUtterance = function (text) {
    this.text = text || ''; this.lang = 'en-US'; this.rate = 1; this.pitch = 1; this.volume = 1; this.voice = null;
    this.onend = null; this.onstart = null; this.onerror = null;
  };
  var synth = {
    speaking: false, pending: false, paused: false, onvoiceschanged: null,
    getVoices: function () { return voices.slice(); },
    speak: function (u) {
      var lang = (u.voice && u.voice.lang) || u.lang || 'en-US';
      synth.speaking = true;
      if (typeof u.onstart === 'function') try { u.onstart({}); } catch (e) { }
      T.speak({ text: String(u.text || ''), lang: lang, rate: Math.max(0.1, Math.min(2, +u.rate || 1)), pitch: +u.pitch || 1, volume: 1, category: 'playback' })
        .then(function () { synth.speaking = false; if (typeof u.onend === 'function') try { u.onend({}); } catch (e) { } })
        .catch(function (e) { synth.speaking = false; if (typeof u.onerror === 'function') try { u.onerror({ error: String(e) }); } catch (x) { } });
    },
    cancel: function () { synth.speaking = false; try { T.stop(); } catch (e) { } },
    pause: function () { }, resume: function () { }
  };
  window.speechSynthesis = synth;
  refresh();
})();
