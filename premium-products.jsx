// ============================================================
// Premium product SVG illustrations
// Used when real photos are not reliable for the subject
// ============================================================

const PremiumProduct = ({ kind, color = "#0b1b2d" }) => {
  if (kind === "case") return (
    <svg viewBox="0 0 280 280" width="100%" height="100%">
      <defs>
        <linearGradient id={`case-${color}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.92" />
          <stop offset="100%" stopColor={color} />
        </linearGradient>
      </defs>
      {/* Soft shadow underneath */}
      <ellipse cx="140" cy="252" rx="80" ry="6" fill="rgba(0,0,0,0.18)" />
      {/* Case body — phone-shaped */}
      <g transform="rotate(-8 140 140)">
        <rect x="92" y="36" width="96" height="200" rx="22" fill={`url(#case-${color})`} />
        {/* Cutout for cameras */}
        <rect x="106" y="50" width="42" height="48" rx="12" fill="rgba(0,0,0,0.35)" />
        <circle cx="120" cy="68" r="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />
        <circle cx="120" cy="68" r="3" fill="rgba(255,255,255,0.1)" />
        <circle cx="140" cy="68" r="6" fill="rgba(0,0,0,0.6)" />
        <circle cx="130" cy="86" r="5" fill="rgba(0,0,0,0.5)" />
        {/* MagSafe ring hint */}
        <circle cx="140" cy="140" r="34" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeDasharray="2 3" />
        {/* Highlight on the side */}
        <rect x="92" y="36" width="14" height="200" rx="6" fill="rgba(255,255,255,0.07)" />
        {/* Bottom cutout */}
        <rect x="118" y="222" width="44" height="6" rx="3" fill="rgba(0,0,0,0.4)" />
      </g>
    </svg>
  );

  if (kind === "screen") return (
    <svg viewBox="0 0 280 280" width="100%" height="100%">
      <defs>
        <linearGradient id={`scr-${color}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>
      <ellipse cx="140" cy="252" rx="80" ry="6" fill="rgba(0,0,0,0.15)" />
      <g transform="rotate(-6 140 140)">
        {/* Phone */}
        <rect x="84" y="32" width="112" height="216" rx="20" fill={color} />
        <rect x="89" y="37" width="102" height="206" rx="16" fill="#000a16" />
        {/* Glass protector — slightly offset on top */}
        <rect x="78" y="26" width="124" height="232" rx="22" fill={`url(#scr-${color})`} stroke="rgba(31,106,255,0.5)" strokeWidth="1.2" opacity="0.92" />
        {/* Cleaning shine */}
        <path d="M82 30 L 200 30 L 200 100 Q 140 130 82 110 Z" fill="rgba(255,255,255,0.35)" />
        {/* Tick badge */}
        <circle cx="208" cy="40" r="18" fill="#1f6aff" />
        <path d="M200 40 l 5 5 l 10 -10" stroke="white" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* Notch */}
        <rect x="124" y="48" width="32" height="8" rx="4" fill="#000" />
      </g>
    </svg>
  );

  if (kind === "charger") return (
    <svg viewBox="0 0 280 280" width="100%" height="100%">
      <defs>
        <linearGradient id={`chg-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor={color} />
        </linearGradient>
      </defs>
      <ellipse cx="140" cy="252" rx="60" ry="6" fill="rgba(0,0,0,0.18)" />
      {/* Charger body */}
      <g>
        <rect x="100" y="84" width="80" height="100" rx="18" fill={`url(#chg-${color})`} />
        {/* Highlight */}
        <rect x="100" y="84" width="24" height="100" rx="12" fill="rgba(255,255,255,0.08)" />
        {/* USB-C port */}
        <rect x="128" y="168" width="24" height="8" rx="3.5" fill="rgba(0,0,0,0.5)" stroke="rgba(255,255,255,0.18)" strokeWidth="0.6" />
        {/* Power pins (UK) */}
        <rect x="114" y="58" width="6" height="26" rx="1.5" fill={color === "#ffffff" ? "#9aa3b3" : "#cfd9e8"} />
        <rect x="160" y="58" width="6" height="26" rx="1.5" fill={color === "#ffffff" ? "#9aa3b3" : "#cfd9e8"} />
        <rect x="137" y="46" width="6" height="38" rx="1.5" fill={color === "#ffffff" ? "#9aa3b3" : "#cfd9e8"} />
        {/* Logo dot */}
        <circle cx="140" cy="130" r="4" fill="rgba(255,255,255,0.35)" />
      </g>
    </svg>
  );

  if (kind === "wireless") return (
    <svg viewBox="0 0 280 280" width="100%" height="100%">
      <ellipse cx="140" cy="232" rx="80" ry="8" fill="rgba(0,0,0,0.16)" />
      {/* Charging puck */}
      <g>
        <circle cx="140" cy="160" r="68" fill="#1a2942" />
        <circle cx="140" cy="160" r="62" fill="#0b1b2d" />
        {/* MagSafe ring */}
        <circle cx="140" cy="160" r="40" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
        <circle cx="140" cy="160" r="32" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        {/* Inner glow */}
        <circle cx="140" cy="160" r="22" fill="rgba(31, 106, 255, 0.32)" />
        {/* Bolt icon */}
        <path d="M138 148 L 132 162 L 140 162 L 138 174 L 148 158 L 140 158 L 142 148 Z" fill="#60a5fa" />
        {/* Highlight crescent */}
        <path d="M 88 142 Q 100 92 156 96" stroke="rgba(255,255,255,0.18)" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
      {/* Cable trailing off */}
      <path d="M205 178 Q 240 200 220 248" stroke="#1a2942" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  );

  if (kind === "car-charger") return (
    <svg viewBox="0 0 280 280" width="100%" height="100%">
      <ellipse cx="140" cy="252" rx="50" ry="6" fill="rgba(0,0,0,0.18)" />
      {/* Cylinder body */}
      <g>
        <rect x="118" y="60" width="44" height="160" rx="22" fill="#1a2942" />
        <rect x="118" y="60" width="14" height="160" rx="7" fill="rgba(255,255,255,0.08)" />
        {/* Top cap with USB ports */}
        <rect x="118" y="60" width="44" height="42" rx="22" fill="#0b1b2d" />
        <rect x="124" y="74" width="14" height="6" rx="1.5" fill="#1f6aff" />
        <rect x="142" y="74" width="14" height="6" rx="1.5" fill="#1f6aff" />
        {/* Bottom tip (car socket pin) */}
        <rect x="132" y="216" width="16" height="20" rx="3" fill="#9aa3b3" />
        <circle cx="140" cy="240" r="6" fill="#cfd9e8" />
        {/* LED indicator */}
        <circle cx="140" cy="140" r="4" fill="#6dd58c" />
        <circle cx="140" cy="140" r="8" fill="rgba(109, 213, 140, 0.25)" />
      </g>
    </svg>
  );

  if (kind === "cable") return (
    <svg viewBox="0 0 280 280" width="100%" height="100%">
      <ellipse cx="140" cy="252" rx="80" ry="5" fill="rgba(0,0,0,0.12)" />
      <g>
        {/* TOP connector — USB-A style */}
        <rect x="48" y="38" width="50" height="24" rx="4" fill={color} />
        <rect x="98" y="44" width="10" height="12" rx="1.5" fill={color} />
        <rect x="100" y="47" width="6" height="6" rx="0.5" fill="rgba(255,255,255,0.22)" />
        {/* Strain relief */}
        <rect x="40" y="58" width="14" height="14" rx="3" fill={color} />

        {/* CABLE — flowing S-curve */}
        <path
          d="M47 72 Q 10 130 90 170 Q 180 210 215 220"
          stroke={color}
          strokeWidth="13"
          fill="none"
          strokeLinecap="round"
        />
        {/* Braid texture */}
        <path
          d="M47 72 Q 10 130 90 170 Q 180 210 215 220"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="13"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="2.5 4"
        />

        {/* BOTTOM connector — USB-C style */}
        <rect x="208" y="208" width="14" height="14" rx="3" fill={color} />
        <rect x="218" y="212" width="26" height="14" rx="6" fill={color} />
        <rect x="232" y="216" width="8" height="6" rx="2" fill="rgba(255,255,255,0.22)" />
      </g>
    </svg>
  );

  return null;
};

window.PremiumProduct = PremiumProduct;
