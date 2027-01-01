import React from 'react';

import { RoleKeys, type TRole } from '@/constants';
import { Crosshair } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AvatarClasses } from '../common/classes';

interface IProps {
  name: string;
  /** Seat index; picks a stable colour. */
  index: number;
  /** Set for ousted players: greyed out, crosshair, and their role in the role's colour. */
  outRole?: TRole;
  /** Ousted avatars show only the crosshair, for small sizes. */
  compact?: boolean;
  className?: string;
}

/** Decorative: the player's name and role are always rendered as text next to it. */
export const Root: React.FC<IProps> = ({ name, index, outRole, compact = false, className }) => {
  const { t } = useTranslation();

  return (
    <div
      aria-hidden
      className={AvatarClasses.root({ seat: index, isOut: outRole !== undefined, className })}
    >
      {outRole ? (
        <div className={AvatarClasses.outMark()}>
          <Crosshair aria-hidden className={AvatarClasses.crosshair({ role: outRole })} />

          {compact ? null : (
            <span className={AvatarClasses.role({ role: outRole })}>
              {t(RoleKeys.NAME[outRole])}
            </span>
          )}
        </div>
      ) : (
        name.trim().charAt(0).toLocaleUpperCase()
      )}
    </div>
  );
};
