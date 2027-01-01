import { ConstClass, type TConstValue } from '@/common';

/** `index.html` reads the stored value before the app loads; change both together. */
export class Themes extends ConstClass {
  static readonly DARK = 'dark';
  static readonly LIGHT = 'light';
}

export type TTheme = TConstValue<typeof Themes>;

export class ThemeSettings {
  static readonly DEFAULT: TTheme = Themes.DARK;

  /** Class on <html> that switches the CSS variables to the dark palette. */
  static readonly DARK_CLASS = 'dark';

  static readonly COLOR_META = 'meta[name="theme-color"]';
  static readonly BACKGROUND_VARIABLE = '--app-bg';
}
