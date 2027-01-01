import { RoleClasses, type TRole } from '@/constants';
import { cn } from '@/helpers/class-name';

export class AvatarClasses {
  private static readonly BY_SEAT = ['bg-avatar-1', 'bg-avatar-2', 'bg-avatar-3'] as const;

  static root(opts: { seat: number; isOut: boolean; className?: string }): string {
    return cn(
      'flex aspect-square items-center justify-center rounded-full',
      'text-4xl font-extrabold',
      opts.isOut
        ? 'bg-muted text-foreground'
        : cn('text-on-avatar', this.BY_SEAT[opts.seat % this.BY_SEAT.length]),
      opts.className,
    );
  }

  static outMark(): string {
    return cn('flex flex-col items-center gap-1 px-2');
  }

  static crosshair(opts: { role: TRole }): string {
    return cn('size-1/3 min-w-6', RoleClasses.TEXT[opts.role]);
  }

  static role(opts: { role: TRole }): string {
    return cn('max-w-full truncate text-xs font-bold', RoleClasses.TEXT[opts.role]);
  }
}
