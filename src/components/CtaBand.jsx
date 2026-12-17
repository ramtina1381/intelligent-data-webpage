import { Link } from '../router.jsx';

export default function CtaBand({ title = 'Ready to see what this could look like for you?', text = 'Book a free 30‑minute call. We will talk through how your business runs and send a fixed quote within a few days.' }) {
  return (
    <section className="ctaband">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link className="btn pri" to="/contact">Book a free call</Link>
      </div>
    </section>
  );
}
