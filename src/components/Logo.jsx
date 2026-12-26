// Dev Paints logo: yellow rounded badge with a paint brush + wordmark
function Logo() {
  return (
    <span className="logo">
      <svg
        className="logo-icon"
        width="48"
        height="56"
        viewBox="0 0 48 56"
        aria-hidden="true"
      >
        {/* shadow */}
        <rect x="4" y="6" width="42" height="48" rx="10" fill="#C99700" />
        {/* badge */}
        <rect x="0" y="0" width="42" height="48" rx="10" fill="#F5C400" />
        {/* brush handle */}
        <rect x="18" y="6" width="6" height="18" rx="3" fill="#1f1f1f" />
        {/* brush ferrule */}
        <rect x="14" y="22" width="14" height="6" rx="1.5" fill="#1f1f1f" />
        {/* brush bristles */}
        <path d="M14 29h14v8c0 3-3 5-7 5s-7-2-7-5z" fill="#1f1f1f" />
      </svg>

      <span className="logo-text">
        <span className="logo-dev">DEV</span>
        <span className="logo-paints">PAINTS</span>
        <span className="logo-tag">JAIPUR · EST. 2014</span>
      </span>
    </span>
  );
}

export default Logo;
