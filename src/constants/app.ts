export class AppRoutes {
  static readonly HOME = '/';
  static readonly SETUP = '/setup';
  static readonly PLAY = '/play';
  static readonly GROUPS = '/groups';
  static readonly GROUP_NEW = '/groups/new';
  static readonly GROUP_EDIT = '/groups/:id';
  static readonly WORDS = '/words';
  static readonly RULES = '/rules';
  static readonly SETTINGS = '/settings';

  static buildGroupEditPath(opts: { groupId: string }): string {
    return this.GROUP_EDIT.replace(':id', opts.groupId);
  }
}

export class ElementIds {
  static readonly ROOT = 'root';
  /** Target of the skip link; the `<main>` of every screen carries this id. */
  static readonly MAIN_CONTENT = 'main-content';
}
