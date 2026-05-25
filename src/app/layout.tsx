import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["400", "500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "The Phoneshop Lisburn | Fast Phone Repairs, Accessories & Refurbished Phones",
  description:
    "Family-run mobile phone shop on Antrim Street, Lisburn. Same-day screen, battery and charging port repairs, accessories, and refurbished phones.",
  applicationName: "The Phoneshop Lisburn",
};

export const viewport: Viewport = {
  themeColor: "#0b1b2d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plusJakartaSans.variable} ${instrumentSerif.variable} bg-white text-slate-950 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
