import React from 'react';

import { Input } from '@/components/ui/input';
import { NameLimits } from '@/constants';
import { useTranslation } from 'react-i18next';
import { GroupEditClasses } from '../common/classes';

interface IProps {
  value: string;
  onChange: (value: string) => void;
}

export const NameField: React.FC<IProps> = ({ value, onChange }) => {
  const { t } = useTranslation();

  return (
    <Input
      name="groupName"
      autoComplete="off"
      spellCheck={false}
      aria-label={t('groups.nameLabel')}
      value={value}
      maxLength={NameLimits.GROUP}
      onChange={(event) => {
        onChange(event.target.value);
      }}
      className={GroupEditClasses.name()}
    />
  );
};
