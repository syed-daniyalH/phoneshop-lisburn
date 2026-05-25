type PremiumProductKind =
  | "case"
  | "screen"
  | "charger"
  | "wireless"
  | "car-charger"
  | "cable";

const sanitizeId = (value: string) => value.replace(/[^a-z0-9_-]/gi, "");

export function HeroPhone() {
  return (
    <svg
      viewBox="0 0 360 720"
      width="100%"
      height="100%"
      style={{ filter: "drop-shadow(0 40px 80px rgba(11, 27, 45, 0.18))" }}
    >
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
      <rect x="20" y="20" width="320" height="680" rx="52" fill="url(#phoneBody)" />
      <rect x="30" y="30" width="300" height="660" rx="44" fill="#000a16" />
      <rect x="40" y="40" width="280" height="640" rx="38" fill="url(#phoneScreen)" />
      <rect x="148" y="58" width="64" height="22" rx="11" fill="#000" />
      <rect x="40" y="40" width="280" height="200" rx="38" fill="url(#phoneShine)" />
      <text x="64" y="74" fontFamily="var(--sans)" fontSize="13" fontWeight="600" fill="#ffffff">
        9:41
      </text>
      <g transform="translate(284, 64)" fill="#ffffff">
        <rect x="0" y="2" width="3" height="8" rx="1" />
        <rect x="5" y="0" width="3" height="10" rx="1" />
        <rect x="10" y="-2" width="3" height="12" rx="1" />
        <rect x="18" y="0" width="14" height="9" rx="2" stroke="#ffffff" strokeWidth="1.2" fill="none" />
        <rect x="20" y="2" width="9" height="5" rx="1" />
      </g>
      <g transform="translate(60, 120)">
        <text fontFamily="var(--sans)" fontSize="11" fontWeight="600" fill="rgba(255,255,255,0.5)" letterSpacing="2">
          DIAGNOSTICS
        </text>
        <text y="32" fontFamily="var(--sans)" fontSize="22" fontWeight="700" fill="#ffffff" letterSpacing="-0.5">
          iPhone 14 Pro
        </text>
        <text y="54" fontFamily="var(--sans)" fontSize="13" fontWeight="500" fill="rgba(255,255,255,0.6)">
          Health check complete
        </text>
        <g transform="translate(0, 88)">
          <rect width="240" height="68" rx="14" fill="rgba(255,255,255,0.06)" />
          <circle cx="26" cy="34" r="14" fill="rgba(31, 106, 255, 0.18)" />
          <path d="M20 34l5 5 9-9" stroke="#60a5fa" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="54" y="30" fontFamily="var(--sans)" fontSize="13" fontWeight="600" fill="#ffffff">
            Battery Health
          </text>
          <text x="54" y="48" fontFamily="var(--sans)" fontSize="12" fill="rgba(255,255,255,0.55)">
            82% - Replace recommended
          </text>
        </g>
        <g transform="translate(0, 168)">
          <rect width="240" height="68" rx="14" fill="rgba(255,255,255,0.06)" />
          <circle cx="26" cy="34" r="14" fill="rgba(240, 165, 0, 0.18)" />
          <path d="M26 26v10M26 41v0.5" stroke="#f0a500" strokeWidth="2.5" strokeLinecap="round" />
          <text x="54" y="30" fontFamily="var(--sans)" fontSize="13" fontWeight="600" fill="#ffffff">
            Screen
          </text>
          <text x="54" y="48" fontFamily="var(--sans)" fontSize="12" fill="rgba(255,255,255,0.55)">
            Crack detected - top right
          </text>
        </g>
        <g transform="translate(0, 248)">
          <rect width="240" height="68" rx="14" fill="rgba(255,255,255,0.06)" />
          <circle cx="26" cy="34" r="14" fill="rgba(24, 168, 107, 0.18)" />
          <path d="M20 34l5 5 9-9" stroke="#6dd58c" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="54" y="30" fontFamily="var(--sans)" fontSize="13" fontWeight="600" fill="#ffffff">
            Charging Port
          </text>
          <text x="54" y="48" fontFamily="var(--sans)" fontSize="12" fill="rgba(255,255,255,0.55)">
            All good
          </text>
        </g>
        <g transform="translate(0, 348)">
          <rect width="240" height="48" rx="24" fill="#1f6aff" />
          <text x="120" y="30" fontFamily="var(--sans)" fontSize="14" fontWeight="600" fill="#ffffff" textAnchor="middle">
            Start Repair - £79
          </text>
        </g>
      </g>
      <rect x="18" y="170" width="4" height="32" rx="2" fill="#0a1825" />
      <rect x="18" y="220" width="4" height="60" rx="2" fill="#0a1825" />
      <rect x="18" y="295" width="4" height="60" rx="2" fill="#0a1825" />
      <rect x="338" y="200" width="4" height="80" rx="2" fill="#0a1825" />
    </svg>
  );
}

