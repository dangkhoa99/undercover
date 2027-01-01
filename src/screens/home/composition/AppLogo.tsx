import React from 'react';

import { HomeClasses } from '../common/classes';

/** The app icon (hat over a mask), shown large. */
export const AppLogo: React.FC = () => {
  return <img src="/icon.svg" alt="" aria-hidden className={HomeClasses.logo()} />;
};
