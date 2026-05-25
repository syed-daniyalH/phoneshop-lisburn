// ============================================================
// Phone illustrations — clean SVG, premium feel
// Used in hero + product cards as polished placeholders
// ============================================================

// Hero phone — large, detailed
const HeroPhone = () => (
  <svg viewBox="0 0 360 720" width="100%" height="100%" style={{ filter: "drop-shadow(0 40px 80px rgba(11, 27, 45, 0.18))" }}>
    <defs>
      <linearGradient id="phoneBody" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1a2942" />
        <stop offset="100%" stopColor="#0b1b2d" />
      </linearGradient>
      <linearGradient id="phoneScreen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0c1f3a" />
        <stop offset="50%" stopColor="#1a3a6e" />
        <stop offset="100%" stopColor="#0a1825" />
      </linearGradient>
      <linearGradient id="phoneShine" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
        <stop offset="40%" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
    </defs>
    {/* Phone body */}
    <rect x="20" y="20" width="320" height="680" rx="52" fill="url(#phoneBody)" />
    {/* Bezel inner */}
    <rect x="30" y="30" width="300" height="660" rx="44" fill="#000a16" />
    {/* Screen */}
    <rect x="40" y="40" width="280" height="640" rx="38" fill="url(#phoneScreen)" />
    {/* Dynamic island */}
    <rect x="148" y="58" width="64" height="22" rx="11" fill="#000" />
    {/* Shine */}
    <rect x="40" y="40" width="280" height="200" rx="38" fill="url(#phoneShine)" />

    {/* Status bar */}
    <text x="64" y="74" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="600" fill="#ffffff">9:41</text>
    <g transform="translate(284, 64)" fill="#ffffff">
      <rect x="0" y="2" width="3" height="8" rx="1" />
      <rect x="5" y="0" width="3" height="10" rx="1" />
      <rect x="10" y="-2" width="3" height="12" rx="1" />
      <rect x="18" y="0" width="14" height="9" rx="2" stroke="#ffffff" strokeWidth="1.2" fill="none" />
      <rect x="20" y="2" width="9" height="5" rx="1" />
    </g>

    {/* App UI mockup — a "diagnostics" screen */}
    <g transform="translate(60, 120)">
      <text fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="600" fill="rgba(255,255,255,0.5)" letterSpacing="2">DIAGNOSTICS</text>
      <text y="32" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="700" fill="#ffffff" letterSpacing="-0.5">iPhone 14 Pro</text>
      <text y="54" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="500" fill="rgba(255,255,255,0.6)">Health check complete</text>

      {/* Status cards */}
      <g transform="translate(0, 88)">
        <rect width="240" height="68" rx="14" fill="rgba(255,255,255,0.06)" />
        <circle cx="26" cy="34" r="14" fill="rgba(31, 106, 255, 0.18)" />
        <path d="M20 34l5 5 9-9" stroke="#60a5fa" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="54" y="30" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="600" fill="#ffffff">Battery Health</text>
        <text x="54" y="48" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fill="rgba(255,255,255,0.55)">82% — Replace recommended</text>
      </g>

      <g transform="translate(0, 168)">
        <rect width="240" height="68" rx="14" fill="rgba(255,255,255,0.06)" />
        <circle cx="26" cy="34" r="14" fill="rgba(240, 165, 0, 0.18)" />
        <path d="M26 26v10M26 41v0.5" stroke="#f0a500" strokeWidth="2.5" strokeLinecap="round" />
        <text x="54" y="30" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="600" fill="#ffffff">Screen</text>
        <text x="54" y="48" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fill="rgba(255,255,255,0.55)">Crack detected — top right</text>
      </g>

      <g transform="translate(0, 248)">
        <rect width="240" height="68" rx="14" fill="rgba(255,255,255,0.06)" />
        <circle cx="26" cy="34" r="14" fill="rgba(24, 168, 107, 0.18)" />
        <path d="M20 34l5 5 9-9" stroke="#6dd58c" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="54" y="30" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="600" fill="#ffffff">Charging Port</text>
        <text x="54" y="48" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fill="rgba(255,255,255,0.55)">All good</text>
      </g>

      {/* CTA */}
      <g transform="translate(0, 348)">
        <rect width="240" height="48" rx="24" fill="#1f6aff" />
        <text x="120" y="30" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="600" fill="#ffffff" textAnchor="middle">Start Repair — £79</text>
      </g>
    </g>

    {/* Side buttons */}
    <rect x="18" y="170" width="4" height="32" rx="2" fill="#0a1825" />
    <rect x="18" y="220" width="4" height="60" rx="2" fill="#0a1825" />
    <rect x="18" y="295" width="4" height="60" rx="2" fill="#0a1825" />
    <rect x="338" y="200" width="4" height="80" rx="2" fill="#0a1825" />
  </svg>
);

