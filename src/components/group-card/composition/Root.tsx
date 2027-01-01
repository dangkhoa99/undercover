import React from 'react';

import { Avatar } from '@/components/avatar';
import { BuiltInWords } from '@/data/words';
import { type IGroup, WordHistory } from '@/game';
import { useLanguage } from '@/hooks';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { GroupCardClasses } from '../common/classes';

interface IProps {
  group: IGroup;
  label: string;
  subtitle: string;
  /** Top-right control in the coloured header (edit / deselect). */
  headerAction?: React.ReactNode;
  /** Members scroll sideways in a single row instead of wrapping into a grid. */
  scroll?: boolean;
  children?: React.ReactNode;
}

/** Coloured header and member avatars of a group. */
export const Root: React.FC<IProps> = (props) => {
  const { group, scroll = false } = props;
  const { t } = useTranslation();
  const language = useLanguage();
  const customCount = useGameStore((state) => {
    return state.customWords[language].length;
  });

  const total = BuiltInWords.BY_LANGUAGE[language].length + customCount;
  const used = WordHistory.getUsedIds({ history: group.usedWords, language }).length;

  return (
    <article className={GroupCardClasses.root()}>
      <header className={GroupCardClasses.header({ color: group.color })}>
        <h2 className="truncate text-lg font-bold">{props.label}</h2>

        <p className="text-sm opacity-90">{props.subtitle}</p>

        {props.headerAction ? (
          <div className={GroupCardClasses.headerAction()}>{props.headerAction}</div>
        ) : null}
      </header>

      <ul className={GroupCardClasses.members({ isScrolling: scroll })}>
        {group.members.map((name, seat) => {
          return (
            <li key={name} className={GroupCardClasses.member()}>
              <Avatar name={name} index={seat} className="w-12 text-xl" />

              <span className={GroupCardClasses.memberName()}>{name}</span>
            </li>
          );
        })}
      </ul>

      <p className={GroupCardClasses.words()}>
        {t('groups.words', { used, left: Math.max(0, total - used) })}
      </p>

      {props.children}
    </article>
  );
};
