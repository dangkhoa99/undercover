import { cn } from '@/helpers/class-name';

export class WordsClasses {
  static hint(): string {
    return cn('text-center text-muted-foreground');
  }

  static empty(): string {
    return cn('text-center text-sm text-muted-foreground');
  }

  static pair(): string {
    return cn('flex items-center justify-between gap-2');
  }
}
