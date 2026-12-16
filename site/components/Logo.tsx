/** The Bangkok Radar mark: a radar sweep with a rain echo. Same shapes as app/icon.svg. */
export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden focusable="false">
      <rect width="32" height="32" rx="7.2" fill="#2f57a0" />
      <g fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.2">
        <circle cx="16" cy="16" r="11" />
        <circle cx="16" cy="16" r="6" />
      </g>
      <path d="M16 16V5a11 11 0 0 1 9.5 5.5z" fill="#fff" fillOpacity=".85" />
      <path
        d="M8.2 19.5c1.2-2.2 4-2.6 5.6-1 1.5 1.5 1 4.2-1.2 5-2.6.9-5.6-1.7-4.4-4z"
        fill="#1fd655"
      />
      <circle cx="11.2" cy="20.8" r="1.5" fill="#ffe01a" />
    </svg>
  );
}
