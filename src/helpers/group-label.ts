import { type IGroup } from '@/game';
import { type TFunction } from 'i18next';

export class GroupLabel {
  /** The group's own name, or the localized "Group {number}". */
  static get(opts: { group: IGroup; t: TFunction }): string {
    const { group, t } = opts;

    return group.name ?? t('groups.defaultName', { n: group.number });
  }
}
