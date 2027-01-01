import 'react';

declare module 'react' {
  /** CSS variables may be set through `style`. */
  interface CSSProperties {
    [variable: `--${string}`]: string | number | undefined;
  }
}
