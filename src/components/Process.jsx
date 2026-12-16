import { steps } from '../data.js';

export default function Process() {
  return (
    <section id="process">
      <div className="wrap">
        <h2>How a project runs</h2>
        <p className="lead">One point of contact from first call to launch, and a fixed quote before any work starts.</p>
        <div className="steps">
          {steps.map(([h, p]) => (
            <div className="step" key={h}><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
