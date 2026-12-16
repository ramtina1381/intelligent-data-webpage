import { industries, restaurantStats } from '../data.js';

export default function Industries() {
  return (
    <section className="who" id="industries">
      <div className="wrap">
        <h2>Built for your kind of business</h2>
        <p className="lead">
          Every industry runs on different numbers. Here is the kind of thing we build for each, and if yours is not
          listed, we can still help.
        </p>
        <div className="feat-ind">
          <div>
            <span className="kind">Featured example</span>
            <h3>Restaurant and bar dashboards</h3>
            <p>
              One screen for the numbers that decide a good month: sales by menu item and by hour, food, labour and pour
              cost against targets, reservations and covers, and new reviews as they come in.
            </p>
          </div>
          <div className="fgrid">
            {restaurantStats.map((s) => (
              <div key={s.label}>
                <small>{s.label}</small>
                <strong>{s.value}</strong>
                <i><b className={s.accent ? 'o' : ''} style={{ width: `${s.pct}%` }} /></i>
              </div>
            ))}
          </div>
        </div>
        <div className="ind">
          {industries.map(([h, p]) => (
            <div className="cell" key={h}><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