// Compact phone for product cards
const PhoneIllustration = ({ color = "#0b1b2d", screen = "#1f6aff", style = "modern" }) => (
  <svg viewBox="0 0 200 280" width="100%" height="100%">
    <rect x="40" y="20" width="120" height="240" rx="22" fill={color} />
    <rect x="46" y="26" width="108" height="228" rx="17" fill="#000a16" />
    <rect x="50" y="30" width="100" height="220" rx="14" fill={screen} opacity="0.92" />
    {style === "modern" && <rect x="86" y="36" width="28" height="8" rx="4" fill="#000" />}
    {style === "classic" && <circle cx="100" cy="244" r="8" stroke="#222" strokeWidth="1.5" fill="none" />}
    {/* Reflection */}
    <path d="M50 30 L150 30 L150 80 Q100 100 50 80 Z" fill="white" opacity="0.08" />
  </svg>
);

// Product visuals — simple, premium product silhouettes
const ProductVisual = ({ kind }) => {
  if (kind === "case") return (
    <svg viewBox="0 0 200 280" width="100%" height="100%">
      <rect x="40" y="20" width="120" height="240" rx="26" fill="#1a3a6e" />
      <rect x="48" y="28" width="104" height="224" rx="20" fill="#0c1f3a" />
      <circle cx="68" cy="56" r="14" fill="#0a1825" stroke="#1f6aff" strokeWidth="1" />
      <circle cx="68" cy="56" r="6" fill="#0a1825" />
      <circle cx="68" cy="56" r="2" fill="#60a5fa" />
      <circle cx="92" cy="56" r="10" fill="#0a1825" />
      <rect x="56" y="76" width="36" height="18" rx="6" fill="#0a1825" />
    </svg>
  );
  if (kind === "screen") return (
    <svg viewBox="0 0 200 280" width="100%" height="100%">
      <rect x="38" y="20" width="124" height="240" rx="14" fill="#e7eef9" />
      <rect x="42" y="24" width="116" height="232" rx="11" fill="#f7faff" />
      <rect x="42" y="24" width="116" height="232" rx="11" fill="url(#g)" opacity="0.3" />
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1f6aff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#1f6aff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="160" cy="40" r="14" fill="#1f6aff" />
      <path d="M155 40l4 4 7-7" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
  if (kind === "charger") return (
    <svg viewBox="0 0 200 280" width="100%" height="100%">
      <rect x="70" y="40" width="60" height="80" rx="14" fill="#ffffff" stroke="#d5d8e0" strokeWidth="1.5" />
      <rect x="92" y="22" width="6" height="20" rx="1.5" fill="#0b1b2d" />
      <rect x="102" y="22" width="6" height="20" rx="1.5" fill="#0b1b2d" />
      <circle cx="100" cy="80" r="6" fill="#0b1b2d" />
      <path d="M100 120 Q 80 160 120 200 Q 60 220 130 250" stroke="#0b1b2d" strokeWidth="6" fill="none" strokeLinecap="round" />
      <rect x="124" y="246" width="16" height="22" rx="3" fill="#0b1b2d" />
    </svg>
  );
  if (kind === "cable") return (
    <svg viewBox="0 0 200 280" width="100%" height="100%">
      <rect x="80" y="20" width="40" height="24" rx="4" fill="#0b1b2d" />
      <rect x="92" y="44" width="16" height="8" fill="#0b1b2d" />
      <path d="M100 52 Q 40 100 100 150 Q 160 200 100 240" stroke="#0b1b2d" strokeWidth="8" fill="none" strokeLinecap="round" />
      <rect x="92" y="234" width="16" height="8" fill="#0b1b2d" />
      <rect x="80" y="242" width="40" height="24" rx="4" fill="#0b1b2d" />
      <rect x="96" y="252" width="8" height="6" rx="1" fill="#1f6aff" />
    </svg>
  );
  if (kind === "earphone") return (
    <svg viewBox="0 0 200 280" width="100%" height="100%">
      <rect x="60" y="120" width="80" height="100" rx="20" fill="#ffffff" stroke="#d5d8e0" strokeWidth="1.5" />
      <rect x="65" y="125" width="70" height="40" rx="8" fill="#f4f5f8" />
      <ellipse cx="78" cy="80" rx="14" ry="22" fill="#ffffff" stroke="#d5d8e0" strokeWidth="1.5" />
      <rect x="74" y="98" width="8" height="36" fill="#ffffff" stroke="#d5d8e0" strokeWidth="1.5" />
      <ellipse cx="122" cy="80" rx="14" ry="22" fill="#ffffff" stroke="#d5d8e0" strokeWidth="1.5" />
      <rect x="118" y="98" width="8" height="36" fill="#ffffff" stroke="#d5d8e0" strokeWidth="1.5" />
    </svg>
  );
  if (kind === "phone-blue") return <PhoneIllustration color="#1a3a6e" screen="#1f6aff" />;
  if (kind === "phone-silver") return <PhoneIllustration color="#c5cbd6" screen="#e7eef9" />;
  if (kind === "phone-gold") return <PhoneIllustration color="#d4b896" screen="#f0e6d6" />;
  if (kind === "phone-black") return <PhoneIllustration color="#0b1b2d" screen="#1a2942" />;
  if (kind === "phone-green") return <PhoneIllustration color="#1f4d3d" screen="#2a6b5a" />;
  if (kind === "phone-purple") return <PhoneIllustration color="#3a2a5a" screen="#5a4a8a" />;
  return null;
};

// Before / After visuals — cracked vs pristine screen
const CrackedScreen = ({ cracked = true }) => (
  <svg viewBox="0 0 300 400" width="100%" height="100%">
    <defs>
      <linearGradient id="cs-screen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1a3a6e" />
        <stop offset="100%" stopColor="#0a1825" />
      </linearGradient>
      <linearGradient id="cs-clean" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2563eb" />
        <stop offset="100%" stopColor="#1a3a6e" />
      </linearGradient>
    </defs>
    <rect x="50" y="20" width="200" height="360" rx="36" fill="#0b1b2d" />
    <rect x="58" y="28" width="184" height="344" rx="29" fill="#000a16" />
    <rect x="62" y="32" width="176" height="336" rx="25" fill={cracked ? "url(#cs-screen)" : "url(#cs-clean)"} />
    <rect x="128" y="46" width="44" height="14" rx="7" fill="#000" />

    {cracked && (
      <g stroke="#ffffff" strokeWidth="1" fill="none" opacity="0.92">
        {/* Impact point */}
        <circle cx="180" cy="120" r="22" fill="rgba(255,255,255,0.12)" stroke="none" />
        <circle cx="180" cy="120" r="3" fill="#ffffff" />
        {/* Radiating cracks */}
        <path d="M180 120 L240 70 M180 120 L260 130 M180 120 L240 200 M180 120 L150 220 M180 120 L80 100 M180 120 L120 40 M180 120 L100 180 M180 120 L180 40" strokeWidth="1.2" />
        {/* Secondary fractures */}
        <path d="M210 90 L 250 50 M 210 90 L 230 130 M 150 150 L 100 200 M 150 150 L 130 110 M 200 170 L 230 220" strokeWidth="0.8" opacity="0.7" />
        {/* Tiny shards */}
        <path d="M170 130 L 160 145 L 175 140 Z M 200 130 L 215 138 L 205 148 Z M 195 100 L 210 105 L 200 115 Z" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.5)" strokeWidth="0.5" />
        {/* Edge chip */}
        <path d="M238 60 L 250 80 L 235 75 Z" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.6)" />
      </g>
    )}

    {!cracked && (
      <>
        {/* Pristine reflection */}
        <path d="M62 32 L238 32 L238 140 Q 150 170 62 140 Z" fill="white" opacity="0.1" />
        {/* App icons */}
        <g transform="translate(0,0)">
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={80 + col * 36}
                y={200 + row * 36}
                width="28"
                height="28"
                rx="7"
                fill="rgba(255,255,255,0.12)"
              />
            ))
          )}
        </g>
        <text x="150" y="100" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="32" fontWeight="700" fill="white" textAnchor="middle" opacity="0.9">9:41</text>
        <text x="150" y="130" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="500" fill="white" textAnchor="middle" opacity="0.6">Monday, 17 March</text>
      </>
    )}
  </svg>
);

