import { Languages, LanguageSettings, type TLanguage } from '@/constants';
import { useTranslation } from 'react-i18next';

/** The language in use, as one the app ships words and texts for. */
export const useLanguage = (): TLanguage => {
  const { i18n } = useTranslation();
  const language = i18n.resolvedLanguage;

  return Languages.isValid(language) ? language : LanguageSettings.DEFAULT;
};
