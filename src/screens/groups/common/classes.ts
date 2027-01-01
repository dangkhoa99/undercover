import { cn } from '@/helpers/class-name';

export class GroupsClasses {
  static hint(): string {
    return cn('text-center text-muted-foreground');
  }

  static itemActions(): string {
    return cn('flex items-center justify-between gap-3 px-3 pb-3');
  }

  static choose(): string {
    return cn('h-10 rounded-full px-6');
  }
}
