import { cn } from '@/helpers/class-name';

export class ResultClasses {
  static words(): string {
    return cn('grid grid-cols-2 gap-4 text-center');
  }

  static word(opts: { color: string }): string {
    return cn('text-xl font-bold break-words', opts.color);
  }

  static board(): string {
    return cn('flex flex-col gap-2');
  }

  static row(opts: { isAlive: boolean }): string {
    return cn(
      'flex items-center gap-3 rounded-lg px-3 py-2',
      opts.isAlive ? 'bg-alive/25' : 'bg-sunken',
    );
  }

  static rowHead(): string {
    // The role moves under the name when both do not fit, so the name never shrinks to nothing.
    return cn('flex flex-wrap items-baseline justify-between gap-x-2');
  }

  static bar(): string {
    return cn('mt-1 h-2 overflow-hidden rounded-full bg-muted');
  }

  static total(): string {
    return cn('flex w-16 shrink-0 flex-col items-end');
  }

  static gain(): string {
    return cn('h-4 bg-gain px-1.5 text-on-card tabular-nums');
  }

  static splash(opts: { background: string }): string {
    return cn(
      'flex flex-col items-center gap-6 bg-gradient-to-b',
      'px-6 pt-10 pb-8',
      'text-on-splash/85 outline-none',
      'focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset',
      opts.background,
    );
  }

  static splashTitle(): string {
    return cn(
      'w-full rounded-lg px-4 py-3 text-balance shadow-lg',
      'text-2xl leading-tight font-extrabold',
      'bg-card-front text-on-card',
    );
  }
}
