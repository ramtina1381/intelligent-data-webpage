import { oneTime, monthly } from '../data.js';

function Card({ p, onPick }) {
  return (
    <div className={p.featured ? 'pkg feat' : 'pkg'}>
      {p.featured && <span className="badge">Most popular</span>}
      <h3>{p.name}</h3>
      <div className="price">
        {p.price}
        {p.unit && <> <small>{p.unit}</small></>}
      </div>
      <p>{p.text}</p>
      <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
      <a className={`btn ${p.featured ? 'pri' : 'sec'}`} href="#contact" onClick={() => onPick(p.name)}>
        Ask about {p.name}
      </a>
    </div>
  );
}

export default function Packages({ onPick }) {
  return (
    <section id="packages">
      <div className="wrap">
        <h2>Packages</h2>
        <p className="lead">Typical price ranges. Every project gets a fixed quote after the discovery call.</p>
        <h3 className="sub">One‑time projects</h3>
        <div className="grid3">{oneTime.map((p) => <Card key={p.name} p={p} onPick={onPick} />)}</div>
        <h3 className="sub">Monthly plans <span>Add to any project. Cancel any time.</span></h3>
        <div className="grid2">{monthly.map((p) => <Card key={p.name} p={p} onPick={onPick} />)}</div>
      </div>
    </section>
  );
}
