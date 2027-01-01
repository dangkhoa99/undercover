import { cn } from '@/helpers/class-name';

export class ScreenTransitionClasses {
  static screen(): string {
    return cn('fixed inset-0 overflow-hidden app-bg');
  }

  static scroller(): string {
    return cn('h-full overflow-y-auto');
  }

  static scrim(): string {
    return cn('pointer-events-none absolute inset-0 z-50 bg-scrim');
  }
}
