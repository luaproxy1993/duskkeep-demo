export class AudioBus {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private music: GainNode | null = null;
  private wanted = false;
  private started = false;
  private muted = false;
  private timer = 0;
  private night = false;
  private step = 0;
  private last = 0;

  unlock(): void {
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      this.ctx = new Ctx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.8;
      this.master.connect(this.ctx.destination);
      this.music = this.ctx.createGain();
      this.music.gain.value = 0.0;
      this.music.connect(this.master);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    this.wanted = true;
    if (this.master) this.master.gain.value = this.muted ? 0 : 0.8;
    if (this.music) this.music.gain.value = this.muted ? 0 : 0.2;
    this.started = true;
  }

  isMuted(): boolean {
    return this.muted;
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.master) this.master.gain.value = this.muted ? 0 : 0.8;
    if (this.music) this.music.gain.value = this.muted ? 0 : 0.2;
    if (!this.muted) {
      this.unlock();
      this.play("ui");
    }
    return this.muted;
  }

  setNight(night: boolean): void {
    this.night = night;
  }

  suspendIfHidden(): void {
    if (!this.ctx) return;
    if (document.hidden) void this.ctx.suspend();
    else if (this.wanted && !this.muted) void this.ctx.resume();
  }

  update(dt: number): void {
    if (!this.started || !this.ctx || !this.music || this.muted) return;
    this.timer -= dt;
    if (this.timer > 0) return;
    this.timer = this.night ? 0.55 : 0.72;
    const scale = this.night ? [98, 116, 130, 146, 174] : [262, 294, 330, 392, 440];
    const freq = scale[this.step % scale.length];
    this.step++;
    this.tone(freq, this.night ? 0.5 : 0.42, this.night ? "sine" : "triangle", this.night ? 0.028 : 0.016, this.music);
  }

  play(kind: string): void {
    if (!this.ctx || !this.master || !this.wanted || this.muted) return;
    const now = this.ctx.currentTime;
    if (now - this.last < 0.028 && (kind === "shoot" || kind === "hit" || kind === "frost")) return;
    this.last = now;
    if (kind === "shoot") {
      this.blip(560, 190, 0.055, "triangle", 0.055);
    } else if (kind === "sword") {
      this.blip(780, 240, 0.065, "sawtooth", 0.04);
      this.noise(0.045, 0.035, 1600);
    } else if (kind === "frost") {
      this.tone(1180, 0.08, "sine", 0.045, this.master);
      this.tone(1680, 0.11, "triangle", 0.035, this.master, 0.03);
    } else if (kind === "hit") {
      this.noise(0.045, 0.045, 950);
    } else if (kind === "coin") {
      this.tone(920, 0.065, "sine", 0.055, this.master);
      this.tone(1380, 0.095, "sine", 0.045, this.master, 0.045);
    } else if (kind === "build") {
      this.sweep(190, 680, 0.2, 0.075);
    } else if (kind === "talent") {
      this.tone(587, 0.09, "triangle", 0.05, this.master);
      this.tone(880, 0.14, "triangle", 0.05, this.master, 0.06);
      this.tone(1174, 0.18, "sine", 0.04, this.master, 0.12);
    } else if (kind === "night") {
      this.sweep(230, 92, 0.44, 0.085, "sawtooth");
    } else if (kind === "boss") {
      this.sweep(145, 62, 0.55, 0.1, "sawtooth");
      this.noise(0.22, 0.06, 180);
    } else if (kind === "dawn") {
      this.tone(523, 0.12, "triangle", 0.05, this.master);
      this.tone(659, 0.14, "triangle", 0.045, this.master, 0.08);
      this.tone(784, 0.2, "triangle", 0.04, this.master, 0.16);
    } else if (kind === "skill") {
      this.sweep(300, 940, 0.18, 0.065);
    } else if (kind === "slam") {
      this.tone(68, 0.24, "sine", 0.1, this.master);
      this.noise(0.18, 0.065, 130);
    } else if (kind === "boom") {
      this.noise(0.12, 0.075, 420);
    } else if (kind === "win") {
      [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.18, "triangle", 0.055, this.master!, i * 0.1));
    } else if (kind === "lose") {
      this.sweep(300, 78, 0.52, 0.075, "sawtooth");
    } else if (kind === "ui") {
      this.tone(660, 0.04, "triangle", 0.035, this.master);
    }
  }

  private blip(from: number, to: number, dur: number, type: OscillatorType, gain: number): void {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, to), this.ctx.currentTime + dur);
    g.gain.setValueAtTime(gain, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
    osc.connect(g);
    g.connect(this.master);
    osc.start();
    osc.stop(this.ctx.currentTime + dur + 0.02);
  }

  private tone(freq: number, dur: number, type: OscillatorType, gain: number, dest: AudioNode, delay = 0): void {
    if (!this.ctx) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  private sweep(from: number, to: number, dur: number, gain: number, type: OscillatorType = "triangle"): void {
    this.blip(from, to, dur, type, gain);
  }

  private noise(dur: number, gain: number, freq: number): void {
    if (!this.ctx || !this.master) return;
    const length = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = freq;
    const g = this.ctx.createGain();
    g.gain.value = gain;
    src.connect(filter);
    filter.connect(g);
    g.connect(this.master);
    src.start();
  }
}
