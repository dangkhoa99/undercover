import React from 'react';

import { GroupColorKeys, GroupColors, type TGroupColor } from '@/constants';
import { useTranslation } from 'react-i18next';
import { GroupEditClasses } from '../common/classes';

interface IProps {
  value: TGroupColor;
  onChange: (color: TGroupColor) => void;
}

export const ColorPicker: React.FC<IProps> = ({ value, onChange }) => {
  const { t } = useTranslation();

  return (
    <fieldset aria-label={t('groups.color')} className={GroupEditClasses.colors()}>
      <span aria-hidden="true" className={GroupEditClasses.colorsLabel()}>
        {t('groups.color')}
      </span>

      {GroupColors.values().map((color) => {
        return (
          <button
            key={color}
            type="button"
            aria-label={t(GroupColorKeys.NAME[color])}
            aria-pressed={value === color}
            onClick={() => {
              onChange(color);
            }}
            className={GroupEditClasses.color({ color, isSelected: value === color })}
          />
        );
      })}
    </fieldset>
  );
};
