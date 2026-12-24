export class AudioBus {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private music: GainNode | null = null;
  private wanted = false;
  private started = false;
  private timer = 0;
  private night = false;
  private step = 0;
  private last = 0;

  unlock(): void {
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.8;
      this.master.connect(this.ctx.destination);
      this.music = this.ctx.createGain();
      this.music.gain.value = 0.0;
      this.music.connect(this.master);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    this.wanted = true;
    if (this.music) this.music.gain.value = 0.22;
    this.started = true;
  }

  setNight(night: boolean): void {
    this.night = night;
  }

  suspendIfHidden(): void {
    if (!this.ctx) return;
    if (document.hidden) void this.ctx.suspend();
    else if (this.wanted) void this.ctx.resume();
  }

  update(dt: number): void {
    if (!this.started || !this.ctx || !this.music) return;
    this.timer -= dt;
    if (this.timer > 0) return;
    this.timer = this.night ? 0.55 : 0.72;
    const scale = this.night ? [98, 116, 130, 146, 174] : [262, 294, 330, 392, 440];
    const freq = scale[this.step % scale.length];
    this.step++;
    this.tone(freq, this.night ? 0.5 : 0.42, this.night ? "sine" : "triangle", this.night ? 0.03 : 0.018, this.music);
  }

  play(kind: string): void {
    if (!this.ctx || !this.master || !this.wanted) return;
    const now = this.ctx.currentTime;
    if (now - this.last < 0.03 && (kind === "shoot" || kind === "hit")) return;
    this.last = now;
    if (kind === "shoot") this.blip(520, 180, 0.06, "triangle", 0.05);
    else if (kind === "hit") this.noise(0.05, 0.04, 900);
    else if (kind === "coin") {
      this.tone(880, 0.07, "sine", 0.05, this.master);
      this.tone(1320, 0.09, "sine", 0.04, this.master, 0.05);
    } else if (kind === "build") this.sweep(180, 640, 0.22, 0.07);
    else if (kind === "night") this.sweep(220, 90, 0.45, 0.08, "sawtooth");
    else if (kind === "dawn") {
      this.tone(523, 0.12, "triangle", 0.05, this.master);
      this.tone(659, 0.14, "triangle", 0.045, this.master, 0.08);
      this.tone(784, 0.2, "triangle", 0.04, this.master, 0.16);
    } else if (kind === "skill") this.sweep(300, 900, 0.18, 0.06);
    else if (kind === "slam") {
      this.tone(70, 0.22, "sine", 0.09, this.master);
      this.noise(0.18, 0.06, 120);
    } else if (kind === "boom") this.noise(0.12, 0.07, 400);
    else if (kind === "win") {
      [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.18, "triangle", 0.05, this.master!, i * 0.1));
    } else if (kind === "lose") this.sweep(300, 80, 0.5, 0.07, "sawtooth");
    else if (kind === "ui") this.tone(640, 0.04, "square", 0.03, this.master);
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
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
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
    const length = Math.floor(this.ctx.sampleRate * dur);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = freq;
    filter.Q.value = 0.7;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.master);
    src.start();
  }
}
