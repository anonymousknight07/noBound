import type { ReactNode } from 'react';

const TOKENS =
  /(#.*$)|\b(def|for|in|if|and|else|return|while|not|or)\b|\b(\d+)\b|\b(sorted|max|min|append|merge)\b/gm;
const KINDS = ['comment', 'keyword', 'number', 'call'];

export function Python({ code, mark }: { code: string; mark?: number }) {
  return (
    <pre className="python">
      <code>
        {code.split('\n').map((line, i) => (
          <span key={i} className={i + 1 === mark ? 'line marked' : 'line'}>
            {paint(line)}
            {'\n'}
          </span>
        ))}
      </code>
    </pre>
  );
}

function paint(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let from = 0;
  for (const match of line.matchAll(TOKENS)) {
    const kind = match.slice(1).findIndex(Boolean);
    out.push(line.slice(from, match.index));
    out.push(
      <span key={match.index} className={KINDS[kind]}>
        {match[0]}
      </span>
    );
    from = match.index + match[0].length;
  }
  out.push(line.slice(from));
  return out;
}
