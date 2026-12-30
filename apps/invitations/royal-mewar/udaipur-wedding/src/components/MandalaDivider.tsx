export function MandalaDivider() {
  return (
    <div className="royal-shell" aria-hidden="true">
      <svg
        width="100%"
        height="34"
        viewBox="0 0 600 34"
        preserveAspectRatio="xMidYMid meet"
      >
        <line x1="20" y1="17" x2="255" y2="17" stroke="#C99E46" strokeOpacity="0.65" strokeWidth="1.2" />
        <line x1="345" y1="17" x2="580" y2="17" stroke="#C99E46" strokeOpacity="0.65" strokeWidth="1.2" />
        <circle cx="300" cy="17" r="12" fill="#4A0E17" stroke="#C99E46" strokeWidth="1.5" />
        <polygon points="300,8 307,17 300,26 293,17" fill="#E8C97A" />
        <circle cx="272" cy="17" r="4" fill="#C99E46" />
        <circle cx="328" cy="17" r="4" fill="#C99E46" />
      </svg>
    </div>
  );
}
