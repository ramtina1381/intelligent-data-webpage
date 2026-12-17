export default function PageHead({ kicker, title, lead }) {
  return (
    <section className="pagehead">
      <div className="wrap">
        {kicker && <span className="kicker">{kicker}</span>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
