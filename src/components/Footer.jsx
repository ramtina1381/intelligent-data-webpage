import { company } from '../config.js';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <a className="logo" href="#top">{company.name}</a>
        <span>Websites, dashboards and marketing for growing businesses.</span>
        <span>© {company.year} {company.name}</span>
      </div>
    </footer>
  );
}
