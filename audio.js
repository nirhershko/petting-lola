// Procedural Web Audio soundscape for Petting Lola
// Zero external files required — fur rustle, sighs, tail thumps, boops, treats, coins, toys, puppy yips, and fanfares.

class LolaAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.strokeGain = null;
    this.strokeFilter = null;
    this.noiseBuffer = null;
    this.lastThumpAt = 0;
    this.lastSighAt = 0;
    this.lastYipAt = 0;
  }

  ensureContext() {
    if (!this.enabled) return false;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this._setupStrokeSynth();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  _createPinkNoiseBuffer(ctx) {
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  _setupStrokeSynth() {
    this.noiseBuffer = this._createPinkNoiseBuffer(this.ctx);

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 650;
    filter.Q.value = 1.2;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.0001;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start();

    this.strokeFilter = filter;
    this.strokeGain = gain;
  }

  setEnabled(flag) {
    this.enabled = flag;
    if (!flag && this.strokeGain && this.ctx) {
      this.strokeGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.04);
    }
  }

  updateStroke(speedPxPerSec, tool = 'hand', isOnLola = false) {
    if (!this.enabled || !this.ctx || !this.strokeGain) return;
    const now = this.ctx.currentTime;
    if (!isOnLola || speedPxPerSec < 12) {
      this.strokeGain.gain.setTargetAtTime(0.0001, now, 0.06);
      return;
    }

    const norm = Math.min(1, speedPxPerSec / 650);
    const targetGain = (tool === 'brush' ? 0.22 : 0.16) * (0.25 + norm * 0.75);
    const targetFreq = tool === 'brush'
      ? 1100 + norm * 950
      : 460 + norm * 520;

    this.strokeGain.gain.setTargetAtTime(targetGain, now, 0.05);
    this.strokeFilter.frequency.setTargetAtTime(targetFreq, now, 0.06);
  }

  playBoop() {
    if (!this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(580, now + 0.09);
    osc.frequency.exponentialRampToValueAtTime(430, now + 0.19);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  playTailThump(intensity = 0.7) {
    if (!this.ensureContext()) return;
    const nowMs = performance.now();
    if (nowMs - this.lastThumpAt < 340) return;
    this.lastThumpAt = nowMs;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(118, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.12);

    const vol = Math.min(0.16, 0.07 + intensity * 0.08);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.15);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  playHappySigh() {
    if (!this.ensureContext() || !this.noiseBuffer) return;
    const nowMs = performance.now();
    if (nowMs - this.lastSighAt < 3500) return;
    this.lastSighAt = nowMs;

    const now = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(220, now + 0.75);
    filter.Q.value = 3.2;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0005, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.16);
    gain.gain.exponentialRampToValueAtTime(0.0006, now + 0.85);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + 0.9);

    const hum = this.ctx.createOscillator();
    const humGain = this.ctx.createGain();
    hum.type = 'sine';
    hum.frequency.setValueAtTime(165, now);
    hum.frequency.exponentialRampToValueAtTime(118, now + 0.65);

    humGain.gain.setValueAtTime(0.0005, now);
    humGain.gain.linearRampToValueAtTime(0.04, now + 0.14);
    humGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.72);

    hum.connect(humGain);
    humGain.connect(this.ctx.destination);
    hum.start(now);
    hum.stop(now + 0.75);
  }

  playTreatCrunch() {
    if (!this.ensureContext() || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const offsets = [0, 0.11, 0.23];

    offsets.forEach((offset, idx) => {
      const t = now + offset;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1400 + idx * 240;
      filter.Q.value = 1.6;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.26, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.085);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      src.start(t, Math.random() * 0.8, 0.1);
    });

    this.playWarmNote(523.25, 0.34, 0.08);
    this.playWarmNote(659.25, 0.44, 0.09);
  }

  // Sparkling golden Paw Coin collect chime!
  playCoinCollect() {
    if (!this.ensureContext()) return;
    this.playWarmNote(987.77, 0, 0.075);
    this.playWarmNote(1318.51, 0.06, 0.085);
  }

  // Crisp shop purchase jingle
  playPurchase() {
    if (!this.ensureContext()) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
      this.playWarmNote(n, i * 0.06, 0.085);
    });
  }

  // Bouncy tennis ball boing!
  playBallBounce(pitchMult = 1) {
    if (!this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190 * pitchMult, now);
    osc.frequency.exponentialRampToValueAtTime(340 * pitchMult, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(220 * pitchMult, now + 0.16);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.18);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  // Classic rubber squeaky-toy squeak!
  playSqueak(delaySec = 0) {
    if (!this.ensureContext()) return;
    const t = this.ctx.currentTime + delaySec;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1150, t);
    osc.frequency.exponentialRampToValueAtTime(1850, t + 0.07);
    osc.frequency.exponentialRampToValueAtTime(1320, t + 0.16);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.12, t + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.18);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.19);
  }

  // Playful rope tug shake
  playRopeTug() {
    if (!this.ensureContext()) return;
    this.playTailThump(0.85);
    this.playWarmNote(392.0, 0.08, 0.07);
    this.playWarmNote(493.88, 0.18, 0.075);
  }

  // Tiny adorable puppy yip! (pitch varies per puppy: Milo, Sunny, Pip)
  playPuppyYip(pitch = 1.0) {
    if (!this.ensureContext()) return;
    const nowMs = performance.now();
    if (nowMs - this.lastYipAt < 420) return;
    this.lastYipAt = nowMs;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(980 * pitch, now + 0.065);
    osc.frequency.exponentialRampToValueAtTime(740 * pitch, now + 0.14);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.16);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  // Joyful family celebration fanfare when Lola's 3 puppies arrive!
  playFamilyFanfare() {
    if (!this.ensureContext()) return;
    const melody = [
      { f: 392.0,  d: 0.00, g: 0.09 },
      { f: 493.88, d: 0.09, g: 0.09 },
      { f: 587.33, d: 0.18, g: 0.095 },
      { f: 783.99, d: 0.28, g: 0.11 },
      { f: 659.25, d: 0.40, g: 0.09 },
      { f: 783.99, d: 0.50, g: 0.10 },
      { f: 987.77, d: 0.62, g: 0.11 },
      { f: 1174.66, d: 0.76, g: 0.10 }
    ];
    melody.forEach((m) => this.playWarmNote(m.f, m.d, m.g));
    setTimeout(() => this.playPuppyYip(0.95), 420);
    setTimeout(() => this.playPuppyYip(1.12), 860);
  }

  playWarmNote(freq, delaySec = 0, peakGain = 0.09) {
    if (!this.ensureContext()) return;
    const t = this.ctx.currentTime + delaySec;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, t);

    const g2 = this.ctx.createGain();
    g2.gain.value = 0.16;

    gain.gain.setValueAtTime(0.0005, t);
    gain.gain.linearRampToValueAtTime(peakGain, t + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0006, t + 0.65);

    osc.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc2.start(t);
    osc.stop(t + 0.68);
    osc2.stop(t + 0.68);
  }

  playAffectionChime(celebration = false) {
    if (!this.ensureContext()) return;
    const notes = celebration
      ? [392.0, 493.88, 587.33, 739.99, 783.99, 987.77]
      : [440.0, 554.37, 659.25];

    notes.forEach((n, i) => {
      this.playWarmNote(n, i * 0.075, celebration ? 0.085 : 0.065);
    });
  }
}

window.LolaAudio = LolaAudio;
