/**
 * MindEase — Audio Engine & Ambient Sound Synthesis
 * High-fidelity, 100% lively sound system with Web Audio API amplification,
 * warm harmonic resonance, breathing guide chimes, and master gain boost.
 */

class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private isAmbientPlaying = false;
  private ambientOscillators: OscillatorNode[] = [];
  private ambientInterval: number | null = null;
  private isMuted = false;
  private volume = 1.0; // 100% volume
  private mediaSources = new WeakMap<HTMLMediaElement, MediaElementAudioSourceNode>();

  private init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master Compressor for punchy, distortion-free sound
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-18, this.ctx.currentTime);
      this.compressor.knee.setValueAtTime(30, this.ctx.currentTime);
      this.compressor.ratio.setValueAtTime(8, this.ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
      this.compressor.release.setValueAtTime(0.25, this.ctx.currentTime);

      // Master Gain Node (boosted for rich, loud 100% volume output)
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume * 1.5, this.ctx.currentTime);

      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.setValueAtTime(0.65, this.ctx.currentTime);

      this.ambientGain.connect(this.compressor);
      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(
        this.isMuted ? 0 : this.volume * 1.5,
        this.ctx.currentTime,
        0.05
      );
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : this.volume * 1.5,
        this.ctx.currentTime,
        0.05
      );
    }
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  /**
   * Boost and amplify any <video> or <audio> element to be 100% loud, lively, and rich
   */
  public amplifyMediaElement(mediaEl: HTMLMediaElement, gainBoost: number = 3.5): void {
    this.init();
    if (!this.ctx || !this.compressor) return;

    try {
      let source = this.mediaSources.get(mediaEl);
      if (!source) {
        source = this.ctx.createMediaElementSource(mediaEl);
        this.mediaSources.set(mediaEl, source);

        const elementGain = this.ctx.createGain();
        // Generous 3.5x gain boost for faint video/audio tracks
        elementGain.gain.setValueAtTime(gainBoost, this.ctx.currentTime);

        source.connect(elementGain);
        elementGain.connect(this.compressor);
      }
    } catch {
      // Element might already be connected
    }
  }

  /**
   * Start a rich, melodic 432Hz ambient soundscape for the Landing Page / Calm Studio
   */
  public startAmbientSoundscape(): void {
    this.init();
    if (!this.ctx || !this.ambientGain || this.isAmbientPlaying) return;

    this.isAmbientPlaying = true;
    const now = this.ctx.currentTime;

    // 1. Warm grounding 432Hz Root drone with 528Hz Love Frequency overtone
    const rootFreqs = [108, 216, 432, 528, 648];
    this.ambientOscillators = [];

    rootFreqs.forEach((freq, i) => {
      if (!this.ctx || !this.ambientGain) return;
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);

      // Gentle LFO subtle detune for deep analog warmth
      const lfo = this.ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.1 + i * 0.05, now);
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.setValueAtTime(2.0, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start();

      oscGain.gain.setValueAtTime(0.001, now);
      oscGain.gain.exponentialRampToValueAtTime(0.15 / (i + 1), now + 2.5);

      osc.connect(oscGain);
      oscGain.connect(this.ambientGain);
      osc.start();
      this.ambientOscillators.push(osc);
    });

    // 2. Play periodic harmonic singing bowl chimes (Pentatonic: D4, E4, G4, A4, B4, D5)
    const pentatonicNotes = [293.66, 329.63, 392.0, 440.0, 493.88, 587.33, 659.25];
    this.ambientInterval = window.setInterval(() => {
      if (!this.isAmbientPlaying || this.isMuted) return;
      const note = pentatonicNotes[Math.floor(Math.random() * pentatonicNotes.length)];
      this.playSingingBowlChime(note, 4.0, 0.25);
    }, 3800);
  }

  /**
   * Stop the ambient soundscape
   */
  public stopAmbientSoundscape(): void {
    if (this.ambientInterval) {
      clearInterval(this.ambientInterval);
      this.ambientInterval = null;
    }
    this.ambientOscillators.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {}
    });
    this.ambientOscillators = [];
    this.isAmbientPlaying = false;
  }

  /**
   * Resonant singing bowl / chime sound
   */
  public playSingingBowlChime(freq: number = 432, duration: number = 3.5, volume: number = 0.4): void {
    this.init();
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Overtone harmonic
    const harmonicOsc = this.ctx.createOscillator();
    const harmonicGain = this.ctx.createGain();
    harmonicOsc.type = 'sine';
    harmonicOsc.frequency.setValueAtTime(freq * 2.76, now); // Natural bell overtone ratio

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume * this.volume, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    harmonicGain.gain.setValueAtTime(0.001, now);
    harmonicGain.gain.exponentialRampToValueAtTime(volume * 0.35 * this.volume, now + 0.04);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.7);

    osc.connect(gain);
    harmonicOsc.connect(harmonicGain);

    if (this.compressor) {
      gain.connect(this.compressor);
      harmonicGain.connect(this.compressor);
    }

    osc.start(now);
    harmonicOsc.start(now);
    osc.stop(now + duration + 0.1);
    harmonicOsc.stop(now + duration + 0.1);
  }

  /**
   * Breathing Exercise Inhale Guide Tone (Rising 432Hz -> 528Hz)
   */
  public playInhaleTone(duration: number = 4): void {
    this.init();
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(432, now);
    osc.frequency.exponentialRampToValueAtTime(528, now + duration);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.4 * this.volume, now + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    if (this.compressor) gain.connect(this.compressor);

    osc.start(now);
    osc.stop(now + duration + 0.1);
  }

  /**
   * Breathing Exercise Exhale Guide Tone (Descending 528Hz -> 396Hz)
   */
  public playExhaleTone(duration: number = 4): void {
    this.init();
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(528, now);
    osc.frequency.exponentialRampToValueAtTime(396, now + duration);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.35 * this.volume, now + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    if (this.compressor) gain.connect(this.compressor);

    osc.start(now);
    osc.stop(now + duration + 0.1);
  }

  /**
   * Check-in / Exercise Completion Celebration Triad Chime
   */
  public playCelebrationChime(): void {
    this.init();
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playSingingBowlChime(freq, 2.5, 0.45);
      }, idx * 140);
    });
  }
}

export const audioEngine = new AudioEngine();
