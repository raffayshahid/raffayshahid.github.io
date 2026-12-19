import React from 'react'
import { FiCheck, FiGithub, FiLinkedin, FiMail, FiMoon, FiSun } from 'react-icons/fi'

const links = [
  { label: 'github', href: 'https://github.com/raffayshahid', icon: FiGithub },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/raffayshahid786/', icon: FiLinkedin },
  { label: 'email', href: 'mailto:mrshahid@uwaterloo.ca', icon: FiMail },
]

export default function Page({ stylesheet = './src/style.css', pageScript }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {pageScript && <script dangerouslySetInnerHTML={{ __html: pageScript }} />}
        <title>raffay shahid.</title>
        <meta name="description" content="infra @ notion. san francisco, previously nyc & toronto." />
        <link rel="icon" type="image/png" sizes="64x64" href="./favicon.png?v=4" />
        <link rel="stylesheet" href={stylesheet} />
      </head>
      <body>
        <button id="theme-toggle" type="button">
          <span className="moon"><FiMoon aria-hidden="true" /><span>Switch to dark mode</span></span>
          <span className="sun"><FiSun aria-hidden="true" /><span>Switch to light mode</span></span>
        </button>
        <main>
          <header>
            <img src="./avatar.png" alt="" width="480" height="480" />
            <div>
              <h1>raffay shahid.</h1>
              <p>infra @ notion.</p>
              <p>san francisco, previously nyc &amp; toronto.</p>
            </div>
          </header>
          <nav aria-label="Contact">
            {links.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href}>
                <Icon aria-hidden="true" strokeWidth={1.65} />
                {label}
                {label === 'email' && <FiCheck className="check" aria-hidden="true" />}
              </a>
            ))}
          </nav>
          <span className="sr-only" role="status" />
        </main>
      </body>
    </html>
  )
}
