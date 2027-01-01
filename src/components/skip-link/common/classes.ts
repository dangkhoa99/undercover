import { cn } from '@/helpers/class-name';

export class SkipLinkClasses {
  static root(): string {
    return cn(
      'sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-100',
      'focus:rounded-full focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:glass-heavy',
      'focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
    );
  }
}
