// The iD monogram: the i has an orange data point, the D is drawn like a donut chart.
// `inverse` gives the white-tile version for dark backgrounds such as the footer.
export function LogoMark({ inverse = false }) {
  const bg = inverse ? '#ffffff' : '#10223a';
  const con = inverse ? '#10223a' : '#ffffff';
  const pri = inverse ? '#2c8fc7' : '#4fb3e8';
  return (
    <svg className="mark" width="32" height="32" viewBox="0 0 120 120" aria-hidden="true">
      <rect width="120" height="120" rx="28" fill={bg} />
      <rect x="22" y="50" width="15" height="42" rx="4" fill={con} />
      <circle cx="29.5" cy="33" r="9" fill="#ff7a1a" />
      <rect x="47" y="28" width="14" height="64" rx="4" fill={pri} />
      <path d="M63 35A25 25 0 0 1 86.78 67.73" fill="none" stroke={pri} strokeWidth="14" />
      <path d="M85.84 70.17A25 25 0 0 1 63 85" fill="none" stroke={con} strokeWidth="14" />
    </svg>
  );
}

const paths = {
  site: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 9h20M6 6.5h.01M9 6.5h.01" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="M7 15l4-4 3 3 5-6" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-5-5M8 11h6M11 8v6" />
    </>
  ),
  chat: (
    <>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z" />
      <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
    </>
  ),
};

export function ServiceIcon({ name }) {
  return (
    <div className="ico">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true">
        {paths[name]}
      </svg>
    </div>
  );
}
