import { useState } from 'react';
import { Ring } from './Logo';

const DAY = 24 * 60 * 60 * 1000;
/** The same rule as in the app: days until it returns, by how often it was solved in a row. */
const AFTER = [7, 21, 60];
const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

export function Returns() {
  const [row, setRow] = useState<number | null>(null);
  const days = row === null ? null : AFTER[row];
  const answer =
    row === null
      ? 'How did it go?'
      : days
        ? `Back on ${date.format(Date.now() + days * DAY)}`
        : 'Done. You know this one.';

  return (
    <article className="panel cyan">
      <div className="words">
        <h2>It comes back when you have almost forgotten.</h2>
        <p>
          noBound remembers each problem and how many hints it took. Open the solution and you meet
          it again in a week. Solve it alone and it leaves you in peace for longer.
        </p>
      </div>
      <div className="returns">
        <div className="practice">
          <Ring parts={3} lit={row === null ? 1 : Math.max(1, 3 - row)} />
          <div>
            <b>Merge overlapping meetings</b>
            <p aria-live="polite">{answer}</p>
          </div>
        </div>
        <ol className="wait" aria-hidden="true">
          {AFTER.map((after, i) => (
            <li key={after} className={row === i ? 'on' : ''} style={{ left: `${(after / 60) * 100}%` }}>
              <i />
              {after === 7 ? '1 week' : after === 21 ? '3 weeks' : '2 months'}
            </li>
          ))}
        </ol>
        <div className="outcome">
          <button type="button" onClick={() => setRow(0)}>
            I opened the solution
          </button>
          <button
            type="button"
            disabled={row === 3}
            onClick={() => setRow(row === null ? 1 : Math.min(row + 1, 3))}
          >
            {row ? 'Solved it again' : 'I solved it'}
          </button>
        </div>
      </div>
    </article>
  );
}
