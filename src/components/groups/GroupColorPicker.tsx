import React from 'react';

import { GroupColorClasses, GroupColorKeys, GroupColors, type TGroupColor } from '@/constants';
import { cn } from '@/helpers/class-name';
import { useTranslation } from 'react-i18next';

interface GroupColorPickerProps {
  value: TGroupColor;
  onChange: (color: TGroupColor) => void;
  className?: string;
}

export const GroupColorPicker: React.FC<GroupColorPickerProps> = ({
  value,
  onChange,
  className,
}) => {
  const { t } = useTranslation();

  return (
    <fieldset
      aria-label={t('groups.color')}
      className={cn('flex items-center justify-center gap-3', className)}
    >
      <span aria-hidden="true" className="text-sm text-muted-foreground">
        {t('groups.color')}
      </span>

      {GroupColors.values().map((color) => (
        <button
          key={color}
          type="button"
          aria-label={t(GroupColorKeys.NAME[color])}
          aria-pressed={value === color}
          onClick={() => onChange(color)}
          className={cn(
            'size-8 rounded-full outline-none',
            'focus-visible:ring-3 focus-visible:ring-ring/50',
            GroupColorClasses.BACKGROUND[color],
            value === color && 'ring-2 ring-foreground ring-offset-2 ring-offset-background',
          )}
        />
      ))}
    </fieldset>
  );
};