export function PremiumProduct({
  kind,
  color = "#0b1b2d",
}: {
  kind: PremiumProductKind;
  color?: string;
}) {
  const safeColor = sanitizeId(color);

  if (kind === "case") {
    return (
      <svg viewBox="0 0 280 280" width="100%" height="100%">
        <defs>
          <linearGradient id={`case-${safeColor}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.92" />
            <stop offset="100%" stopColor={color} />
          </linearGradient>
        </defs>
        <ellipse cx="140" cy="252" rx="80" ry="6" fill="rgba(0,0,0,0.18)" />
        <g transform="rotate(-8 140 140)">
          <rect x="92" y="36" width="96" height="200" rx="22" fill={`url(#case-${safeColor})`} />
          <rect x="106" y="50" width="42" height="48" rx="12" fill="rgba(0,0,0,0.35)" />
          <circle cx="120" cy="68" r="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />
          <circle cx="120" cy="68" r="3" fill="rgba(255,255,255,0.1)" />
          <circle cx="140" cy="68" r="6" fill="rgba(0,0,0,0.6)" />
          <circle cx="130" cy="86" r="5" fill="rgba(0,0,0,0.5)" />
          <circle cx="140" cy="140" r="34" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeDasharray="2 3" />
          <rect x="92" y="36" width="14" height="200" rx="6" fill="rgba(255,255,255,0.07)" />
          <rect x="118" y="222" width="44" height="6" rx="3" fill="rgba(0,0,0,0.4)" />
        </g>
      </svg>
    );
  }

  if (kind === "screen") {
    return (
      <svg viewBox="0 0 280 280" width="100%" height="100%">
        <defs>
          <linearGradient id={`scr-${safeColor}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>
        <ellipse cx="140" cy="252" rx="80" ry="6" fill="rgba(0,0,0,0.15)" />
        <g transform="rotate(-6 140 140)">
          <rect x="84" y="32" width="112" height="216" rx="20" fill={color} />
          <rect x="89" y="37" width="102" height="206" rx="16" fill="#000a16" />
          <rect x="78" y="26" width="124" height="232" rx="22" fill={`url(#scr-${safeColor})`} stroke="rgba(31,106,255,0.5)" strokeWidth="1.2" opacity="0.92" />
          <path d="M82 30 L200 30 L200 100 Q140 130 82 110 Z" fill="rgba(255,255,255,0.35)" />
          <circle cx="208" cy="40" r="18" fill="#1f6aff" />
          <path d="M200 40 l 5 5 l 10 -10" stroke="white" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="124" y="48" width="32" height="8" rx="4" fill="#000" />
        </g>
      </svg>
    );
  }

  if (kind === "charger") {
    return (
      <svg viewBox="0 0 280 280" width="100%" height="100%">
        <defs>
          <linearGradient id={`chg-${safeColor}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.95" />
            <stop offset="100%" stopColor={color} />
          </linearGradient>
        </defs>
        <ellipse cx="140" cy="252" rx="60" ry="6" fill="rgba(0,0,0,0.18)" />
        <rect x="100" y="84" width="80" height="100" rx="18" fill={`url(#chg-${safeColor})`} />
        <rect x="100" y="84" width="24" height="100" rx="12" fill="rgba(255,255,255,0.08)" />
        <rect x="128" y="168" width="24" height="8" rx="3.5" fill="rgba(0,0,0,0.5)" stroke="rgba(255,255,255,0.18)" strokeWidth="0.6" />
        <rect x="114" y="58" width="6" height="26" rx="1.5" fill={color === "#ffffff" ? "#9aa3b3" : "#cfd9e8"} />
        <rect x="160" y="58" width="6" height="26" rx="1.5" fill={color === "#ffffff" ? "#9aa3b3" : "#cfd9e8"} />
        <rect x="137" y="46" width="6" height="38" rx="1.5" fill={color === "#ffffff" ? "#9aa3b3" : "#cfd9e8"} />
        <circle cx="140" cy="130" r="4" fill="rgba(255,255,255,0.35)" />
      </svg>
    );
  }

  if (kind === "wireless") {
    return (
      <svg viewBox="0 0 280 280" width="100%" height="100%">
        <ellipse cx="140" cy="232" rx="80" ry="8" fill="rgba(0,0,0,0.16)" />
        <circle cx="140" cy="160" r="68" fill="#1a2942" />
        <circle cx="140" cy="160" r="62" fill="#0b1b2d" />
        <circle cx="140" cy="160" r="40" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
        <circle cx="140" cy="160" r="32" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <circle cx="140" cy="160" r="22" fill="rgba(31, 106, 255, 0.32)" />
        <path d="M138 148 L132 162 L140 162 L138 174 L148 158 L140 158 L142 148 Z" fill="#60a5fa" />
        <path d="M88 142 Q100 92 156 96" stroke="rgba(255,255,255,0.18)" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M205 178 Q240 200 220 248" stroke="#1a2942" strokeWidth="6" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "car-charger") {
    return (
      <svg viewBox="0 0 280 280" width="100%" height="100%">
        <ellipse cx="140" cy="252" rx="50" ry="6" fill="rgba(0,0,0,0.18)" />
        <rect x="118" y="60" width="44" height="160" rx="22" fill="#1a2942" />
        <rect x="118" y="60" width="14" height="160" rx="7" fill="rgba(255,255,255,0.08)" />
        <rect x="118" y="60" width="44" height="42" rx="22" fill="#0b1b2d" />
        <rect x="124" y="74" width="14" height="6" rx="1.5" fill="#1f6aff" />
        <rect x="142" y="74" width="14" height="6" rx="1.5" fill="#1f6aff" />
        <rect x="132" y="216" width="16" height="20" rx="3" fill="#9aa3b3" />
        <circle cx="140" cy="240" r="6" fill="#cfd9e8" />
        <circle cx="140" cy="140" r="4" fill="#6dd58c" />
        <circle cx="140" cy="140" r="8" fill="rgba(109, 213, 140, 0.25)" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 280" width="100%" height="100%">
      <ellipse cx="140" cy="252" rx="80" ry="5" fill="rgba(0,0,0,0.12)" />
      <rect x="48" y="38" width="50" height="24" rx="4" fill={color} />
      <rect x="98" y="44" width="10" height="12" rx="1.5" fill={color} />
      <rect x="100" y="47" width="6" height="6" rx="0.5" fill="rgba(255,255,255,0.22)" />
      <rect x="40" y="58" width="14" height="14" rx="3" fill={color} />
      <path d="M47 72 Q10 130 90 170 Q180 210 215 220" stroke={color} strokeWidth="13" fill="none" strokeLinecap="round" />
      <path d="M47 72 Q10 130 90 170 Q180 210 215 220" stroke="rgba(255,255,255,0.14)" strokeWidth="13" fill="none" strokeLinecap="round" strokeDasharray="2.5 4" />
      <rect x="208" y="208" width="14" height="14" rx="3" fill={color} />
      <rect x="218" y="212" width="26" height="14" rx="6" fill={color} />
      <rect x="232" y="216" width="8" height="6" rx="2" fill="rgba(255,255,255,0.22)" />
    </svg>
  );
}

export function CrackedScreen({ cracked = true }: { cracked?: boolean }) {
  return (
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
      {cracked ? (
        <g stroke="#ffffff" strokeWidth="1" fill="none" opacity="0.92">
          <circle cx="180" cy="120" r="22" fill="rgba(255,255,255,0.12)" stroke="none" />
          <circle cx="180" cy="120" r="3" fill="#ffffff" />
          <path d="M180 120 L240 70 M180 120 L260 130 M180 120 L240 200 M180 120 L150 220 M180 120 L80 100 M180 120 L120 40 M180 120 L100 180 M180 120 L180 40" strokeWidth="1.2" />
          <path d="M210 90 L250 50 M210 90 L230 130 M150 150 L100 200 M150 150 L130 110 M200 170 L230 220" strokeWidth="0.8" opacity="0.7" />
          <path d="M170 130 L160 145 L175 140 Z M200 130 L215 138 L205 148 Z M195 100 L210 105 L200 115 Z" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.5)" strokeWidth="0.5" />
          <path d="M238 60 L250 80 L235 75 Z" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.6)" />
        </g>
      ) : (
        <>
          <path d="M62 32 L238 32 L238 140 Q150 170 62 140 Z" fill="white" opacity="0.1" />
          <g>
            {Array.from({ length: 4 }).map((_, row) =>
              Array.from({ length: 4 }).map((__, col) => (
                <rect
                  key={`${row}-${col}`}
                  x={80 + col * 36}
                  y={200 + row * 36}
                  width="28"
                  height="28"
                  rx="7"
                  fill="rgba(255,255,255,0.12)"
                />
              )),
            )}
          </g>
          <text x="150" y="100" fontFamily="var(--sans)" fontSize="32" fontWeight="700" fill="white" textAnchor="middle" opacity="0.9">
            9:41
          </text>
          <text x="150" y="130" fontFamily="var(--sans)" fontSize="11" fontWeight="500" fill="white" textAnchor="middle" opacity="0.6">
            Monday, 17 March
          </text>
        </>
      )}
    </svg>
  );
}

export function BatteryIssue({ bad = true }: { bad?: boolean }) {
  return (
    <svg viewBox="0 0 300 400" width="100%" height="100%">
      <rect x="50" y="20" width="200" height="360" rx="36" fill="#0b1b2d" />
      <rect x="62" y="32" width="176" height="336" rx="25" fill={bad ? "#0a1825" : "#1f6aff"} />
      <rect x="128" y="46" width="44" height="14" rx="7" fill="#000" />
      {bad ? (
        <>
          <g transform="translate(150, 180)">
            <rect x="-40" y="-20" width="80" height="40" rx="5" fill="none" stroke="#e0444b" strokeWidth="2" />
            <rect x="40" y="-10" width="6" height="20" rx="1" fill="#e0444b" />
            <rect x="-36" y="-16" width="14" height="32" fill="#e0444b" />
          </g>
          <text x="150" y="250" fontFamily="var(--sans)" fontSize="36" fontWeight="700" fill="#e0444b" textAnchor="middle">
            12%
          </text>
          <text x="150" y="280" fontFamily="var(--sans)" fontSize="12" fill="rgba(255,255,255,0.5)" textAnchor="middle">
            Battery Health: 64%
          </text>
        </>
      ) : (
        <>
          <g transform="translate(150, 180)">
            <rect x="-40" y="-20" width="80" height="40" rx="5" fill="none" stroke="#6dd58c" strokeWidth="2" />
            <rect x="40" y="-10" width="6" height="20" rx="1" fill="#6dd58c" />
            <rect x="-36" y="-16" width="72" height="32" fill="#6dd58c" />
          </g>
          <text x="150" y="250" fontFamily="var(--sans)" fontSize="36" fontWeight="700" fill="#ffffff" textAnchor="middle">
            100%
          </text>
          <text x="150" y="280" fontFamily="var(--sans)" fontSize="12" fill="rgba(255,255,255,0.6)" textAnchor="middle">
            Battery Health: 100%
          </text>
        </>
      )}
    </svg>
  );
}
