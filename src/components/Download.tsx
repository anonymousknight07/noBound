import { FILES, VERSION } from '../site';

type System = 'windows' | 'linux' | 'mac';
const NAMES: Record<System, string> = { windows: 'Windows', linux: 'Linux', mac: 'Mac' };

function visitorSystem(): System {
  const { userAgent } = navigator;
  if (/Mac OS X|Macintosh/.test(userAgent) && !/iPhone|iPad/.test(userAgent)) return 'mac';
  if (/Linux|X11/.test(userAgent) && !/Android/.test(userAgent)) return 'linux';
  return 'windows';
}

/** One big button for the visitor's own system. */
export function Download() {
  const system = visitorSystem();
  const file = system === 'windows' ? FILES.windows : FILES[system][0];
  if (!file) {
    return (
      <a className="download" href="#download">
        Not on Mac yet
      </a>
    );
  }
  return (
    <a className="download" href={file.href} download>
      Download for {NAMES[system]}
    </a>
  );
}

export function AllDownloads() {
  const rows: [System, typeof FILES.linux][] = [
    ['windows', [FILES.windows]],
    ['linux', FILES.linux],
    ['mac', FILES.mac],
  ];
  return (
    <section className="downloads" id="download">
      <h2>
        Get noBound {VERSION}. <span>It is free.</span>
      </h2>
      <ul>
        {rows.map(([system, files]) => (
          <li key={system}>
            <b>{NAMES[system]}</b>
            <div>
              {files.map(({ href, name, size }) => (
                <a key={href} href={href} download>
                  {name} <small>{size}</small>
                </a>
              ))}
              {!files.length && <span>Not yet. It still has to be tried on a real Mac.</span>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
