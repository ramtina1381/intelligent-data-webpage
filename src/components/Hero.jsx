import { heroBars } from '../data.js';
import { Link } from '../router.jsx';

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <h1>Your website and your numbers, built as one system.</h1>
          <p className="lead">
            Intelligent Data builds complete operational websites for businesses, with the booking, quoting and admin
            tools behind them, the dashboards that show you what is actually happening, AI chatbots that answer customers
            around the clock, and the marketing that brings customers in.
          </p>
          <div className="ctas">
            <Link className="btn pri" to="/contact">Book a free 30‑minute call</Link>
            <Link className="btn sec" to="/work">See our work</Link>
          </div>
          <div className="facts">
            <span>Fixed‑price quotes</span>
            <span>Launch in weeks, not months</span>
            <span>You own everything</span>
          </div>
        </div>

        <div className="mock" role="img" aria-label="Illustration of a business dashboard with revenue figures, a weekly chart and a list of new bookings">
          <div className="bar"><i /><i /><i /><b>yourbusiness.com/admin/dashboard</b></div>
          <div className="mbody">
            <div className="side">
              <em />
              <span className="on">Overview</span><span>Bookings</span><span>Quotes</span>
              <span>Customers</span><span>Website</span><span>Reports</span>
            </div>
            <div className="main">
              <div className="kpis">
                <div className="kpi"><small>Revenue, Nov</small><strong>$48.2k</strong> <span className="up">+12%</span></div>
                <div className="kpi"><small>Web leads</small><strong>136</strong> <span className="up">+21%</span></div>
                <div className="kpi"><small>Close rate</small><strong>34%</strong> <span className="up">+4 pts</span></div>
              </div>
              <div className="chart">
                <small>Leads per week, from the website</small>
                <div className="bars">
                  {heroBars.map((v, i) => (
                    <div key={i} className={i === heroBars.length - 1 ? 'hi' : ''} style={{ height: `${v}%` }} />
                  ))}
                </div>
              </div>
              <div className="rows">
                <div><span>Quote request · Kitchen reno</span><span className="tag o">New</span></div>
                <div><span>Booking · Thu 10:30 AM</span><span className="tag">Confirmed</span></div>
                <div><span>Invoice #1042 paid</span><span className="tag">$2,400</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
