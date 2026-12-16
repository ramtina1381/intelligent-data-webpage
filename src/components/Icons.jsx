export function LogoMark() {
  return (
    <span className="mark">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <rect x="1" y="10" width="4" height="7" rx="1" fill="#4fb3e8" />
        <rect x="7" y="5" width="4" height="12" rx="1" fill="#fff" />
        <rect x="13" y="1" width="4" height="16" rx="1" fill="#ff7a1a" />
      </svg>
    </span>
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
