import { services } from '../data.js';
import { ServiceIcon } from './Icons.jsx';
import { Link } from '../router.jsx';

// summary: short cards for the home page, linking to the full Services page.
export default function Services({ summary = false }) {
  return (
    <section id="services">
      <div className="wrap">
        {summary && (
          <>
            <h2>Four things most small businesses are missing</h2>
            <p className="lead">
              A website that does real work for you, a clear view of the numbers, a steady flow of new customers, and AI
              that handles the busywork. We do all four, and connect them so the data flows on its own.
            </p>
          </>
        )}
        <div className={summary ? 'grid4' : 'grid2'} style={summary ? undefined : { marginTop: 0 }}>
          {services.map((s) => (
            <div className={summary ? 'offer short' : 'offer'} key={s.title}>
              <ServiceIcon name={s.icon} />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              {!summary && <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>}
            </div>
          ))}
        </div>
        {summary && <p className="more"><Link to="/services">See everything we offer</Link></p>}
      </div>
    </section>
  );
}
