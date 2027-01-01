import { GroupColorClasses, type TGroupColor } from '@/constants';
import { cn } from '@/helpers/class-name';

export class GroupCardClasses {
  static root(): string {
    return cn('overflow-hidden rounded-2xl glass');
  }

  static header(opts: { color: TGroupColor }): string {
    return cn(
      'relative px-10 py-2 text-center text-on-group',
      GroupColorClasses.BACKGROUND[opts.color],
    );
  }

  static headerAction(): string {
    return cn('absolute top-2 right-2');
  }

  static members(opts: { isScrolling: boolean }): string {
    return cn(
      'p-3',
      opts.isScrolling ? 'flex gap-3 overflow-x-auto' : 'grid grid-cols-4 gap-x-3 gap-y-2',
    );
  }

  static member(): string {
    return cn('flex w-14 shrink-0 flex-col items-center gap-1', 'justify-self-center');
  }

  static memberName(): string {
    return cn('w-full truncate text-center text-xs');
  }

  static words(): string {
    return cn('px-3 pb-3 text-center text-xs text-muted-foreground');
  }
}
