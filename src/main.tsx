import { StrictMode } from 'react';

import { ApplicationError } from '@/common';
import { ElementIds } from '@/constants';
import { createRoot } from 'react-dom/client';
import './index.css';
import './i18n';
import { App } from './App';

const container = document.getElementById(ElementIds.ROOT);

if (!container) {
  throw ApplicationError.getError({
    message: `[main] missing #${ElementIds.ROOT} | add it to index.html`,
  });
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
