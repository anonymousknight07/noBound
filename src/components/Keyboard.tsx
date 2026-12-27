import { useEffect, useState } from 'react';

type Key = [label: string, code: string, width?: number];

const ROWS: Key[][] = [
  [
    ['`', 'Backquote'], ['1', 'Digit1'], ['2', 'Digit2'], ['3', 'Digit3'], ['4', 'Digit4'],
    ['5', 'Digit5'], ['6', 'Digit6'], ['7', 'Digit7'], ['8', 'Digit8'], ['9', 'Digit9'],
    ['0', 'Digit0'], ['-', 'Minus'], ['=', 'Equal'], ['', 'Backspace', 2],
  ],
  [
    ['', 'Tab', 1.5], ['Q', 'KeyQ'], ['W', 'KeyW'], ['E', 'KeyE'], ['R', 'KeyR'], ['T', 'KeyT'],
    ['Y', 'KeyY'], ['U', 'KeyU'], ['I', 'KeyI'], ['O', 'KeyO'], ['P', 'KeyP'],
    ['[', 'BracketLeft'], [']', 'BracketRight'], ['\\', 'Backslash', 1.5],
  ],
  [
    ['', 'CapsLock', 1.75], ['A', 'KeyA'], ['S', 'KeyS'], ['D', 'KeyD'], ['F', 'KeyF'],
    ['G', 'KeyG'], ['H', 'KeyH'], ['J', 'KeyJ'], ['K', 'KeyK'], ['L', 'KeyL'], [';', 'Semicolon'],
    ["'", 'Quote'], ['Enter', 'Enter', 2.25],
  ],
  [
    ['Shift', 'ShiftLeft', 2.25], ['Z', 'KeyZ'], ['X', 'KeyX'], ['C', 'KeyC'], ['V', 'KeyV'],
    ['B', 'KeyB'], ['N', 'KeyN'], ['M', 'KeyM'], [',', 'Comma'], ['.', 'Period'], ['/', 'Slash'],
    ['', 'ShiftRight', 1.75], ['↑', 'ArrowUp'],
  ],
  [
    ['Ctrl', 'ControlLeft', 1.25], ['', 'MetaLeft', 1.25], ['', 'AltLeft', 1.25], ['', 'Space', 6.25],
    ['', 'AltRight'], ['', 'ContextMenu'], ['←', 'ArrowLeft'], ['↓', 'ArrowDown'],
    ['→', 'ArrowRight'],
  ],
];

const ACTIONS: { keys: string; codes: string[]; does: string }[] = [
  { keys: 'H', codes: ['KeyH'], does: 'Capture the screen' },
  { keys: 'Shift H', codes: ['ShiftLeft'], does: 'Capture only a part of it' },
  { keys: 'Enter', codes: ['Enter'], does: 'Send it and get the first hint' },
  { keys: 'T', codes: ['KeyT'], does: 'Open the next hint' },
  { keys: 'B', codes: ['KeyB'], does: 'Show or hide noBound' },
  { keys: 'M', codes: ['KeyM'], does: 'Switch between Solve and Ask' },
  { keys: 'L', codes: ['KeyL'], does: 'Delete the last capture' },
  { keys: 'R', codes: ['KeyR'], does: 'Start over' },
  {
    keys: 'Arrows',
    codes: ['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight'],
    does: 'Move the window out of the way',
  },
  { keys: '[ ]', codes: ['BracketLeft', 'BracketRight'], does: 'Fade the window' },
  { keys: '- = 0', codes: ['Minus', 'Equal', 'Digit0'], does: 'Change the text size' },
  { keys: 'Q', codes: ['KeyQ'], does: 'Quit' },
];

const actionFor = (code: string) => ACTIONS.find(({ codes }) => codes.includes(code));

export function Keyboard() {
  const [action, setAction] = useState(ACTIONS[0]);

  // Pressing the real key lights up its twin on the page.
  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      const match = actionFor(event.code);
      if (match) setAction(match);
    };
    window.addEventListener('keydown', press);
    return () => window.removeEventListener('keydown', press);
  }, []);

  return (
    <section className="keyboard" id="keys">
      <h2>
        Keep your hands on the keyboard. <span>Hide noBound and it lets go of all but one.</span>
      </h2>
      <p className="readout" aria-live="polite">
        <kbd>Ctrl</kbd>
        {action.keys.startsWith('Shift ') && <kbd>Shift</kbd>}
        <kbd>{action.keys.replace('Shift ', '')}</kbd>
        <b>{action.does}</b>
      </p>
      <div className="board">
        {ROWS.map((row, i) => (
          <div key={i} className="row">
            {row.map(([label, code, width = 1]) => {
              const match = actionFor(code);
              const style = { gridColumn: `span ${width * 4}` };
              if (!match) {
                return (
                  <span key={code} aria-hidden="true" className={label === 'Ctrl' ? 'cap held' : 'cap'} style={style}>
                    <i>{label}</i>
                  </span>
                );
              }
              return (
                <button
                  key={code}
                  type="button"
                  className="cap live"
                  style={style}
                  aria-pressed={match === action}
                  aria-label={`Ctrl ${label === 'Shift' ? 'Shift H' : label}: ${match.does}`}
                  onMouseEnter={() => setAction(match)}
                  onFocus={() => setAction(match)}
                  onClick={() => setAction(match)}
                >
                  <i>{label}</i>
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <ul className="key-list">
        {ACTIONS.map(({ keys, does }) => (
          <li key={keys}>
            {does}
            <span>
              <kbd>Ctrl</kbd> <kbd>{keys}</kbd>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
