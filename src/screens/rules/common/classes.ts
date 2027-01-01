import { cn } from '@/helpers/class-name';

export class RulesClasses {
  static list(): string {
    return cn('flex flex-col gap-2 text-sm text-muted-foreground');
  }

  static mark(): string {
    return cn('w-5 shrink-0 text-right font-semibold text-foreground');
  }

  static label(opts: { color?: string }): string {
    return cn('mr-1 font-semibold', opts.color);
  }
}
