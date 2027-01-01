import { cn } from '@/helpers/class-name';

export class IconButtonClasses {
  static root(opts: { className?: string }): string {
    return cn(
      'inline-flex size-10 shrink-0 items-center justify-center rounded-full',
      'text-foreground glass',
      'outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
      'disabled:pointer-events-none disabled:opacity-50',
      '[&_svg:not([class*="size-"])]:size-5',
      opts.className,
    );
  }
}
