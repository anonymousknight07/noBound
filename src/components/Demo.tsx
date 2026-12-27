import { useState } from 'react';
import { Ring } from './Logo';
import { Python } from './Python';

const HINTS = [
  'If you wrote these on a wall calendar, which ones would you compare first?',
  'Sort them by start time. After that, a meeting can only overlap the last one you kept.',
  'Walk the sorted list. If the next one starts before the last one ends, stretch the last one. If not, keep it as a new entry.',
];

const ANSWERS = {
  simple: {
    name: 'Simple',
    cost: 'O(n²)',
    code: `def merge(meetings):
    kept = []
    for start, end in meetings:
        apart = []
        for s, e in kept:
            if s <= end and start <= e:
                start, end = min(s, start), max(e, end)
            else:
                apart.append([s, e])
        kept = apart + [[start, end]]
    return sorted(kept)`,
  },
  better: {
    name: 'Better',
    cost: 'O(n log n)',
    code: `def merge(meetings):
    kept = []
    for start, end in sorted(meetings):
        # Overlaps the last one: stretch it.
        if kept and start <= kept[-1][1]:
            kept[-1][1] = max(kept[-1][1], end)
        else:
            kept.append([start, end])
    return kept`,
  },
};

type Side = keyof typeof ANSWERS;

export function Demo() {
  // 1 to 3 are hints, 4 is the solution.
  const [step, setStep] = useState(1);
  const [side, setSide] = useState<Side>('better');

  return (
    <div className="demo">
      <ProblemPage step={step} />
      <div className="app" role="group" aria-label="noBound, a working example">
        <div className="app-bar">
          <Ring />
          <b>Solve</b>
          <span>Ask</span>
          <span>History</span>
          <span className="app-lang">Python</span>
        </div>
        <div className="app-hints">
          <Ring parts={3} lit={Math.min(step, 3)} />
          <ol aria-live="polite">
            {HINTS.slice(0, step).map((hint, i) => (
              <li key={hint} className={i === step - 1 ? 'latest' : undefined}>
                {hint}
              </li>
            ))}
          </ol>
        </div>
        {step === 4 && (
          <div className="app-answer">
            <div className="tabs" role="tablist" aria-label="Approach">
              {(Object.keys(ANSWERS) as Side[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={side === id}
                  onClick={() => setSide(id)}
                >
                  {ANSWERS[id].name} <span>{ANSWERS[id].cost}</span>
                </button>
              ))}
            </div>
            <Python code={ANSWERS[side].code} />
          </div>
        )}
        <div className="app-actions">
          {step < 4 ? (
            <button type="button" className="go" onClick={() => setStep(step + 1)}>
              {step < 3 ? 'Another hint' : 'Show the solution'}
              <kbd>Ctrl</kbd>
              <kbd>T</kbd>
            </button>
          ) : (
            <button type="button" className="again" onClick={() => setStep(1)}>
              Start over
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Given in this order. `sorted` is the row after hint 2, `joined` the entry it ends up in. */
const MEETINGS = [
  { from: 8, to: 10, sorted: 2, joined: 1 },
  { from: 1, to: 3, sorted: 0, joined: 0 },
  { from: 15, to: 18, sorted: 4, joined: 2 },
  { from: 2, to: 6, sorted: 1, joined: 0 },
  { from: 9, to: 12, sorted: 3, joined: 1 },
];
const JOINED = [
  { from: 1, to: 6 },
  { from: 8, to: 12 },
  { from: 15, to: 18 },
];
const FIRST = 1;
const HOURS = 17;

function ProblemPage({ step }: { step: number }) {
  return (
    <div className="page">
      <i className="corner" />
      <i className="corner" />
      <i className="corner" />
      <i className="corner" />
      <h2>Merge overlapping meetings</h2>
      <p>
        You get a list of meetings, each with a start and an end. Join the ones that overlap and
        return what is left.
      </p>
      <div
        className={step >= 3 ? 'calendar joined' : 'calendar'}
        role="img"
        aria-label={
          step >= 3
            ? 'Five meetings joined into three: 1 to 6, 8 to 12 and 15 to 18'
            : step === 2
              ? 'The five meetings, sorted by start time'
              : 'Five meetings in no particular order: 8 to 10, 1 to 3, 15 to 18, 2 to 6 and 9 to 12'
        }
      >
        {MEETINGS.map((meeting, i) => {
          const { from, to } = step >= 3 ? JOINED[meeting.joined] : meeting;
          const row = step >= 3 ? meeting.joined : step === 2 ? meeting.sorted : i;
          return (
            <span
              key={meeting.from}
              style={{
                left: `${((from - FIRST) / HOURS) * 100}%`,
                width: `${((to - from) / HOURS) * 100}%`,
                transform: `translateY(calc(${row} * var(--row)))`,
              }}
            >
              {from}–{to}
            </span>
          );
        })}
      </div>
    </div>
  );
}
