// Small original sounds, all made with WebAudio — no audio files.
// A soft pluck for a click, a wooden clunk for the chest, a flutter for
// the gull, and a little rising fanfare when the lamp is lit.

let audioCtx = null;

function ctx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') void audioCtx.resume();
  return audioCtx;
}

function tone(freq, when, dur, type, gain) {
  const ac = ctx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, ac.currentTime + when);
  g.gain.exponentialRampToValueAtTime(gain, ac.currentTime + when + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + dur);
  osc.connect(g);
  g.connect(ac.destination);
  osc.start(ac.currentTime + when);
  osc.stop(ac.currentTime + when + dur + 0.05);
}

/** A soft wooden pluck: clicks, the chart, the radio. */
export function chime() {
  tone(523.25, 0, 0.25, 'triangle', 0.12);
  tone(783.99, 0.08, 0.3, 'triangle', 0.08);
}

/** A low wooden clunk: the chest opening. */
export function clunk() {
  tone(98, 0, 0.22, 'sine', 0.22);
  tone(147, 0.06, 0.25, 'triangle', 0.12);
}

/** A quick flutter of wings: the gull. */
export function flutter() {
  tone(880, 0, 0.07, 'square', 0.04);
  tone(1174.66, 0.07, 0.07, 'square', 0.04);
  tone(880, 0.14, 0.09, 'square', 0.04);
}

/** A rising little fanfare: the lamp is lit. */
export function fanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, i) => tone(n, i * 0.12, 0.45, 'triangle', 0.14));
  tone(1318.5, 0.5, 0.7, 'triangle', 0.1);
}
