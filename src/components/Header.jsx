import { LogoMark } from './Icons.jsx';
import { company } from '../config.js';

export default function Header() {
  return (
    <header>
      <div className="wrap">
        <a className="logo" href="#top" aria-label={`${company.name}, home`}>
          <LogoMark />
          {company.shortName}
        </a>
        <nav aria-label="Main">
          <a href="#services">Services</a>
          <a href="#industries">Industries</a>
          <a href="#work">Work</a>
          <a href="#packages">Packages</a>
          <a href="#faq">FAQ</a>
          <a className="btn pri" href="#contact">Book a call</a>
        </nav>
      </div>
    </header>
  );
}
