import { LanguageSettings, LocalStorageKeys } from '@/constants';
import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import vi from './locales/vi.json';

i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language;
});

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { en: { translation: en }, vi: { translation: vi } },
    supportedLngs: LanguageSettings.ORDER,
    nonExplicitSupportedLngs: true,
    fallbackLng: LanguageSettings.DEFAULT,
    interpolation: { escapeValue: false },
    // Locale files are flat ("a.b.c": "text"), so dots are part of the key, not nesting.
    keySeparator: false,
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: LocalStorageKeys.LANGUAGE,
      caches: ['localStorage'],
    },
  })
  .catch(reportError);

export default i18n;