// Phone with bulging / dead battery indicator
const BatteryIssue = ({ bad = true }) => (
  <svg viewBox="0 0 300 400" width="100%" height="100%">
    <rect x="50" y="20" width="200" height="360" rx="36" fill="#0b1b2d" />
    <rect x="62" y="32" width="176" height="336" rx="25" fill={bad ? "#0a1825" : "#1f6aff"} />
    <rect x="128" y="46" width="44" height="14" rx="7" fill="#000" />
    {bad ? (
      <>
        {/* Battery low warning */}
        <g transform="translate(150, 180)">
          <rect x="-40" y="-20" width="80" height="40" rx="5" fill="none" stroke="#e0444b" strokeWidth="2" />
          <rect x="40" y="-10" width="6" height="20" rx="1" fill="#e0444b" />
          <rect x="-36" y="-16" width="14" height="32" fill="#e0444b" />
        </g>
        <text x="150" y="250" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="36" fontWeight="700" fill="#e0444b" textAnchor="middle">12%</text>
        <text x="150" y="280" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fill="rgba(255,255,255,0.5)" textAnchor="middle">Battery Health: 64%</text>
      </>
    ) : (
      <>
        <g transform="translate(150, 180)">
          <rect x="-40" y="-20" width="80" height="40" rx="5" fill="none" stroke="#6dd58c" strokeWidth="2" />
          <rect x="40" y="-10" width="6" height="20" rx="1" fill="#6dd58c" />
          <rect x="-36" y="-16" width="72" height="32" fill="#6dd58c" />
        </g>
        <text x="150" y="250" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="36" fontWeight="700" fill="#ffffff" textAnchor="middle">100%</text>
        <text x="150" y="280" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fill="rgba(255,255,255,0.6)" textAnchor="middle">Battery Health: 100%</text>
      </>
    )}
  </svg>
);

window.HeroPhone = HeroPhone;
window.PhoneIllustration = PhoneIllustration;
window.ProductVisual = ProductVisual;
window.CrackedScreen = CrackedScreen;
window.BatteryIssue = BatteryIssue;
