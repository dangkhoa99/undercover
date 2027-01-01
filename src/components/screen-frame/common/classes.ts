import { cn } from '@/helpers/class-name';

export class ScreenFrameClasses {
  static root(): string {
    return cn('mx-auto flex h-dvh w-full max-w-md flex-col');
  }

  static top(): string {
    return cn('flex shrink-0 flex-col gap-3 px-5 pt-3 pb-3');
  }

  static body(): string {
    return cn('flex flex-col gap-4 px-5 py-2');
  }

  static footer(): string {
    return cn('shrink-0 px-5 pt-3 pb-5');
  }
}
