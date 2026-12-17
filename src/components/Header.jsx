import { useEffect, useState } from 'react';
import { LogoMark } from './Icons.jsx';
import { company } from '../config.js';
import { Link } from '../router.jsx';

export const navItems = [
  ['/services', 'Services'],
  ['/work', 'Work'],
  ['/pricing', 'Pricing'],
];

export default function Header({ path }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  return (
    <header>
      <div className="wrap">
        <Link className="logo" to="/" aria-label={`${company.name}, home`}>
          <LogoMark />
          {company.shortName}
        </Link>
        <button className="menu" type="button" aria-expanded={open} aria-controls="mainnav" onClick={() => setOpen(!open)}>
          <span className="sr">Menu</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <nav id="mainnav" aria-label="Main" className={open ? 'open' : ''}>
          {navItems.map(([to, label]) => (
            <Link key={to} to={to} aria-current={path === to ? 'page' : undefined}>{label}</Link>
          ))}
          <Link className="btn pri" to="/contact" aria-current={path === '/contact' ? 'page' : undefined}>Book a call</Link>
        </nav>
      </div>
    </header>
  );
}
