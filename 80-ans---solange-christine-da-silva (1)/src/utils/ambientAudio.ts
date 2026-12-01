// Warm, elegant background soundtrack engine (Web Audio API felt-piano & harp ambiance)
// You can optionally set CUSTOM_AUDIO_SRC to a local file path (e.g. '/musique.mp3') to use a custom track.
const CUSTOM_AUDIO_SRC = '';

// Gentle celebratory chord progression in F Major (Fmaj9 -> Dm9 -> Bbmaj7 -> C6/9)
// Frequencies in Hz
const CHORD_PROGRESSION: ReadonlyArray<{
  pad: readonly number[];
  arpeggio: readonly number[];
}> = [
  {
    // Fmaj9
    pad: [174.61, 261.63, 329.63, 392.0],
    arpeggio: [349.23, 440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0],
  },
  {
    // Dm9
    pad: [146.83, 220.0, 261.63, 329.63],
    arpeggio: [293.66, 349.23, 440.0, 523.25, 659.25, 523.25, 440.0, 349.23],
  },
  {
    // Bbmaj7
    pad: [116.54, 233.08, 293.66, 349.23],
    arpeggio: [233.08, 349.23, 440.0, 587.33, 523.25, 440.0, 349.23, 293.66],
  },
  {
    // C9sus4 -> C6
    pad: [130.81, 196.0, 261.63, 329.63],
    arpeggio: [261.63, 329.63, 392.0, 523.25, 440.0, 392.0, 329.63, 293.66],
  },
];

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;
  private customAudio: HTMLAudioElement | null = null;
  private stepTimer: number | null = null;
  private isPlaying = false;
  private stepIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

      // Gentle warm lowpass filter on master bus
      const masterFilter = ctx.createBiquadFilter();
      masterFilter.type = 'lowpass';
      masterFilter.frequency.setValueAtTime(2400, ctx.currentTime);
      masterFilter.Q.setValueAtTime(0.5, ctx.currentTime);

      // Subtle atmospheric delay tail for spacious hall feel
      const delayNode = ctx.createDelay(1.2);
      delayNode.delayTime.setValueAtTime(0.42, ctx.currentTime);

      const delayFeedback = ctx.createGain();
      delayFeedback.gain.setValueAtTime(0.28, ctx.currentTime);

      const delayFilter = ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.setValueAtTime(1400, ctx.currentTime);

      masterGain.connect(masterFilter);
      masterFilter.connect(ctx.destination);

      masterFilter.connect(delayNode);
      delayNode.connect(delayFilter);
      delayFilter.connect(delayFeedback);
      delayFeedback.connect(delayNode);
      delayFilter.connect(ctx.destination);

      this.ctx = ctx;
      this.masterGain = masterGain;
      this.delayNode = delayNode;
      this.delayFeedback = delayFeedback;
    }

    return this.ctx;
  }

  private playWarmPadChord(frequencies: readonly number[], durationSec: number): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const now = ctx.currentTime;
    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, now);
    chordGain.gain.linearRampToValueAtTime(0.055, now + 1.4);
    chordGain.gain.setValueAtTime(0.055, now + durationSec - 1.6);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    chordGain.connect(master);

    frequencies.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      // Very slight detune for orchestral warmth
      osc.detune.setValueAtTime((idx - 1.5) * 3.5, now);

      const voiceGain = ctx.createGain();
      voiceGain.gain.setValueAtTime(idx === 0 ? 0.34 : 0.2, now);

      osc.connect(voiceGain);
      voiceGain.connect(chordGain);

      osc.start(now);
      osc.stop(now + durationSec + 0.08);
    });
  }

  private playFeltPianoNote(frequency: number, velocity = 0.11): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const now = ctx.currentTime;

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(velocity, now + 0.035);
    noteGain.gain.exponentialRampToValueAtTime(velocity * 0.35, now + 0.65);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1900, now);
    filter.frequency.exponentialRampToValueAtTime(620, now + 1.8);

    // Fundamental + soft warm overtone
    const fundamental = ctx.createOscillator();
    fundamental.type = 'sine';
    fundamental.frequency.setValueAtTime(frequency, now);

    const overtone = ctx.createOscillator();
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(frequency * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.12, now);

    fundamental.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(master);

    fundamental.start(now);
    overtone.start(now);
    fundamental.stop(now + 2.9);
    overtone.stop(now + 2.9);
  }

  private tick = (): void => {
    if (!this.isPlaying || !this.ctx || this.ctx.state !== 'running') return;

    const chordIndex = Math.floor(this.stepIndex / 8) % CHORD_PROGRESSION.length;
    const noteInChord = this.stepIndex % 8;
    const chord = CHORD_PROGRESSION[chordIndex];

    // Trigger warm string pad on downbeat of each measure (every 8 eighth-notes)
    if (noteInChord === 0) {
      this.playWarmPadChord(chord.pad, 6.2);
    }

    // Play delicate felt-piano / harp note
    const freq = chord.arpeggio[noteInChord];
    const accent = noteInChord === 0 || noteInChord === 4 ? 0.115 : 0.08;
    this.playFeltPianoNote(freq, accent);

    this.stepIndex += 1;
  };

  async play(): Promise<boolean> {
    if (CUSTOM_AUDIO_SRC) {
      try {
        if (!this.customAudio) {
          this.customAudio = new Audio(CUSTOM_AUDIO_SRC);
          this.customAudio.loop = true;
          this.customAudio.volume = 0.45;
        }
        await this.customAudio.play();
        this.isPlaying = true;
        return true;
      } catch {
        return false;
      }
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (ctx.state !== 'running') {
        return false;
      }
    } catch {
      return false;
    }

    if (this.isPlaying) return true;

    this.isPlaying = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.85, now + 1.1);

    this.tick();
    this.stepTimer = window.setInterval(this.tick, 740);
    return true;
  }

  pause(): void {
    this.isPlaying = false;

    if (this.customAudio) {
      this.customAudio.pause();
      return;
    }

    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    }
  }

  getPlayingState(): boolean {
    return this.isPlaying;
  }

  dispose(): void {
    this.pause();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
      this.delayNode = null;
      this.delayFeedback = null;
    }
  }
}

export const ambientAudio = new AmbientAudioEngine();
