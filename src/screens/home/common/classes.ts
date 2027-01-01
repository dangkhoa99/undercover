import { cn } from '@/helpers/class-name';

export class HomeClasses {
  static root(): string {
    return cn('mx-auto flex min-h-dvh max-w-md flex-col px-5 pt-3 pb-6');
  }

  static center(): string {
    return cn('flex flex-1 flex-col items-center justify-center gap-10 text-center');
  }

  static brand(): string {
    return cn('flex flex-col items-center gap-5');
  }

  static title(): string {
    return cn('text-5xl font-extrabold tracking-tight');
  }

  static menu(): string {
    return cn('flex w-full flex-col gap-3');
  }

  static logo(): string {
    return cn('size-28 rounded-3xl object-cover glass');
  }
}
