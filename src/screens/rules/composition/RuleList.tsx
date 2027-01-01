import React from 'react';

import { useTranslation } from 'react-i18next';
import { RulesClasses } from '../common/classes';

interface IRuleItem {
  /** i18n key of the text. */
  key: string;
  /** Lead-in label (a role name) shown before the text. */
  label?: string;
  /** Colour class of the label. */
  labelClass?: string;
}

interface IProps {
  items: IRuleItem[];
  /** Numbered steps instead of bullets. */
  ordered?: boolean;
}

/** Bulleted or numbered list of translated rule lines. */
export const RuleList: React.FC<IProps> = ({ items, ordered = false }) => {
  const { t } = useTranslation();

  return (
    <ul className={RulesClasses.list()}>
      {items.map((item, index) => {
        return (
          <li key={item.key} className="flex gap-3">
            <span className={RulesClasses.mark()}>{ordered ? index + 1 : '•'}</span>

            <span>
              {item.label ? (
                <strong className={RulesClasses.label({ color: item.labelClass })}>
                  {item.label}
                </strong>
              ) : null}
              {t(item.key)}
            </span>
          </li>
        );
      })}
    </ul>
  );
};
