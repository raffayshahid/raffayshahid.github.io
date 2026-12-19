import React from 'react'
import Skyline from './Skyline.jsx'
import { FiSearch, FiHome, FiCheck, FiGithub, FiLinkedin, FiMail, FiMoon, FiSun, FiTerminal } from 'react-icons/fi'

const home = { label: 'home', href: '/', icon: FiHome, key: 'H', hint: 'go home' }
const links = [
  { label: 'github', key: 'G', hint: 'github', href: 'https://github.com/raffayshahid', icon: FiGithub },
  { label: 'linkedin', key: 'L', hint: 'linkedin', href: 'https://www.linkedin.com/in/raffayshahid786/', icon: FiLinkedin },
  { label: 'email', key: 'E', hint: 'copy email', href: 'mailto:mrshahid@uwaterloo.ca', icon: FiMail },
  { label: 'uses', key: 'U', hint: 'view setup', href: '/uses/', icon: FiTerminal },
]

function Hint({ children, shortcut }) {
  return (
    <span className="hint" aria-hidden="true">
      {children} <kbd className="combo">⌘K</kbd>
      {shortcut && <> <kbd>{shortcut}</kbd> <kbd>↵</kbd></>}
    </span>
  )
}

function Commands({ uses }) {
  const items = links.map(link => uses && link.label === 'uses' ? home : link)
  return (
    <>
      <button id="commands" className="tool" aria-label="Search commands" aria-haspopup="dialog"
        aria-keyshortcuts="Meta+k Control+k">
        <FiSearch aria-hidden="true" /><Hint>search</Hint>
      </button>
      <dialog id="palette" aria-label="Search commands">
        <div className="search-bar">
          <FiSearch aria-hidden="true" />
          <input role="combobox" aria-label="Search commands" placeholder="search commands…"
            aria-controls="results" aria-expanded="true" aria-autocomplete="list"
            autoFocus autoComplete="off" spellCheck={false} />
          <button aria-label="Close search">esc</button>
        </div>
        <div id="results" role="listbox" aria-label="Commands">
          {items.map(({ label, href, icon: Icon, key, hint }) => (
            <a href={href} key={key} id={key} role="option" tabIndex={-1} data-search={label + ' ' + hint}>
              <Icon aria-hidden="true" />{label === 'email' ? hint : label}<kbd aria-hidden="true">{key}</kbd>
            </a>
          ))}
          <button id="D" role="option" tabIndex={-1} data-search="toggle theme dark light mode">
            <FiSun aria-hidden="true" />toggle theme<kbd aria-hidden="true">D</kbd>
          </button>
        </div>
        <div className="empty" aria-live="polite" hidden>no matching commands</div>
      </dialog>
    </>
  )
}

function City({ name, zone }) {
  const id = zone + '-time'
  return (
    <button type="button" className="city" data-zone={zone} aria-label={name}
      aria-expanded="false" aria-describedby={id}>
      {name}
      <span className="city-card" id={id} role="tooltip">
        <Skyline zone={zone} /><time />
      </span>
    </button>
  )
}

function Uses() {
  const setup = [
    ['terminal', 'ghostty', 'arizona monsoon · jetbrains mono'],
    ['shell', 'zsh', 'starship prompt · atuin history'],
    ['sessions', 'tmux', 'panes and persistent sessions'],
    ['editor', 'neovim', 'lazyvim · caps lock as escape'],
  ]
  return (
    <main className="uses">
      <a href="/">← raffay shahid.<Hint shortcut="H">go home</Hint></a>
      <h1>uses.</h1>
      <dl>
        {setup.map(([label, tool, detail]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{tool}<small>{detail}</small></dd>
          </div>
        ))}
      </dl>
    </main>
  )
}

export default function Page({ uses = false, stylesheet = './src/style.css', pageScript }) {
  const title = uses ? 'uses · raffay shahid.' : 'raffay shahid.'
  const description = uses ? 'my terminal and editor setup.' : 'infra @ notion. san francisco, previously nyc & toronto.'
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {pageScript && <script dangerouslySetInnerHTML={{ __html: pageScript }} />}
        {!uses && <meta name="google-site-verification" content="HOzEbe3yGHhIgk4c80zA0kPohrnXCi9IQ5Blthv1tME" />}
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={uses ? 'https://raffayshahid.com/uses/' : 'https://raffayshahid.com/'} />
        <meta property="og:image" content="https://raffayshahid.com/social.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Raffay Shahid’s illustrated portrait and name" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" type="image/png" sizes="64x64" href={uses ? '../favicon.png?v=4' : './favicon.png?v=4'} />
        <link rel="stylesheet" href={stylesheet} />
      </head>
      <body>
        <Commands uses={uses} />
        <button id="theme-toggle" className="tool" type="button">
          <Hint shortcut="D">toggle theme</Hint>
          <span className="moon"><FiMoon aria-hidden="true" /><span>Switch to dark mode</span></span>
          <span className="sun"><FiSun aria-hidden="true" /><span>Switch to light mode</span></span>
        </button>
        {uses ? <Uses /> : (
        <main>
          <header>
            <button className="portrait" type="button" aria-label="Wink">
              <img src="./avatar.png" alt="" width="480" height="480" />
              <svg aria-hidden="true" viewBox="0 0 480 480">
                <ellipse cx="288" cy="262" rx="24" ry="40" fill="white" />
                <path d="M262 266 Q286 243 311 263" stroke="black" strokeWidth="11" strokeLinecap="round" fill="none" />
              </svg>
            </button>
            <div>
              <h1>raffay shahid.</h1>
              <p>infra @ notion.</p>
              <p className="location">
                <City name="san francisco" zone="Los_Angeles" />, previously{' '}
                <City name="nyc" zone="New_York" /> &amp; <City name="toronto" zone="Toronto" />.
              </p>
            </div>
          </header>
          <nav aria-label="Links">
            {links.map(({ label, href, icon: Icon, key, hint }) => (
              <a key={label} href={href}>
                <Icon aria-hidden="true" strokeWidth={1.65} />
                {label}<Hint shortcut={key}>{hint}</Hint>
                {label === 'email' && <FiCheck className="check" aria-hidden="true" />}
              </a>
            ))}
          </nav>
        </main>
        )}
        <span className="sr-only" role="status" />
      </body>
    </html>
  )
}
