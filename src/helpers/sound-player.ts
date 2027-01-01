import { Sounds, type TSound } from '@/constants';

interface INote {
  /** Frequency in Hz. */
  hz: number;
  /** Start offset in seconds from the call. */
  at: number;
  /** Length in seconds. */
  length: number;
  type: OscillatorType;
}

/** Each sound is a few short synthesised notes: no audio files to download or cache. */
export class SoundPlayer {
  private static readonly VOLUME = 0.12;
  /** Gain floor the exponential ramp decays to (it cannot reach 0). */
  private static readonly SILENCE = 0.0001;

  private static readonly NOTES: Record<TSound, readonly INote[]> = {
    [Sounds.FLIP]: [{ hz: 660, at: 0, length: 0.08, type: 'triangle' }],
    [Sounds.TICK]: [{ hz: 880, at: 0, length: 0.05, type: 'square' }],
    [Sounds.ELIMINATE]: [
      { hz: 220, at: 0, length: 0.14, type: 'sawtooth' },
      { hz: 147, at: 0.12, length: 0.22, type: 'sawtooth' },
    ],
    [Sounds.TIME_UP]: [
      { hz: 740, at: 0, length: 0.15, type: 'square' },
      { hz: 740, at: 0.22, length: 0.15, type: 'square' },
      { hz: 740, at: 0.44, length: 0.3, type: 'square' },
    ],
    [Sounds.WIN]: [
      { hz: 523, at: 0, length: 0.14, type: 'triangle' },
      { hz: 659, at: 0.14, length: 0.14, type: 'triangle' },
      { hz: 784, at: 0.28, length: 0.14, type: 'triangle' },
      { hz: 1047, at: 0.42, length: 0.4, type: 'triangle' },
    ],
  };

  private static context: AudioContext | null = null;

  /** Silently does nothing without Web Audio. */
  static play(opts: { sound: TSound }): void {
    const Context = window.AudioContext;

    if (!Context) {
      return;
    }

    this.context ??= new Context();
    const context = this.context;

    if (context.state === 'suspended') {
      context.resume().catch(reportError);
    }

    const start = context.currentTime;
    const notes = this.NOTES[opts.sound];

    for (const note of notes) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const from = start + note.at;

      oscillator.type = note.type;
      oscillator.frequency.value = note.hz;
      gain.gain.setValueAtTime(this.VOLUME, from);
      gain.gain.exponentialRampToValueAtTime(this.SILENCE, from + note.length);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(from);
      oscillator.stop(from + note.length);
    }
  }
}
