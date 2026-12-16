import { services } from '../data.js';
import { ServiceIcon } from './Icons.jsx';

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <h2>Three things most small businesses are missing</h2>
        <p className="lead">
          A website that does real work for you, a clear view of the numbers, and a steady flow of new customers. We do
          all three, and connect them so the data flows on its own.
        </p>
        <div className="grid3">
          {services.map((s) => (
            <div className="offer" key={s.title}>
              <ServiceIcon name={s.icon} />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
