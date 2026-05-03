import { useState } from 'preact/hooks'
import './Navbar.css'

const links = [
  { label: 'Home',     href: '#home' },
  { label: 'About',    href: '#about' },
  { label: 'Team',     href: '#team' },
  { label: 'Projects', href: '#projects' },
  { label: 'Events',   href: '#events' },
  { label: 'Members',  href: '#members' },
  { label: 'Contact',  href: '#contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav class="navbar">
      <div class="navbar-inner container">
        <a href="#home" class="navbar-logo">
          <span class="logo-icon">⚡</span>
          <span class="logo-text">NEXUS</span>
        </a>
        <ul class={`navbar-links ${open ? 'open' : ''}`}>
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            </li>
          ))}
          <li><a href="#join" class="btn btn-orange" onClick={() => setOpen(false)}>Join Us!</a></li>
        </ul>
        <button class="navbar-burger" onClick={() => setOpen(o => !o)} aria-label="menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
