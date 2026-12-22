/**
 * Backsound player.
 * Upload your own track to `public/backsound.mp3` and it is played on a loop.
 * Without that file, an original ambient score is synthesized with the Web Audio API.
 */

const FILE = "/backsound.mp3";
const FILE_VOLUME = 0.5;

// Chord loop (Hz): Em(add9) - Cmaj7 - Am7 - Bsus4
const CHORDS = [
  [82.41, 164.81, 246.94, 369.99, 392.0],
  [65.41, 130.81, 246.94, 329.63, 392.0],
  [55.0, 110.0, 220.0, 261.63, 392.0],
  [61.74, 123.47, 246.94, 329.63, 369.99],
];
const BELLS = [659.25, 739.99, 987.77, 783.99, 880.0];
const BAR = 8; // seconds per chord
const VOLUME = 0.5;

class Synth {
  private ctx: AudioContext;
  private master: GainNode;
  private echo: DelayNode;
  private timer: number | undefined;
  private suspendTimer: number | undefined;
  private next = 0;
  private bar = 0;
  private playing = false;

  /** False while the browser is still blocking autoplay. */
  get running() {
    return this.ctx.state === "running";
  }

  constructor() {
    this.ctx = new AudioContext();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ctx.destination);

    // feedback delay gives the "large hall" feel
    this.echo = this.ctx.createDelay(2);
    this.echo.delayTime.value = 0.62;
    const feedback = this.ctx.createGain();
    feedback.gain.value = 0.42;
    this.echo.connect(feedback).connect(this.echo);
    this.echo.connect(this.master);
  }

  private voice(freq: number, type: OscillatorType, at: number, attack: number, length: number, peak: number, cutoff: number, wet = 0.3, detune = 0) {
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.detune.value = detune;
    filter.type = "lowpass";
    filter.frequency.value = cutoff;
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(peak, at + attack);
    gain.gain.linearRampToValueAtTime(0, at + length);
    osc.connect(filter).connect(gain);
    gain.connect(this.master);
    const send = this.ctx.createGain();
    send.gain.value = wet;
    gain.connect(send).connect(this.echo);
    osc.start(at);
    osc.stop(at + length + 0.1);
  }

  private schedule = () => {
    while (this.next < this.ctx.currentTime + 2) {
      const [bass, ...pad] = CHORDS[this.bar % CHORDS.length];
      const t = this.next;
      this.voice(bass, "sine", t, 2.5, BAR + 2, 0.22, 400, 0);
      pad.forEach((f) => [-7, 7].forEach((d) => this.voice(f, "sawtooth", t, 3, BAR + 2.5, 0.018, 900, 0.35, d)));
      [1.5, 4.5].forEach((offset, i) => this.voice(BELLS[(this.bar * 2 + i) % BELLS.length], "triangle", t + offset, 0.02, 3, 0.05, 3000, 0.9));
      this.next += BAR;
      this.bar++;
    }
  };

  async play() {
    this.playing = true;
    window.clearTimeout(this.suspendTimer);
    await this.ctx.resume(); // stays pending until the browser allows audio
    if (!this.playing) return;
    if (this.timer === undefined) {
      this.next = Math.max(this.next, this.ctx.currentTime + 0.05);
      this.schedule();
      this.timer = window.setInterval(this.schedule, 500);
    }
    this.fade(VOLUME, 2.5);
  }

  pause() {
    this.playing = false;
    this.fade(0, 0.6);
    this.suspendTimer = window.setTimeout(() => void this.ctx.suspend(), 700);
  }

  destroy() {
    window.clearInterval(this.timer);
    window.clearTimeout(this.suspendTimer);
    void this.ctx.close();
  }

  private fade(to: number, seconds: number) {
    const g = this.master.gain;
    const now = this.ctx.currentTime;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(to, now + seconds);
  }
}

export class Ambient {
  private audio: HTMLAudioElement | null;
  private synth: Synth | null = null;
  private playing = false;

  constructor() {
    this.audio = new Audio(FILE);
    this.audio.loop = true;
    this.audio.volume = FILE_VOLUME;
    this.audio.addEventListener("error", this.useSynth, { once: true });
  }

  /** False while the browser is still blocking autoplay. */
  get running() {
    if (this.audio) return !this.audio.paused;
    return this.synth?.running ?? false;
  }

  async play() {
    this.playing = true;
    if (!this.audio) return this.synth?.play();
    try {
      await this.audio.play();
    } catch {
      // Autoplay blocked: the next tap calls play() again. A missing file is handled by "error".
    }
  }

  pause() {
    this.playing = false;
    this.audio?.pause();
    this.synth?.pause();
  }

  destroy() {
    this.playing = false;
    this.audio?.removeEventListener("error", this.useSynth);
    this.audio?.pause();
    this.audio = null;
    this.synth?.destroy();
  }

  private useSynth = () => {
    this.audio = null;
    this.synth = new Synth();
    if (this.playing) void this.synth.play();
  };
}
