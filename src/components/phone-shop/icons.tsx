import type { ReactNode, SVGProps } from "react";

type IconName =
  | "phone"
  | "chat"
  | "whatsapp"
  | "arrow"
  | "arrowRight"
  | "check"
  | "close"
  | "menu"
  | "plus"
  | "minus"
  | "mapPin"
  | "clock"
  | "star"
  | "starFilled"
  | "shield"
  | "bolt"
  | "sparkle"
  | "battery"
  | "screen"
  | "plug"
  | "lock"
  | "headphones"
  | "cart"
  | "user"
  | "truck"
  | "award"
  | "heart"
  | "coins"
  | "case"
  | "cable"
  | "charger"
  | "arrowSlider"
  | "info"
  | "fb"
  | "ig"
  | "tt"
  | "google"
  | "directions"
  | "fast"
  | "quote";

type IconProps = Omit<SVGProps<SVGSVGElement>, "name" | "stroke"> & {
  name: IconName;
  size?: number;
  stroke?: number;
};

export function Icon({ name, size = 18, stroke = 1.6, ...props }: IconProps) {
  const shared = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    ...props,
  };

  const paths: Record<IconName, ReactNode> = {
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z" />
    ),
    chat: (
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    ),
    whatsapp: (
      <>
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </>
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
    check: <path d="M20 6 9 17l-5-5" />,
    close: <path d="M18 6 6 18M6 6l12 12" />,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    mapPin: (
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    star: <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />,
    starFilled: (
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        fill="currentColor"
      />
    ),
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    bolt: <path d="M13 2 3 14h8l-1 8 10-12h-8l1-8z" />,
    sparkle: <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />,
    battery: (
      <>
        <rect x="2" y="7" width="18" height="10" rx="2" />
        <path d="M22 11v2" />
        <path d="M6 10v4M9 10v4M12 10v4" />
      </>
    ),
    screen: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M11 18h2" />
        <path d="M9 6h6" />
      </>
    ),
    plug: <path d="M9 7V3M15 7V3M6 7h12v5a6 6 0 0 1-12 0V7zM12 18v4" />,
    lock: (
      <>
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </>
    ),
    headphones: (
      <path d="M3 18v-4a9 9 0 0 1 18 0v4M3 18a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2v2zM21 18a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2v2z" />
    ),
    cart: (
      <path d="M3 3h2l2.4 12.3a2 2 0 0 0 2 1.7h8.7a2 2 0 0 0 2-1.6L23 6H6M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM18 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
    ),
    user: <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />,
    truck: (
      <>
        <path d="M1 3h15v13H1zM16 8h5l3 4v4h-8" />
        <circle cx="6" cy="20" r="2" />
        <circle cx="18" cy="20" r="2" />
      </>
    ),
    award: (
      <>
        <circle cx="12" cy="9" r="6" />
        <path d="M8.21 13.89 7 22l5-3 5 3-1.21-8.11" />
      </>
    ),
    heart: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />,
    coins: (
      <>
        <circle cx="8" cy="8" r="6" />
        <path d="M18.09 10.37A6 6 0 1 1 10.34 18M7 6h1v4M16.71 13.88l.71.71-2.83 2.83" />
      </>
    ),
    case: (
      <>
        <rect x="7" y="2" width="10" height="20" rx="2.5" />
        <circle cx="15" cy="6" r="0.8" fill="currentColor" />
      </>
    ),
    cable: <path d="M4 4l4 4M20 20l-4-4M8 12a4 4 0 0 0 4 4l4-4a4 4 0 0 0-4-4l-4 4z" />,
    charger: <path d="M14 4h-4l-2 4h8l-2-4zM10 8v3l2 2 2-2V8M12 13v8" />,
    arrowSlider: <path d="M9 4l-5 8 5 8M15 4l5 8-5 8" />,
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v.01M11 12h1v5h1" />
      </>
    ),
    fb: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
    ig: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </>
    ),
    tt: <path d="M9 12v6a3 3 0 1 0 3-3V3a5 5 0 0 0 5 5" />,
    google: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8.5 12.5h7M12 9v6.5" />
      </>
    ),
    directions: <path d="m21.71 11.29-9-9a1 1 0 0 0-1.42 0l-9 9a1 1 0 0 0 0 1.42l9 9a1 1 0 0 0 1.42 0l9-9a1 1 0 0 0 0-1.42zM14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5z" />,
    fast: <path d="M13 2 3 14h8l-1 8 10-12h-8l1-8z" />,
    quote: <path d="M3 21c0-4 1-7 6-9v3c-2 1-3 3-3 4M11 21c0-4 1-7 6-9v3c-2 1-3 3-3 4" />,
  };

  return <svg {...shared}>{paths[name]}</svg>;
}

type BrandName = "Apple" | "Samsung" | "Huawei" | "Xiaomi" | "Pixel" | "OnePlus";

export function BrandMark({ name }: { name: BrandName }) {
  const styles: Record<
    BrandName,
    { font: number; letter: string; size: number; upper?: boolean }
  > = {
    Apple: { font: 600, letter: "-0.04em", size: 22 },
    Samsung: { font: 700, letter: "-0.025em", size: 18 },
    Huawei: { font: 700, letter: "0.04em", size: 16, upper: true },
    Xiaomi: { font: 600, letter: "-0.02em", size: 19 },
    Pixel: { font: 500, letter: "-0.01em", size: 18 },
    OnePlus: { font: 600, letter: "-0.02em", size: 18 },
  };

  const style = styles[name];

  return (
    <span
      className="brand-cell-name"
      style={{
        fontWeight: style.font,
        letterSpacing: style.letter,
        fontSize: style.size,
        textTransform: style.upper ? "uppercase" : "none",
      }}
    >
      {name === "Pixel" ? "Google Pixel" : name}
    </span>
  );
}
