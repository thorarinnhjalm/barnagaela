/**
 * Lúlla 2.0 — 100% Offline Web Audio API Bedside Sound Engine
 * Synthesizes 4 sleep-safe soothing sounds with click-free looping and smooth gain ramps.
 */

export const SOUND_IDS = ['brown', 'pink', 'ocean', 'womb'];
export const DEFAULT_VOLUME = 0.45;

const BUFFER_DURATION_SEC = 8;
const LOOP_CROSSFADE_SEC = 0.25;

/**
 * Generates a seamlessly loopable stereo AudioBuffer using a per-sample generator.
 * Crossfades the tail into the head so loop boundaries are 100% click-free.
 */
function createLoopableBuffer(ctx, durationSec, fillChannel) {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const fadeSamples = Math.floor(sampleRate * Math.min(LOOP_CROSSFADE_SEC, durationSec * 0.15));
  const totalSamples = length + fadeSamples;
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const raw = new Float32Array(totalSamples);
    fillChannel(raw, sampleRate, ch);

    const out = buffer.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      out[i] = raw[i];
    }

    // Equal-power / smooth raised-cosine crossfade of tail onto head
    for (let i = 0; i < fadeSamples; i++) {
      const t = i / fadeSamples;
      const fadeIn = Math.sin(t * Math.PI * 0.5);
      const fadeOut = Math.cos(t * Math.PI * 0.5);
      out[i] = out[i] * fadeIn + raw[length + i] * fadeOut;
    }
  }

  return buffer;
}

/**
 * Deep, warm brown noise via integrated white noise with gentle DC drift leak.
 */
function generateBrownBuffer(ctx) {
  return createLoopableBuffer(ctx, BUFFER_DURATION_SEC, (data) => {
    let lastOut = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      // Softly saturate to keep peaks warm and prevent clipping
      data[i] = Math.tanh(lastOut * 3.4) * 0.85;
    }
  });
}

/**
 * Soft pink noise using Paul Kellet's refined 7-stage filter (-3 dB/octave).
 */
function generatePinkBuffer(ctx) {
  return createLoopableBuffer(ctx, BUFFER_DURATION_SEC, (data) => {
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;

    // Warm up filter state so initial samples match steady-state spectrum
    for (let i = 0; i < 512; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      b6 = white * 0.115926;
    }

    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      const pink = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      b6 = white * 0.115926;
      data[i] = Math.tanh(pink * 0.12) * 0.82;
    }
  });
}

/**
 * Warm muffled maternal heartbeat loop (~63 BPM, 0.95s period) for the womb layer.
 * Uses raised-cosine envelopes on low frequencies so there are zero clicks or harsh transients.
 */
