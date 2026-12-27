import { Demo } from './components/Demo';
import { AllDownloads, Download } from './components/Download';
import { Keyboard } from './components/Keyboard';
import { Logo } from './components/Logo';
import { Panels } from './components/Panels';
import { AUTHOR, GITHUB, STORY, VERSION } from './site';

const MODELS = [
  ['Groq', 'A Groq key', 'To Groq'],
  ['Gemini', 'A Google AI Studio key', 'To Google'],
  ['OpenAI', 'An OpenAI key', 'To OpenAI'],
  ['Your computer', 'Ollama, LM Studio or a similar server', 'Nowhere'],
];

const ANSWERS = [
  [
    'What does it cost?',
    'noBound is free. Groq, Google and OpenAI charge your key at their own rates. A model on your own computer has no bill.',
  ],
  [
    'Can I use it in an interview?',
    'It is made for the weeks before one. If an interview or exam does not allow outside help, close it.',
  ],
  [
    'Does it show up when I share my screen?',
    'On Linux, yes. On Windows the window leaves itself out of captures, so it also stays out of recordings and calls. One switch in Settings makes it visible.',
  ],
  [
    'Why does Windows warn me about the installer?',
    'It is not signed yet, so Windows does not recognise who made it.',
  ],
  [
    'What does it remember?',
    'The text of each problem, its hints and solutions, and how much help you needed. It stays on your computer, you can delete it, and you can turn it off. Captures are thrown away.',
  ],
  [
    'Does it run on my Linux?',
    'It is tested on Ubuntu 24.04 with X11. Wayland, which Ubuntu starts by default, asks which screen to share at every capture and may keep the shortcuts from working. Choose “Ubuntu on Xorg” when you sign in if that bothers you. The AppImage needs libfuse2.',
  ],
];

export default function App() {
  return (
    <>
      <header className="hero">
        <nav aria-label="Main">
          <a href="/" aria-label="noBound home">
            <Logo />
          </a>
          <a href="#keys">Keyboard</a>
          <a href="#how">What it does</a>
          <a href="#models">Models</a>
          <a href={GITHUB}>GitHub</a>
        </nav>
        <h1>take a hint</h1>
        <div className="pitch">
          <p>
            noBound reads the coding problem on your screen and nudges you once. Then once more, if
            you ask. The solution stays closed until you open it.
          </p>
          <Download />
          <small>
            Free, version {VERSION}. <a href="#download">Windows and Linux</a>. Bring a key or run a
            model yourself.
          </small>
        </div>
        <Demo />
      </header>

      <main>
        <Keyboard />
        <Panels />

        <section className="models" id="models">
          <h2>
            You choose who reads your screen. <span>There is no noBound server in between.</span>
          </h2>
          <table>
            <thead>
              <tr>
                <th scope="col">Model runs at</th>
                <th scope="col">You need</th>
                <th scope="col">Your captures go</th>
              </tr>
            </thead>
            <tbody>
              {MODELS.map(([name, need, goes]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td data-label="You need">{need}</td>
                  <td data-label="Your captures go">{goes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="answers">
          <h2>Before you install it</h2>
          <dl>
            {ANSWERS.map(([question, answer]) => (
              <div key={question}>
                <dt>{question}</dt>
                <dd>{answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <AllDownloads />
      </main>

      <footer>
        <div className="last">
          <p>
            It started late one night in 2024, lost between browser tabs, Stack Overflow threads and
            documentation. <a href={STORY}>Read the story</a>
          </p>
          <Download />
        </div>
        <div className="small">
          <span>
            Made by <a href={AUTHOR}>Akshath Pandey</a>
          </span>
          <a href={GITHUB}>GitHub</a>
        </div>
        <Logo />
      </footer>
    </>
  );
}
