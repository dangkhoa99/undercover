import { GroupColorClasses, type TGroupColor } from '@/constants';
import { cn } from '@/helpers/class-name';

export class GroupEditClasses {
  static colors(): string {
    return cn('flex items-center justify-center gap-3');
  }

  static colorsLabel(): string {
    return cn('text-sm text-muted-foreground');
  }

  static color(opts: { color: TGroupColor; isSelected: boolean }): string {
    return cn(
      'size-8 rounded-full outline-none',
      'focus-visible:ring-3 focus-visible:ring-ring/50',
      GroupColorClasses.BACKGROUND[opts.color],
      opts.isSelected && 'ring-2 ring-foreground ring-offset-2 ring-offset-background',
    );
  }

  static name(): string {
    return cn('h-12 text-center text-2xl font-bold');
  }

  static members(): string {
    return cn('overflow-hidden rounded-2xl glass');
  }

  static membersHint(opts: { color: TGroupColor }): string {
    return cn(
      'px-4 py-3 text-center',
      'font-semibold text-on-group',
      GroupColorClasses.BACKGROUND[opts.color],
    );
  }

  static addMember(): string {
    return cn('h-12 w-full rounded-none border-t');
  }

  static row(opts: { isDragging: boolean }): string {
    return cn(opts.isDragging && 'relative z-10');
  }

  static rowBody(opts: { isDragging: boolean }): string {
    return cn(
      'flex items-center gap-2',
      'rounded-xl px-2 py-2',
      opts.isDragging && 'bg-subtle-strong',
    );
  }

  static handle(opts: { isDragging: boolean }): string {
    return cn(
      'flex size-8 shrink-0 touch-none items-center justify-center',
      'rounded-md text-muted-foreground outline-none',
      'hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50',
      opts.isDragging ? 'cursor-grabbing' : 'cursor-grab',
    );
  }
}
