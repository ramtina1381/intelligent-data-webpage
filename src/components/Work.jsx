import { projects } from '../data.js';
import { shots } from '../shots.js';

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="grid3" style={{ marginTop: 0 }}>
          {projects.map((p) => (
            <article className="proj" key={p.title}>
              {/* Static, trusted SVG markup from shots.js */}
              <div className="shot" dangerouslySetInnerHTML={{ __html: shots[p.shot] }} />
              <div className="pbody">
                <span className="kind">{p.kind}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="chips">{p.chips.map((c) => <span key={c}>{c}</span>)}</div>
                {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer">Visit live site</a>}
              </div>
            </article>
          ))}
        </div>
        <p className="note">The second and third projects are example builds that show our approach; they are not client case studies.</p>
      </div>
    </section>
  );
}