function generateHeartbeatBuffer(ctx) {
  const sampleRate = ctx.sampleRate;
  const periodSec = 0.95; // ~63 BPM calm resting pulse
  const length = Math.floor(sampleRate * periodSec);
  const buffer = ctx.createBuffer(2, length, sampleRate);

  const renderPulse = (data, startSec, durSec, freqHz, amp) => {
    const startIdx = Math.floor(startSec * sampleRate);
    const durSamples = Math.floor(durSec * sampleRate);
    for (let i = 0; i < durSamples; i++) {
      const idx = startIdx + i;
      if (idx >= data.length) break;
      const phase = i / durSamples;
      // Smooth Hann window envelope
      const env = 0.5 * (1 - Math.cos(2 * Math.PI * phase));
      const t = i / sampleRate;
      data[idx] += Math.sin(2 * Math.PI * freqHz * t) * env * amp;
    }
  };

  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    // Soft "lub" followed by gentler "dub"
    renderPulse(data, 0.08, 0.14, 54, 0.32);
    renderPulse(data, 0.29, 0.12, 46, 0.22);
  }

  return buffer;
}

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.buffers = {};
    this.activeVoice = null;
    this.volume = DEFAULT_VOLUME;
    this.cleanupTimers = new Set();
  }

  _ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        throw new Error('Web Audio API is not supported in this browser.');
      }
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  _getBuffer(kind) {
    const ctx = this.ctx;
    if (!this.buffers[kind]) {
      if (kind === 'brown') {
        this.buffers.brown = generateBrownBuffer(ctx);
      } else if (kind === 'pink') {
        this.buffers.pink = generatePinkBuffer(ctx);
      } else if (kind === 'heartbeat') {
        this.buffers.heartbeat = generateHeartbeatBuffer(ctx);
      }
    }
    return this.buffers[kind];
  }

  /**
   * Builds the Web Audio graph for one of the 4 soothing sound profiles.
   * Returns a voice object { soundId, voiceGain, stopSources, disconnect }.
   */
  _createVoice(soundId) {
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const voiceGain = ctx.createGain();
    voiceGain.gain.setValueAtTime(0, now);
    voiceGain.connect(this.masterGain);

    const sources = [];
    const nodes = [voiceGain];

    if (soundId === 'brown') {
      const src = ctx.createBufferSource();
      src.buffer = this._getBuffer('brown');
      src.loop = true;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(35, now);
      hp.Q.setValueAtTime(0.5, now);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(420, now);
      lp.Q.setValueAtTime(0.7, now);

      src.connect(hp);
      hp.connect(lp);
      lp.connect(voiceGain);
      src.start(now);

      sources.push(src);
      nodes.push(hp, lp);
    } else if (soundId === 'pink') {
      const src = ctx.createBufferSource();
      src.buffer = this._getBuffer('pink');
      src.loop = true;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(60, now);
      hp.Q.setValueAtTime(0.5, now);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2600, now);
      lp.Q.setValueAtTime(0.5, now);

      const trim = ctx.createGain();
      trim.gain.setValueAtTime(0.85, now);

      src.connect(hp);
      hp.connect(lp);
      lp.connect(trim);
      trim.connect(voiceGain);
      src.start(now);

      sources.push(src);
      nodes.push(hp, lp, trim);
    } else if (soundId === 'ocean') {
      // Blend brown + pink noise for rich surf body and soft foam
      const brownSrc = ctx.createBufferSource();
      brownSrc.buffer = this._getBuffer('brown');
      brownSrc.loop = true;

      const pinkSrc = ctx.createBufferSource();
      pinkSrc.buffer = this._getBuffer('pink');
      pinkSrc.loop = true;

      const brownMix = ctx.createGain();
      brownMix.gain.setValueAtTime(0.68, now);

      const pinkMix = ctx.createGain();
      pinkMix.gain.setValueAtTime(0.38, now);

      const waveFilter = ctx.createBiquadFilter();
      waveFilter.type = 'lowpass';
      waveFilter.frequency.setValueAtTime(620, now);
      waveFilter.Q.setValueAtTime(0.65, now);

      const waveGain = ctx.createGain();
      waveGain.gain.setValueAtTime(0.62, now);

      // Slow 0.11 Hz LFO (~9.1s ocean wave period)
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.11, now);

      const lfoFilterDepth = ctx.createGain();
      lfoFilterDepth.gain.setValueAtTime(380, now); // sweeps ~240 Hz – 1000 Hz

      const lfoGainDepth = ctx.createGain();
      lfoGainDepth.gain.setValueAtTime(0.3, now); // ebbs between ~0.32 and ~0.92

      brownSrc.connect(brownMix);
      pinkSrc.connect(pinkMix);
      brownMix.connect(waveFilter);
      pinkMix.connect(waveFilter);
      waveFilter.connect(waveGain);
      waveGain.connect(voiceGain);

      lfo.connect(lfoFilterDepth);
      lfoFilterDepth.connect(waveFilter.frequency);
      lfo.connect(lfoGainDepth);
      lfoGainDepth.connect(waveGain.gain);

      brownSrc.start(now);
      pinkSrc.start(now);
      lfo.start(now);

      sources.push(brownSrc, pinkSrc, lfo);
      nodes.push(brownMix, pinkMix, waveFilter, waveGain, lfoFilterDepth, lfoGainDepth);
    } else if (soundId === 'womb') {
      // Deep low-pass filtered rhythmic shhh / uterine blood-flow rumble
      const shhhSrc = ctx.createBufferSource();
      shhhSrc.buffer = this._getBuffer('brown');
      shhhSrc.loop = true;

      const shhhFilter = ctx.createBiquadFilter();
      shhhFilter.type = 'lowpass';
      shhhFilter.frequency.setValueAtTime(240, now);
      shhhFilter.Q.setValueAtTime(0.95, now);

      const shhhGain = ctx.createGain();
      shhhGain.gain.setValueAtTime(0.84, now);

      // Gentle rhythmic whoosh modulation
      const whooshLfo = ctx.createOscillator();
      whooshLfo.type = 'sine';
      whooshLfo.frequency.setValueAtTime(0.24, now);

      const whooshFilterDepth = ctx.createGain();
      whooshFilterDepth.gain.setValueAtTime(65, now);

      const whooshGainDepth = ctx.createGain();
      whooshGainDepth.gain.setValueAtTime(0.14, now);

      // Subtle, warm muffled heartbeat layer
      const heartSrc = ctx.createBufferSource();
      heartSrc.buffer = this._getBuffer('heartbeat');
      heartSrc.loop = true;

      const heartFilter = ctx.createBiquadFilter();
      heartFilter.type = 'lowpass';
      heartFilter.frequency.setValueAtTime(110, now);
      heartFilter.Q.setValueAtTime(0.7, now);

      const heartGain = ctx.createGain();
      heartGain.gain.setValueAtTime(0.55, now);

      shhhSrc.connect(shhhFilter);
      shhhFilter.connect(shhhGain);
      shhhGain.connect(voiceGain);

      whooshLfo.connect(whooshFilterDepth);
      whooshFilterDepth.connect(shhhFilter.frequency);
      whooshLfo.connect(whooshGainDepth);
      whooshGainDepth.connect(shhhGain.gain);

      heartSrc.connect(heartFilter);
      heartFilter.connect(heartGain);
      heartGain.connect(voiceGain);

      shhhSrc.start(now);
      whooshLfo.start(now);
      heartSrc.start(now);

      sources.push(shhhSrc, whooshLfo, heartSrc);
      nodes.push(
        shhhFilter,
        shhhGain,
        whooshFilterDepth,
        whooshGainDepth,
        heartFilter,
        heartGain
      );
    }

    return {
      soundId,
      voiceGain,
      cleanedUp: false,
      cleanup() {
        if (this.cleanedUp) return;
        this.cleanedUp = true;
        for (const src of sources) {
          try {
            src.stop();
          } catch {
            // already stopped
          }
          try {
            src.disconnect();
          } catch {
            // already disconnected
          }
        }
        for (const node of nodes) {
          try {
            node.disconnect();
          } catch {
            // already disconnected
          }
        }
      },
    };
  }

  _rampOutAndCleanup(voice, durationSec) {
    if (!voice || voice.cleanedUp || !this.ctx) return;
    const now = this.ctx.currentTime;
    const gainParam = voice.voiceGain.gain;

    gainParam.cancelScheduledValues(now);
    gainParam.setValueAtTime(gainParam.value, now);
    gainParam.linearRampToValueAtTime(0, now + Math.max(0.05, durationSec));

    const timerId = window.setTimeout(() => {
      this.cleanupTimers.delete(timerId);
      voice.cleanup();
    }, Math.ceil((durationSec + 0.15) * 1000));
    this.cleanupTimers.add(timerId);
  }

  /**
   * Starts playing a sound with a smooth 0.8s linear ramp-in.
   * If another sound is playing, smoothly crossfades out the previous voice.
   */
  play(soundId = 'brown', { fadeInSeconds = 0.8 } = {}) {
    const validId = SOUND_IDS.includes(soundId) ? soundId : 'brown';
    const ctx = this._ensureContext();
    const now = ctx.currentTime;

    if (this.activeVoice) {
      const prev = this.activeVoice;
      this.activeVoice = null;
      this._rampOutAndCleanup(prev, 0.8);
    }

    const voice = this._createVoice(validId);
    voice.voiceGain.gain.cancelScheduledValues(now);
    voice.voiceGain.gain.setValueAtTime(0, now);
    voice.voiceGain.gain.linearRampToValueAtTime(1, now + Math.max(0.05, fadeInSeconds));

    this.activeVoice = voice;
    return validId;
  }

  /**
   * Smoothly ramps out the active voice (default 1.2s, or 30s when timer ends).
   */
  stop({ fadeOutSeconds = 1.2 } = {}) {
    if (!this.activeVoice) return;
    const voice = this.activeVoice;
    this.activeVoice = null;
    this._rampOutAndCleanup(voice, fadeOutSeconds);
  }

  /**
   * Begins a gentle fade-out (e.g. 30s timer end) while keeping the voice active
   * so it can be restored if the user extends or cancels the timer.
   */
  beginFadeOut(durationSeconds = 30) {
    if (!this.activeVoice || !this.ctx) return;
    const now = this.ctx.currentTime;
    const gainParam = this.activeVoice.voiceGain.gain;
    gainParam.cancelScheduledValues(now);
    gainParam.setValueAtTime(gainParam.value, now);
    gainParam.linearRampToValueAtTime(0, now + Math.max(0.1, durationSeconds));
  }

  /**
   * Cancels an in-progress fade-out and smoothly returns voice gain to full level.
   */
  cancelFadeOut(rampSeconds = 0.5) {
    if (!this.activeVoice || !this.ctx) return;
    const now = this.ctx.currentTime;
    const gainParam = this.activeVoice.voiceGain.gain;
    gainParam.cancelScheduledValues(now);
    gainParam.setValueAtTime(gainParam.value, now);
    gainParam.linearRampToValueAtTime(1, now + rampSeconds);
  }

  /**
   * Sets master volume in [0, 1] with a short click-free linear ramp.
   */
  setVolume(value) {
    const clamped = Math.max(0, Math.min(1, Number(value) || 0));
    this.volume = clamped;
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      const param = this.masterGain.gain;
      param.cancelScheduledValues(now);
      param.setValueAtTime(param.value, now);
      param.linearRampToValueAtTime(clamped, now + 0.06);
    }
    return clamped;
  }

  dispose() {
    for (const timerId of this.cleanupTimers) {
      window.clearTimeout(timerId);
    }
    this.cleanupTimers.clear();
    if (this.activeVoice) {
      this.activeVoice.cleanup();
      this.activeVoice = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
      this.buffers = {};
    }
  }
}

export const soundEngine = new SoundEngine();
export default soundEngine;
