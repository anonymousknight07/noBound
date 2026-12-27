import { useState } from 'react';
import { Python } from './Python';
import { Returns } from './Returns';

const number = new Intl.NumberFormat('en-US');

export function Panels() {
  return (
    <section className="panels" id="how">
      <Compare />
      <Review />
      <Ask />
      <Returns />
    </section>
  );
}

function Compare() {
  const [power, setPower] = useState(3);
  const n = Math.round(10 ** power);
  const simple = n * n;
  const better = Math.round(n * Math.log2(n));

  return (
    <article className="panel orange">
      <div className="words">
        <h2>Two answers, so you see the trade.</h2>
        <p>
          Every solution comes in a simple version and a better one, each with what it costs and
          why. Drag to see when the difference starts to hurt.
        </p>
        <label htmlFor="size">
          Meetings to merge <output htmlFor="size">{number.format(n)}</output>
        </label>
        <input
          id="size"
          type="range"
          min="1"
          max="4"
          step="0.05"
          value={power}
          aria-valuetext={`${number.format(n)} meetings`}
          onChange={(event) => setPower(Number(event.target.value))}
        />
      </div>
      <dl className="race">
        <div>
          <dt>Simple, O(n²)</dt>
          <dd>{number.format(simple)}</dd>
          <i style={{ width: '100%' }} />
        </div>
        <div>
          <dt>Better, O(n log n)</dt>
          <dd>{number.format(better)}</dd>
          <i style={{ width: `max(4px, ${(better / simple) * 100}%)` }} />
        </div>
        <p>Rough count of comparisons</p>
      </dl>
    </article>
  );
}

const BROKEN = `def merge(meetings):
    kept = []
    for start, end in sorted(meetings):
        if kept and start <= kept[-1][1]:
            kept[-1][1] = end
        else:
            kept.append([start, end])
    return kept`;

function Review() {
  return (
    <article className="panel grey">
      <div className="words">
        <h2>Show it the code that does not work.</h2>
        <p>
          Capture your own attempt. noBound finds the line, says what goes wrong and with which
          input, and changes only what has to change.
        </p>
      </div>
      <div className="review">
        <Python code={BROKEN} mark={5} />
        <div className="finding">
          <b>Line 5 takes the new end, not the later one.</b>
          <p>A short meeting inside a long one cuts the long one off.</p>
          <div className="swallow" role="img" aria-label="Meetings 1 to 9 and 2 to 4 come back as 1 to 4 instead of 1 to 9">
            <span style={{ width: '88%' }}>1–9</span>
            <span style={{ width: '24%', marginLeft: '12%' }}>2–4</span>
            <span className="wrong" style={{ width: '35%' }}>
              1–4
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function Ask() {
  return (
    <article className="panel ink">
      <div className="words">
        <h2>Then ask why.</h2>
        <p>
          Switch to Ask and talk it through. It remembers the conversation and the captures you
          added, so a follow-up can be four words long.
        </p>
      </div>
      <div className="chat">
        <p className="you">Why is one pass enough after sorting?</p>
        <p>
          Every later meeting starts at or after the current one. If it misses the last one you
          kept, it misses all the earlier ones too.
        </p>
        <p className="you">What if two start together?</p>
        <p>They overlap, so they get joined. The larger end wins, whichever comes first.</p>
      </div>
    </article>
  );
}
