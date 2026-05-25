export const shopName = "The Phoneshop Lisburn";
export const shopPhoneDisplay = "07599 877667";
export const shopPhoneIntl = "447599877667";
export const shopPhoneHref = "tel:07599877667";
export const whatsappLink = `https://wa.me/${shopPhoneIntl}`;
export const mapsLink = "https://maps.google.com/?q=Antrim+Street+Lisburn";
export const shopAddress = "Antrim Street, Lisburn, BT28, Northern Ireland";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Repairs", href: "#repairs" },
  { label: "Phones & Accessories", href: "#products" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const services = [
  {
    icon: "screen",
    title: "Screen Replacement",
    desc: "Cracked or unresponsive displays replaced with quality parts - most models done the same day.",
    price: "from £39",
  },
  {
    icon: "battery",
    title: "Battery Replacement",
    desc: "Phone dying by lunchtime? A fresh battery brings it back to a full day's use.",
    price: "from £29",
  },
  {
    icon: "plug",
    title: "Charging Port Repair",
    desc: "Wobbly cable, slow charging or not charging at all? We clean, fix or replace the port.",
    price: "from £25",
  },
  {
    icon: "lock",
    title: "Phone Unlocking",
    desc: "Network unlocks for most makes and models. Bring it in or pop in for a quick check.",
    price: "from £15",
  },
  {
    icon: "headphones",
    title: "Phone Accessories",
    desc: "Cases, screen protectors, chargers, cables and earphones - picked to actually last.",
    price: "in store",
  },
  {
    icon: "case",
    title: "New & Refurbished Phones",
    desc: "Carefully checked handsets at honest prices. Each one tested before it leaves the shop.",
    price: "from £89",
  },
] as const;

export const stats = [
  { num: "2,400", suffix: "+", label: "Repairs completed", sub: "Since 2017" },
  { num: "30", suffix: "min", label: "Average screen repair", sub: "While you wait" },
  { num: "4.9", suffix: "/5", label: "Google rating", sub: "238 reviews" },
  { num: "90", suffix: "days", label: "Warranty on every repair", sub: "In writing" },
] as const;

export const steps = [
  {
    n: "01",
    icon: "chat",
    title: "Get in touch",
    desc: "Send a quick message, call, or drop in. Tell us the model and the issue.",
    time: "2 minutes",
  },
  {
    n: "02",
    icon: "info",
    title: "Free diagnosis",
    desc: "We'll check the phone, confirm the fault and give you a fixed price upfront.",
    time: "Same day",
  },
  {
    n: "03",
    icon: "bolt",
    title: "We fix it",
    desc: "Most repairs done in 30-60 minutes while you wait, with quality replacement parts.",
    time: "30-60 min",
  },
  {
    n: "04",
    icon: "check",
    title: "Pick up & 90-day warranty",
    desc: "We test it with you before you leave. Any issues - bring it back, no quibbles.",
    time: "Guaranteed",
  },
] as const;

export const prices = [
  {
    icon: "screen",
    name: "Screen Replacement",
    sub: "OEM-quality display + fitting",
    apple: "£89",
    samsung: "£99",
    other: "£59",
    time: "30-60 min",
  },
  {
    icon: "battery",
    name: "Battery Replacement",
    sub: "Genuine-spec cell + health calibration",
    apple: "£49",
    samsung: "£55",
    other: "£35",
    time: "30 min",
  },
  {
    icon: "plug",
    name: "Charging Port Repair",
    sub: "Clean, repair or full port replacement",
    apple: "£45",
    samsung: "£49",
    other: "£35",
    time: "45 min",
  },
  {
    icon: "headphones",
    name: "Speaker / Microphone",
    sub: "Earpiece, loudspeaker or mic module",
    apple: "£39",
    samsung: "£45",
    other: "£29",
    time: "45 min",
  },
  {
    icon: "lock",
    name: "Network Unlock",
    sub: "Free your phone for any UK network",
    apple: "from £15",
    samsung: "from £15",
    other: "from £10",
    time: "Same day",
  },
  {
    icon: "sparkle",
    name: "Water Damage Diagnosis",
    sub: "Inspection, clean & recovery attempt",
    apple: "from £35",
    samsung: "from £35",
    other: "from £30",
    time: "24-48 hr",
  },
] as const;

export const categories = [
  "Cases",
  "Screen Protectors",
  "Chargers",
  "Cables",
  "Earphones",
  "Refurbished Phones",
] as const;

const unsplash = (id: string, width = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${width}&q=80&auto=format&fit=crop`;

export type Product = {
  badge?: string;
  brand: string;
  cat: (typeof categories)[number];
  img?: string;
  name: string;
  price: string;
  refurb?: boolean;
  stock: "In stock" | "Low stock";
  svg?: "case" | "screen" | "charger" | "wireless" | "car-charger" | "cable";
  svgBg?: string;
  svgColor?: string;
  was?: string;
};

export const products: Product[] = [
  {
    cat: "Cases",
    brand: "Silicone",
    name: "MagSafe Case - Midnight",
    price: "£18",
    was: "£24",
    img: unsplash("1601593346740-925612772716"),
    badge: "Bestseller",
    stock: "In stock",
  },
  {
    cat: "Cases",
    brand: "Clear",
    name: "Shockproof Case - Crystal",
    price: "£14",
    svg: "case",
    svgBg: "linear-gradient(135deg,#f4f5f8 0%,#dde3ee 100%)",
    stock: "In stock",
  },
  {
    cat: "Cases",
    brand: "Leather",
    name: "Slim Wallet Case",
    price: "£22",
    svg: "case",
    svgBg: "linear-gradient(135deg,#f7f1ea 0%,#e3d4c2 100%)",
    svgColor: "#4a3422",
    stock: "Low stock",
  },
  {
    cat: "Cases",
    brand: "Rugged",
    name: "Heavy-Duty Armour",
    price: "£26",
    svg: "case",
    svgBg: "linear-gradient(135deg,#e7e9ee 0%,#9aa3b3 100%)",
    svgColor: "#0b1b2d",
    stock: "In stock",
  },
  {
    cat: "Screen Protectors",
    brand: "Tempered Glass",
    name: "9H Glass Protector",
    price: "£8",
    was: "£12",
    svg: "screen",
    svgBg: "linear-gradient(135deg,#eef3fb 0%,#cfd9e8 100%)",
    badge: "2 for £14",
    stock: "In stock",
  },
  {
    cat: "Screen Protectors",
    brand: "Privacy",
    name: "Privacy Glass Shield",
    price: "£14",
    svg: "screen",
    svgBg: "linear-gradient(135deg,#e8eaef 0%,#3a4456 100%)",
    svgColor: "#0b1b2d",
    stock: "In stock",
  },
  {
    cat: "Screen Protectors",
    brand: "Hydrogel",
    name: "Hydrogel Film - Curved",
    price: "£10",
    svg: "screen",
    svgBg: "linear-gradient(135deg,#f0f5ff 0%,#bcd0ff 100%)",
    stock: "In stock",
  },
  {
    cat: "Screen Protectors",
    brand: "Premium",
    name: "Full Coverage Glass",
    price: "£12",
    svg: "screen",
    svgBg: "linear-gradient(135deg,#f4f5f8 0%,#a8b1c4 100%)",
    stock: "In stock",
  },
  {
    cat: "Chargers",
    brand: "20W USB-C",
    name: "Fast Wall Charger",
    price: "£15",
    svg: "charger",
    svgBg: "linear-gradient(135deg,#f4f5f8 0%,#dde3ee 100%)",
    stock: "In stock",
  },
  {
    cat: "Chargers",
    brand: "MagSafe",
    name: "Wireless Charging Pad",
    price: "£24",
    svg: "wireless",
    svgBg: "linear-gradient(135deg,#eef2fb 0%,#c9d4ea 100%)",
    badge: "New",
    stock: "In stock",
  },
  {
    cat: "Chargers",
    brand: "Dual Port",
    name: "65W GaN Charger",
    price: "£34",
    svg: "charger",
    svgBg: "linear-gradient(135deg,#eaeef6 0%,#0b1b2d 100%)",
    svgColor: "#ffffff",
    stock: "In stock",
  },
  {
    cat: "Chargers",
    brand: "Car",
    name: "Dual USB Car Charger",
    price: "£12",
    svg: "car-charger",
    svgBg: "linear-gradient(135deg,#f4f5f8 0%,#c8cfd9 100%)",
    stock: "In stock",
  },
  {
    cat: "Cables",
    brand: "USB-C",
    name: "Braided USB-C 2m",
    price: "£9",
    svg: "cable",
    svgBg: "linear-gradient(135deg,#eef2fb 0%,#cfd9e8 100%)",
    svgColor: "#0b1b2d",
    stock: "In stock",
  },
  {
    cat: "Cables",
    brand: "Lightning",
    name: "MFi Lightning Cable 1m",
    price: "£12",
    svg: "cable",
    svgBg: "linear-gradient(135deg,#f4f5f8 0%,#e7e9ee 100%)",
    svgColor: "#ffffff",
    stock: "In stock",
  },
  {
    cat: "Cables",
    brand: "USB-C to C",
    name: "100W Fast Charge Cable",
    price: "£15",
    svg: "cable",
    svgBg: "linear-gradient(135deg,#1a2942 0%,#0b1b2d 100%)",
    svgColor: "#1f6aff",
    stock: "In stock",
  },
  {
    cat: "Cables",
    brand: "Micro-USB",
    name: "Reinforced 2m Cable",
    price: "£7",
    svg: "cable",
    svgBg: "linear-gradient(135deg,#f7f1ea 0%,#d4b896 100%)",
    svgColor: "#4a3422",
    stock: "In stock",
  },
  {
    cat: "Earphones",
    brand: "Wired",
    name: "USB-C Earphones",
    price: "£10",
    img: unsplash("1572569511254-d8f925fe2cbb"),
    stock: "In stock",
  },
  {
    cat: "Earphones",
    brand: "Wireless",
    name: "True Wireless Buds",
    price: "£28",
    was: "£39",
    img: unsplash("1606220588913-b3aacb4d2f46"),
    badge: "Sale",
    stock: "In stock",
  },
  {
    cat: "Earphones",
    brand: "Sport",
    name: "Active Sports Buds",
    price: "£35",
    img: unsplash("1590658268037-6bf12165a8df"),
    stock: "In stock",
  },
  {
    cat: "Earphones",
    brand: "Premium",
    name: "Noise-Cancelling Buds",
    price: "£59",
    img: `${unsplash("1572569511254-d8f925fe2cbb")}&sat=-50`,
    stock: "Low stock",
  },
  {
    cat: "Refurbished Phones",
    brand: "Apple",
    name: "iPhone 12 - 128GB",
    price: "£289",
    was: "£349",
    img: unsplash("1592750475338-74b7b21085ab"),
    badge: "Refurb - Grade A",
    stock: "In stock",
    refurb: true,
  },
  {
    cat: "Refurbished Phones",
    brand: "Samsung",
    name: "Galaxy S21 - 128GB",
    price: "£249",
    img: unsplash("1610945265064-0e34e5519bbf"),
    badge: "Refurb - Grade A",
    stock: "In stock",
    refurb: true,
  },
  {
    cat: "Refurbished Phones",
    brand: "Apple",
    name: "iPhone 11 - 64GB",
    price: "£199",
    img: unsplash("1605236453806-6ff36851218e"),
    badge: "Refurb - Grade B",
    stock: "In stock",
    refurb: true,
  },
  {
    cat: "Refurbished Phones",
    brand: "Google",
    name: "Pixel 6a - 128GB",
    price: "£169",
    img: unsplash("1565849904461-04a58ad377e0"),
    badge: "Refurb - Grade A",
    stock: "Low stock",
    refurb: true,
  },
];

export type GalleryItem = {
  big?: boolean;
  img: string;
  sub: string;
  title: string;
};

export const gallery: GalleryItem[] = [
  {
    img: unsplash("1567721913486-6585f069b332", 900),
    title: "On the bench",
    sub: "Most repairs done while you wait",
    big: true,
  },
  {
    img: unsplash("1556656793-08538906a9f8", 600),
    title: "In the shop",
    sub: "Cases & accessories on display",
  },
  {
    img: unsplash("1592286927505-1def25115558", 600),
    title: "Screens",
    sub: "Quality replacement parts only",
  },
  {
    img: unsplash("1565849904461-04a58ad377e0", 600),
    title: "Refurbished phones",
    sub: "Tested before they leave the shop",
  },
  {
    img: unsplash("1601593346740-925612772716", 600),
    title: "Latest accessories",
    sub: "Cases, MagSafe & more in stock",
  },
] as const;

export const whyPoints = [
  {
    num: "01",
    icon: "bolt",
    title: "Fast turnaround",
    desc: "Most repairs finished while you grab a coffee on Bow Street - usually under an hour.",
  },
  {
    num: "02",
    icon: "coins",
    title: "Honest pricing",
    desc: "Fixed quote upfront. No call-outs, no surprise charges when you collect.",
  },
  {
    num: "03",
    icon: "heart",
    title: "Friendly local support",
    desc: "Family-run shop. Drop in any time - we'll take a look at your phone for free.",
  },
  {
    num: "04",
    icon: "award",
    title: "Experienced technicians",
    desc: "Years of hands-on experience across Apple, Samsung, Google and more.",
  },
  {
    num: "05",
    icon: "mapPin",
    title: "Easy to find",
    desc: "Right on Antrim Street, two minutes from the bus station. Free parking nearby.",
  },
  {
    num: "06",
    icon: "shield",
    title: "90-day warranty",
    desc: "Every repair comes with a written warranty. If something's off, we'll sort it.",
  },
] as const;

export const reviews = [
  {
    text: "Dropped my iPhone outside Sprucefield, screen was a mess. Booked in and had it back the same afternoon. Looks brand new and the price was fair.",
    name: "Conor McKenna",
    when: "2 weeks ago",
    init: "CM",
    color: "#1f6aff",
  },
  {
    text: "Battery on my Samsung was lasting about an hour. Sehar replaced it while I waited and explained everything clearly. Phone's like new now.",
    name: "Mairead Higgins",
    when: "1 month ago",
    init: "MH",
    color: "#0b1b2d",
  },
  {
    text: "Bought a refurbished iPhone 12 for my son. Came with a case and screen protector fitted. Couldn't have been easier - first place I'd recommend.",
    name: "James Wilson",
    when: "3 weeks ago",
    init: "JW",
    color: "#18a86b",
  },
] as const;

export const brands = ["Apple", "Samsung", "Huawei", "Xiaomi", "Pixel", "OnePlus"] as const;

export const faqs = [
  {
    q: "How long does a screen repair take?",
    a: "Most screen repairs are done within 30 to 60 minutes while you wait. For less common models we'll order the part in and usually have it back to you within 24 to 48 hours.",
  },
  {
    q: "Do you repair iPhones and Samsung phones?",
    a: "Yes - those are the two we see most. We also handle Huawei, Xiaomi, Google Pixel, OnePlus, Sony and most other major brands. Just pop in or send us a message with the model.",
  },
  {
    q: "Can I get a quote before visiting?",
    a: "Of course. Use the quote form above or message us on WhatsApp with the model and the issue, and we'll send you a fixed price the same day.",
  },
  {
    q: "Do you sell phone accessories?",
    a: "Yes. We stock cases, screen protectors, chargers, cables and earphones for most popular models. If we don't have it in, we can usually get it in for the next day.",
  },
  {
    q: "Do you offer same-day repairs?",
    a: "Almost always. Screens, batteries and charging ports for common models are typically done the same day, often within the hour. Drop in or call ahead to be sure.",
  },
] as const;

export const hours = [
  { day: "Monday", label: "9:30 - 6:30", opens: "09:30", closes: "18:30" },
  { day: "Tuesday", label: "9:30 - 6:30", opens: "09:30", closes: "18:30" },
  { day: "Wednesday", label: "9:30 - 6:30", opens: "09:30", closes: "18:30" },
  { day: "Thursday", label: "9:30 - 7:00", opens: "09:30", closes: "19:00" },
  { day: "Friday", label: "9:30 - 6:30", opens: "09:30", closes: "18:30" },
  { day: "Saturday", label: "10:00 - 5:30", opens: "10:00", closes: "17:30" },
  { day: "Sunday", label: "Closed", opens: "00:00", closes: "00:00" },
] as const;

export const quoteOptions = [
  "Cracked / damaged screen",
  "Battery draining fast",
  "Not charging / port issue",
  "Water damage",
  "Speaker or microphone",
  "Camera / lens",
  "Unlocking",
  "Something else",
] as const;
