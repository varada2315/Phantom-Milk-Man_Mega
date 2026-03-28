export function MilkManIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 56" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* ── CAP CROWN ── */}
      <path
        d="M10 24 Q10 13 22 13 Q34 13 34 24"
        stroke="#C4B5FD" strokeWidth="2.5" strokeLinecap="round" fill="rgba(196,181,253,0.12)"
      />
      {/* ── CAP BRIM ── */}
      <rect x="7" y="22" width="29" height="4" rx="2" fill="#C4B5FD" />

      {/* ── HEAD ── */}
      <ellipse cx="22" cy="34" rx="12" ry="13" stroke="#C4B5FD" strokeWidth="2.5" />

      {/* ── LEFT EYE ── */}
      <ellipse cx="17" cy="32" rx="2" ry="2.5" stroke="#C4B5FD" strokeWidth="1.8" />
      {/* ── RIGHT EYE ── */}
      <ellipse cx="27" cy="32" rx="2" ry="2.5" stroke="#C4B5FD" strokeWidth="1.8" />

      {/* ── NOSE ── */}
      <path d="M22 35 L20.5 38 L23.5 38" stroke="#C4B5FD" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* ── SMILE ── */}
      <path d="M16 41 Q22 46 28 41" stroke="#C4B5FD" strokeWidth="2" strokeLinecap="round" />

      {/* ── JACKET COLLAR ── */}
      <path d="M11 50 L16 43 L22 46 L28 43 L34 50" stroke="#C4B5FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* ── BOTTLE BODY ── */}
      <rect x="37" y="27" width="13" height="22" rx="5" stroke="#C4B5FD" strokeWidth="2.2" fill="rgba(196,181,253,0.08)" />
      {/* ── BOTTLE LIQUID LINE ── */}
      <line x1="38" y1="35" x2="49" y2="35" stroke="#C4B5FD" strokeWidth="1.2" strokeDasharray="2 1.5" />

      {/* ── BOTTLE NECK ── */}
      <rect x="40" y="18" width="7" height="10" rx="2.5" stroke="#C4B5FD" strokeWidth="2" />

      {/* ── BOTTLE CAP ── */}
      <rect x="39" y="14" width="9" height="5" rx="2.5" fill="#C4B5FD" />

      {/* ── SPARKLE (4-point star) ── */}
      <path
        d="M52 17 L52.7 19.3 L55 20 L52.7 20.7 L52 23 L51.3 20.7 L49 20 L51.3 19.3 Z"
        fill="#C4B5FD"
      />
    </svg>
  );
}
