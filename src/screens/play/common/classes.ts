import { cn } from '@/helpers/class-name';

export class PlayClasses {
  static seats(): string {
    return cn('grid grid-cols-3 gap-3');
  }

  static seat(): string {
    return cn('flex flex-col items-center gap-1');
  }

  static cell(): string {
    return cn('relative flex w-full flex-col items-center gap-1');
  }

  static cellButton(): string {
    return cn(
      'relative flex w-full flex-col items-center gap-1',
      'rounded-xl outline-none',
      'focus-visible:ring-3 focus-visible:ring-ring/50',
    );
  }

  static seatName(opts: { className?: string }): string {
    return cn(
      'w-full truncate rounded-md bg-subtle',
      'px-2 py-1 text-center text-sm',
      opts.className,
    );
  }

  static cellAvatar(opts: { isOut: boolean }): string {
    return cn('w-full', opts.isOut && 'opacity-80');
  }

  static card(): string {
    return cn('relative aspect-[4/5] h-auto w-full rounded-2xl', 'card-face hover:text-on-card');
  }

  static cardNumber(): string {
    return cn('absolute top-2 left-3 text-sm font-bold opacity-70');
  }

  static cardMark(): string {
    return cn('text-5xl leading-none font-black');
  }

  static word(): string {
    return cn('rounded-2xl bg-subtle px-4 py-5', 'text-3xl font-extrabold wrap-anywhere');
  }

  static guess(): string {
    return cn('h-11 text-center text-base');
  }

  static footerButton(): string {
    return cn('h-12 w-full text-base');
  }

  static repeatWarning(): string {
    return cn(
      'flex items-start gap-2 rounded-lg px-3 py-2',
      'text-sm',
      'bg-warning/15 text-warning',
    );
  }

  static subtitle(): string {
    return cn('min-h-12 text-center text-muted-foreground');
  }

  static remaining(): string {
    return cn('flex flex-col items-center gap-1 text-center');
  }

  static remainingCounts(): string {
    return cn('flex gap-4 font-semibold');
  }

  static timeLeft(opts: { isWarning: boolean }): string {
    return cn(
      'w-14 text-center text-2xl font-extrabold tabular-nums',
      opts.isWarning && 'text-undercover',
    );
  }

  static turnBadge(opts: { isActive: boolean }): string {
    return cn(
      // Centred on the avatar's rim at 45° so it sits half inside the circle.
      'absolute top-[14.6%] left-[85.4%] -translate-1/2',
      'flex size-9 items-center justify-center rounded-full',
      'text-base font-extrabold tabular-nums ring-2 ring-background',
      opts.isActive ? 'bg-primary text-primary-foreground' : 'bg-turn-waiting text-white',
    );
  }

  static eliminateBadge(): string {
    return cn('absolute top-0 left-1/2 z-10 -translate-x-1/2', 'bg-eliminate text-on-eliminate');
  }
}
