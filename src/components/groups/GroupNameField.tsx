import React from 'react';

import { Input } from '@/components/ui/input';
import { NameLimits } from '@/constants';
import { cn } from '@/helpers/class-name';
import { useTranslation } from 'react-i18next';

interface GroupNameFieldProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export const GroupNameField: React.FC<GroupNameFieldProps> = ({ value, onChange, className }) => {
  const { t } = useTranslation();

  return (
    <Input
      name="groupName"
      autoComplete="off"
      spellCheck={false}
      aria-label={t('groups.nameLabel')}
      value={value}
      maxLength={NameLimits.GROUP}
      onChange={(e) => onChange(e.target.value)}
      className={cn('h-12 text-center text-2xl font-bold', className)}
    />
  );
};
