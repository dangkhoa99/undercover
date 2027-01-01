import { cn } from '@/helpers/class-name';

export class AppHeaderClasses {
  static root(): string {
    return cn('grid h-12 grid-cols-[1fr_auto_1fr] items-center gap-2');
  }

  static title(): string {
    return cn('max-w-56 truncate text-xl font-extrabold tracking-tight');
  }

  static actions(): string {
    return cn('flex items-center justify-end gap-2');
  }
}
