(() => {
  let sharedAudioCtx = null;

  function getAudioContext() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!sharedAudioCtx) sharedAudioCtx = new Ctx();
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  }

  function scheduleTone(ctx, { type, startTime, duration, startFreq, endFreq, peakGain }) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startTime);
    if (endFreq && endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration * 0.65);
    }

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  /** Play a crisp ascending two-note chime for a correct quiz answer. */
  window.playQuizCorrectSfx = function playQuizCorrectSfx() {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      scheduleTone(ctx, {
        type: 'sine',
        startTime: now,
        duration: 0.14,
        startFreq: 587.33,
        endFreq: 587.33,
        peakGain: 0.16,
      });
      scheduleTone(ctx, {
        type: 'sine',
        startTime: now + 0.085,
        duration: 0.24,
        startFreq: 880,
        endFreq: 932.33,
        peakGain: 0.18,
      });
    } catch (e) {}
  };

  /** Play a soft low falling tone for an incorrect quiz answer. */
  window.playQuizWrongSfx = function playQuizWrongSfx() {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      scheduleTone(ctx, {
        type: 'triangle',
        startTime: now,
        duration: 0.24,
        startFreq: 220,
        endFreq: 140,
        peakGain: 0.18,
      });
    } catch (e) {}
  };

  /** Play quiz feedback sound effect based on answer correctness. */
  window.playQuizSfx = function playQuizSfx(isCorrect) {
    if (isCorrect) window.playQuizCorrectSfx();
    else window.playQuizWrongSfx();
  };
})();
