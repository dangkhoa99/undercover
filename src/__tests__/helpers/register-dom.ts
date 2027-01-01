// Preloaded before setup-dom.ts: react-dom and Testing Library look for a DOM when they are imported.
import { GlobalRegistrator } from '@happy-dom/global-registrator';

if (!GlobalRegistrator.isRegistered) {
  GlobalRegistrator.register({ url: 'http://localhost/' });
}
