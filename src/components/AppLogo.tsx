import React from 'react';

import { cn } from '@/helpers/class-name';

class AppLogoAssets {
  static readonly SRC = '/icon.svg';
}

interface AppLogoProps {
  className?: string;
}

/** The app icon (hat over a mask) shown large on the home page. */
export const AppLogo: React.FC<AppLogoProps> = ({ className }) => {
  return (
    <img
      src={AppLogoAssets.SRC}
      alt=""
      aria-hidden
      className={cn('size-28 rounded-3xl object-cover glass', className)}
    />
  );
};
