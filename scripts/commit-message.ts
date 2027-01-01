// Run by .githooks/commit-msg with the path of the message file. The rule is agent/rules/commits.md.

export class CommitMessage {
  private static readonly SUBJECT =
    /^(?:feat|fix|refactor|perf|test|docs|style|build|ci|chore)\(([a-z0-9]+(?:,[a-z0-9]+)*)\)!?: (\S.*)$/;

  private static readonly WRITTEN_BY_GIT = /^(?:Merge |Revert ")/;

  private static readonly SIGNATURE = /^(?:co-authored-by:|\W*generated (?:with|by)\b)/i;

  /** The scopes are the first column of the "Scopes" table, so the rule file stays the only list. */
  static readScopes(opts: { rule: string }): Set<string> {
    const sections = opts.rule.split(/^## /m);
    const section = sections.find((part) => {
      return part.startsWith('Scopes');
    });
    const cells = (section ?? '').split('\n').map((line) => {
      return line.split('|')[1] ?? '';
    });
    const names = cells.flatMap((cell) => {
      return Array.from(cell.matchAll(/`([a-z0-9]+)`/g), ([, name]) => {
        return name;
      });
    });

    return new Set(names);
  }

  static findProblems(opts: { message: string; scopes: Set<string> }): string[] {
    const { message, scopes } = opts;

    const lines = message.split('\n').filter((line) => {
      return !line.startsWith('#');
    });
    const subject = lines.find((line) => {
      return line.trim() !== '';
    });
    const signatures = lines
      .filter((line) => {
        return CommitMessage.SIGNATURE.test(line);
      })
      .map((line) => {
        return `remove the signature "${line}"`;
      });

    return [
      ...CommitMessage.findSubjectProblems({ subject: subject ?? '', scopes }),
      ...signatures,
    ];
  }

  private static findSubjectProblems(opts: { subject: string; scopes: Set<string> }): string[] {
    const { subject, scopes } = opts;

    if (CommitMessage.WRITTEN_BY_GIT.test(subject)) {
      return [];
    }

    const [, names, description] = CommitMessage.SUBJECT.exec(subject) ?? [];

    if (!names || !description) {
      return [`"${subject}" is not <type>(<scope>): <description>`];
    }

    const problems: string[] = [];
    const unknown = names.split(',').filter((name) => {
      return !scopes.has(name);
    });

    if (unknown.length > 0) {
      problems.push(`unknown scope ${unknown.join(', ')}; known: ${[...scopes].join(', ')}`);
    }

    if (/^[A-Z]/.test(description)) {
      problems.push('start the description in lower case');
    }

    if (description.trimEnd().endsWith('.')) {
      problems.push('drop the final period');
    }

    return problems;
  }
}

if (import.meta.main) {
  const [message, rule] = await Promise.all([
    Bun.file(process.argv[2]).text(),
    Bun.file(`${import.meta.dir}/../agent/rules/commits.md`).text(),
  ]);
  const problems = CommitMessage.findProblems({
    message,
    scopes: CommitMessage.readScopes({ rule }),
  });

  if (problems.length > 0) {
    const lines = ['Commit refused, see agent/rules/commits.md:', ...problems];
    process.stderr.write(`${lines.join('\n  - ')}\n`);
    process.exit(1);
  }
}
