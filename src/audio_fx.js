// src/audio_fx.js
// 《虚海纪年仪 v3.0》纯代码 WebAudio 秘仪轻音效合成器（0 外部文件，可一键静音）

const AETHER_AUDIO_MODULE = (() => {
  let ctx = null, voices = 0;

  function ensureCtx(hostWin) {
    try {
      const AC = hostWin.AudioContext || hostWin.webkitAudioContext;
      if (!AC) return null;
      if (!ctx || ctx.state === "closed") ctx = new AC();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    } catch (_) {
      return null;
    }
  }

  function playTone(hostWin, enabled, freq, dur, type = "sine", gainVal = 0.05, delay = 0) {
    if (!enabled) return;
    const c = ensureCtx(hostWin);
    if (!c) return;
    try {
      const now = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
        if (ctx === c && --voices === 0) c.suspend().catch(() => {});
      };
      voices++;
      osc.start(now);
      osc.stop(now + dur + 0.03);
    } catch (_) {}
  }

  return {
    dispose() {
      const c = ctx;
      ctx = null;
      voices = 0;
      if (c && c.state !== "closed") c.close().catch(() => {});
    },
    playPageTurn(hostWin, enabled) {
      playTone(hostWin, enabled, 523.25, 0.14, "triangle", 0.032, 0);
      playTone(hostWin, enabled, 659.25, 0.18, "sine", 0.024, 0.04);
    },
    playSealStamp(hostWin, enabled) {
      playTone(hostWin, enabled, 164.81, 0.28, "triangle", 0.07, 0);
      playTone(hostWin, enabled, 329.63, 0.36, "sine", 0.045, 0.03);
      playTone(hostWin, enabled, 659.25, 0.55, "sine", 0.03, 0.08);
    },
    playRiftShimmer(hostWin, enabled) {
      playTone(hostWin, enabled, 440, 0.22, "sine", 0.03, 0);
      playTone(hostWin, enabled, 587.33, 0.26, "sine", 0.028, 0.05);
      playTone(hostWin, enabled, 880, 0.32, "triangle", 0.022, 0.1);
    },
    playProphecyShatter(hostWin, enabled) {
      const notes = [1174.66, 987.77, 783.99, 622.25, 440, 293.66];
      notes.forEach((f, idx) => {
        playTone(hostWin, enabled, f, 0.28, idx % 2 === 0 ? "sine" : "triangle", 0.024, idx * 0.035);
      });
    }
  };
})();
