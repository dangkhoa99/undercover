import React from 'react';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Languages, LanguageSettings } from '@/constants';
import { useLanguage } from '@/hooks/useLanguage';
import { useTranslation } from 'react-i18next';

export const LanguageSwitcher: React.FC = () => {
  const { t, i18n } = useTranslation();
  const language = useLanguage();

  const handleChange = (next: string | null) => {
    if (Languages.isValid(next)) {
      i18n.changeLanguage(next).catch(reportError);
    }
  };

  return (
    <Select items={LanguageSettings.LABELS} value={language} onValueChange={handleChange}>
      <SelectTrigger aria-label={t('language.label')} className="data-[size=default]:h-10">
        <SelectValue translate="no" />
      </SelectTrigger>

      <SelectContent>
        {LanguageSettings.ORDER.map((lng) => (
          <SelectItem key={lng} value={lng} translate="no">
            {LanguageSettings.LABELS[lng]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
