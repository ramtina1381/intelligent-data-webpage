import { company } from '../config.js';
import { Link } from '../router.jsx';
import { navItems } from './Header.jsx';
import { LogoMark } from './Icons.jsx';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fcol">
          <Link className="logo" to="/"><LogoMark inverse />{company.name}</Link>
          <span>Websites, dashboards, AI chatbots and marketing for growing businesses.</span>
        </div>
        <nav aria-label="Footer" className="fnav">
          <Link to="/">Home</Link>
          {navItems.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
          <Link to="/contact">Contact</Link>
        </nav>
        <span>© {company.year} {company.name}</span>
      </div>
    </footer>
  );
}
