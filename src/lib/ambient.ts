/** Backsound player: loops `public/backsound.mp3`. Nothing else is ever played. */

const FILE = "/backsound.mp3";
const VOLUME = 0.5;
const MAX_RETRIES = 2;

export class Ambient {
  private audio = new Audio(FILE);
  private playing = false;
  private retries = 0;

  constructor() {
    this.audio.loop = true;
    this.audio.volume = VOLUME;
    this.audio.addEventListener("error", this.recover);
    this.audio.addEventListener("ended", this.restart); // in case the browser ignores `loop`
  }

  async play() {
    this.playing = true;
    if (this.audio.error) this.audio.load();
    try {
      await this.audio.play();
    } catch {
      // Blocked or failed to load: the visitor can tap the button again.
    }
  }

  pause() {
    this.playing = false;
    this.audio.pause();
  }

  destroy() {
    this.pause();
    this.audio.removeEventListener("error", this.recover);
    this.audio.removeEventListener("ended", this.restart);
  }

  private restart = () => {
    this.audio.currentTime = 0;
    this.retries = 0;
    if (this.playing) void this.play();
  };

  // If the file breaks mid-play (for example when looping), reload it and carry on.
  private recover = () => {
    if (!this.playing || this.retries++ >= MAX_RETRIES) return;
    void this.play();
  };
}
