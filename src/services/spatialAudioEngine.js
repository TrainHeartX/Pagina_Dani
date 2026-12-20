// Web Audio API Synthesizer for Spatial Sound FX & Awwwards Ambient Soundscape (No external audio MP3 files required)
let audioCtx = null;
let isAudioEnabled = true;
let ambientNodes = null;
let isAmbientPlaying = false;

const getAudioContext = () => {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      audioCtx = new AudioContext();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
};

export const setSpatialAudioEnabled = (enabled) => {
  isAudioEnabled = enabled;
  if (!enabled && isAmbientPlaying) {
    stopAmbientSoundscape();
  }
};

export const getSpatialAudioEnabled = () => isAudioEnabled;
export const getAmbientPlayingState = () => isAmbientPlaying;

export const playHoverTickSound = () => {
  if (!isAudioEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.035);

    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.035);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.035);
  } catch (e) {
    // Ignore audio context restrictions before user gesture
  }
};

export const playShutterTransitionSound = () => {
  if (!isAudioEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [196.0, 293.66, 440.0]; // Warm G-D-A cinematic fifth chord
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(f * 0.95, now + i * 0.03);
      osc.frequency.exponentialRampToValueAtTime(f, now + 0.35 + i * 0.03);

      gain.gain.setValueAtTime(0.001, now + i * 0.03);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.08 + i * 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.55 + i * 0.03);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + i * 0.03);
      osc.stop(now + 0.6 + i * 0.03);
    });
  } catch (e) {
    // Ignore
  }
};

export const startAmbientSoundscape = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return false;
    if (isAmbientPlaying) return true;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 1.5);
    masterGain.connect(ctx.destination);

    // Warm 432Hz-inspired harmonic pad oscillators
    const freqs = [108, 162, 216, 324];
    const oscs = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.detune.setValueAtTime((idx - 1.5) * 4, ctx.currentTime);
      oscGain.gain.setValueAtTime(idx === 3 ? 0.15 : 0.3, ctx.currentTime);
      osc.connect(oscGain);
      oscGain.connect(masterGain);
      osc.start();
      return osc;
    });

    ambientNodes = { masterGain, oscs };
    isAmbientPlaying = true;
    isAudioEnabled = true;
    return true;
  } catch (e) {
    console.warn('Ambient audio error', e);
    return false;
  }
};

export const stopAmbientSoundscape = () => {
  try {
    if (!ambientNodes || !audioCtx) {
      isAmbientPlaying = false;
      return false;
    }
    const now = audioCtx.currentTime;
    ambientNodes.masterGain.gain.setValueAtTime(ambientNodes.masterGain.gain.value, now);
    ambientNodes.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    const nodesToStop = ambientNodes;
    ambientNodes = null;
    isAmbientPlaying = false;
    setTimeout(() => {
      nodesToStop.oscs.forEach((o) => {
        try { o.stop(); } catch (_) {}
      });
    }, 450);
    return false;
  } catch (e) {
    isAmbientPlaying = false;
    return false;
  }
};

export const toggleAmbientSoundscape = () => {
  if (isAmbientPlaying) {
    stopAmbientSoundscape();
    return false;
  } else {
    return startAmbientSoundscape();
  }
};

export const playMetallicCapClickSound = () => {
  if (!isAudioEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch (e) {
    console.warn('Audio playback error', e);
  }
};

export const playGoldChimeSound = () => {
  if (!isAudioEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.04);

      gain.gain.setValueAtTime(0.15, ctx.currentTime + idx * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.04 + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + idx * 0.04);
      osc.stop(ctx.currentTime + idx * 0.04 + 0.3);
    });
  } catch (e) {
    console.warn('Audio playback error', e);
  }
};

export const playCellularHumSound = () => {
  if (!isAudioEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(220, ctx.currentTime + 0.2);

    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  } catch (e) {
    console.warn('Audio playback error', e);
  }
};
