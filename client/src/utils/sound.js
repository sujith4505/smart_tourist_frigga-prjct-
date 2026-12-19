let ctx;
export function playAlertSound(seconds = 3) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator(), gain = ctx.createGain(), t = ctx.currentTime;
    osc.type = 'square'; gain.gain.value = 0.25;
    osc.connect(gain); gain.connect(ctx.destination);
    for (let i = 0; i < seconds / 0.6; i++) {          // two-tone siren
      osc.frequency.setValueAtTime(880, t + i * 0.6);
      osc.frequency.setValueAtTime(660, t + i * 0.6 + 0.3);
    }
    osc.start(t); osc.stop(t + seconds);
  } catch { /* sound is optional */ }
}