// ============================================================
// Products / Accessories + Why Choose Us + Reviews
// ============================================================

// Helper — Unsplash photo URL with crop params
const unsplash = (id, w = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

const PRODUCTS = [
  // Cases ----------------------------------------------------
  { cat: "Cases", brand: "Silicone", name: "MagSafe Case — Midnight", price: "£18", was: "£24",
    img: unsplash("1601593346740-925612772716"), badge: "Bestseller", stock: "In stock" },
  { cat: "Cases", brand: "Clear", name: "Shockproof Case — Crystal", price: "£14",
    svg: "case", svgBg: "linear-gradient(135deg,#f4f5f8 0%,#dde3ee 100%)", stock: "In stock" },
  { cat: "Cases", brand: "Leather", name: "Slim Wallet Case", price: "£22",
    svg: "case", svgBg: "linear-gradient(135deg,#f7f1ea 0%,#e3d4c2 100%)", svgColor: "#4a3422", stock: "Low stock" },
  { cat: "Cases", brand: "Rugged", name: "Heavy-Duty Armour", price: "£26",
    svg: "case", svgBg: "linear-gradient(135deg,#e7e9ee 0%,#9aa3b3 100%)", svgColor: "#0b1b2d", stock: "In stock" },

  // Screen Protectors ----------------------------------------
  { cat: "Screen Protectors", brand: "Tempered Glass", name: "9H Glass Protector", price: "£8", was: "£12",
    svg: "screen", svgBg: "linear-gradient(135deg,#eef3fb 0%,#cfd9e8 100%)", badge: "2 for £14", stock: "In stock" },
  { cat: "Screen Protectors", brand: "Privacy", name: "Privacy Glass Shield", price: "£14",
    svg: "screen", svgBg: "linear-gradient(135deg,#e8eaef 0%,#3a4456 100%)", svgColor: "#0b1b2d", stock: "In stock" },
  { cat: "Screen Protectors", brand: "Hydrogel", name: "Hydrogel Film — Curved", price: "£10",
    svg: "screen", svgBg: "linear-gradient(135deg,#f0f5ff 0%,#bcd0ff 100%)", stock: "In stock" },
  { cat: "Screen Protectors", brand: "Premium", name: "Full Coverage Glass", price: "£12",
    svg: "screen", svgBg: "linear-gradient(135deg,#f4f5f8 0%,#a8b1c4 100%)", stock: "In stock" },

  // Chargers -------------------------------------------------
  { cat: "Chargers", brand: "20W USB-C", name: "Fast Wall Charger", price: "£15",
    svg: "charger", svgBg: "linear-gradient(135deg,#f4f5f8 0%,#dde3ee 100%)", stock: "In stock" },
  { cat: "Chargers", brand: "MagSafe", name: "Wireless Charging Pad", price: "£24",
    svg: "wireless", svgBg: "linear-gradient(135deg,#eef2fb 0%,#c9d4ea 100%)", badge: "New", stock: "In stock" },
  { cat: "Chargers", brand: "Dual Port", name: "65W GaN Charger", price: "£34",
    svg: "charger", svgBg: "linear-gradient(135deg,#eaeef6 0%,#0b1b2d 100%)", svgColor: "#ffffff", stock: "In stock" },
  { cat: "Chargers", brand: "Car", name: "Dual USB Car Charger", price: "£12",
    svg: "car-charger", svgBg: "linear-gradient(135deg,#f4f5f8 0%,#c8cfd9 100%)", stock: "In stock" },

  // Cables ---------------------------------------------------
  { cat: "Cables", brand: "USB-C", name: "Braided USB-C 2m", price: "£9",
    svg: "cable", svgBg: "linear-gradient(135deg,#eef2fb 0%,#cfd9e8 100%)", svgColor: "#0b1b2d", stock: "In stock" },
  { cat: "Cables", brand: "Lightning", name: "MFi Lightning Cable 1m", price: "£12",
    svg: "cable", svgBg: "linear-gradient(135deg,#f4f5f8 0%,#e7e9ee 100%)", svgColor: "#ffffff", stock: "In stock" },
  { cat: "Cables", brand: "USB-C to C", name: "100W Fast Charge Cable", price: "£15",
    svg: "cable", svgBg: "linear-gradient(135deg,#1a2942 0%,#0b1b2d 100%)", svgColor: "#1f6aff", stock: "In stock" },
  { cat: "Cables", brand: "Micro-USB", name: "Reinforced 2m Cable", price: "£7",
    svg: "cable", svgBg: "linear-gradient(135deg,#f7f1ea 0%,#d4b896 100%)", svgColor: "#4a3422", stock: "In stock" },

  // Earphones ------------------------------------------------
  { cat: "Earphones", brand: "Wired", name: "USB-C Earphones", price: "£10",
    img: unsplash("1572569511254-d8f925fe2cbb"), stock: "In stock" },
  { cat: "Earphones", brand: "Wireless", name: "True Wireless Buds", price: "£28", was: "£39",
    img: unsplash("1606220588913-b3aacb4d2f46"), badge: "Sale", stock: "In stock" },
  { cat: "Earphones", brand: "Sport", name: "Active Sports Buds", price: "£35",
    img: unsplash("1590658268037-6bf12165a8df"), stock: "In stock" },
  { cat: "Earphones", brand: "Premium", name: "Noise-Cancelling Buds", price: "£59",
    img: unsplash("1572569511254-d8f925fe2cbb") + "&sat=-50", stock: "Low stock" },

  // Refurbished Phones --------------------------------------
  { cat: "Refurbished Phones", brand: "Apple", name: "iPhone 12 — 128GB", price: "£289", was: "£349",
    img: unsplash("1592750475338-74b7b21085ab"), badge: "Refurb · Grade A", stock: "In stock", refurb: true },
  { cat: "Refurbished Phones", brand: "Samsung", name: "Galaxy S21 — 128GB", price: "£249",
    img: unsplash("1610945265064-0e34e5519bbf"), badge: "Refurb · Grade A", stock: "In stock", refurb: true },
  { cat: "Refurbished Phones", brand: "Apple", name: "iPhone 11 — 64GB", price: "£199",
    img: unsplash("1605236453806-6ff36851218e"), badge: "Refurb · Grade B", stock: "In stock", refurb: true },
  { cat: "Refurbished Phones", brand: "Google", name: "Pixel 6a — 128GB", price: "£169",
    img: unsplash("1565849904461-04a58ad377e0"), badge: "Refurb · Grade A", stock: "Low stock", refurb: true },
];

const CATEGORIES = ["Cases", "Screen Protectors", "Chargers", "Cables", "Earphones", "Refurbished Phones"];

const Products = () => {
  const [cat, setCat] = React.useState("Cases");
  const items = PRODUCTS.filter((p) => p.cat === cat);
  const counts = Object.fromEntries(CATEGORIES.map((c) => [c, PRODUCTS.filter((p) => p.cat === c).length]));

  return (
    <section className="section" id="products">
      <div className="wrap">
        <div className="section-head">
          <div className="copy">
            <span className="eyebrow">Shop in store</span>
            <h2>Accessories and refurbished phones, picked to last.</h2>
            <p style={{ marginTop: 14, fontSize: 17 }}>
              Everything below is on the shelves on Antrim Street. Pop in to see them in person.
            </p>
          </div>
          <a href="#contact" className="btn btn-ghost btn-sm">
            Find the shop
            <Icon name="mapPin" size={14} />
          </a>
        </div>

        <div className="cat-tabs">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={"cat-tab " + (cat === c ? "active" : "")}
              onClick={() => setCat(c)}
            >
              {c}
              <span className="count">{counts[c]}</span>
            </button>
          ))}
        </div>

        <div className="products-grid">
          {items.map((p, i) => (
            <div className="product-card" key={p.name + i}>
              <div
                className={"product-thumb " + (p.svg ? "product-thumb-svg" : "")}
                style={p.svg ? { background: p.svgBg } : {}}
              >
                {p.svg ? (
                  <PremiumProduct kind={p.svg} color={p.svgColor} />
                ) : (
                  <img src={p.img} alt={p.name} loading="lazy" />
                )}
                {p.badge && (
                  <span className={"product-badge " + (p.refurb ? "refurb" : "")}>
                    {p.badge}
                  </span>
                )}
              </div>
              <div className="product-meta">
                <span className="brand">{p.brand}</span>
                <span className="name">{p.name}</span>
                <div className="price-row">
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span className="price">{p.price}</span>
                    {p.was && <span className="was">{p.was}</span>}
                  </div>
                  <span className="stock" style={{
                    color: p.stock === "Low stock" ? "var(--amber)" : "var(--green)"
                  }}>
                    <span style={{
                      width: 6, height: 6, borderRadius: "50%",
                      background: "currentColor", display: "inline-block"
                    }} />
                    {p.stock}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================
// Shop Gallery — real photos of the shop / repair work
// ============================================================
const GALLERY = [
  {
    img: unsplash("1567721913486-6585f069b332", 900),
    t: "On the bench",
    s: "Most repairs done while you wait",
    big: true,
  },
  {
    img: unsplash("1556656793-08538906a9f8", 600),
    t: "In the shop",
    s: "Cases & accessories on display",
  },
  {
    img: unsplash("1592286927505-1def25115558", 600),
    t: "Screens",
    s: "Quality replacement parts only",
  },
  {
    img: unsplash("1565849904461-04a58ad377e0", 600),
    t: "Refurbished phones",
    s: "Tested before they leave the shop",
  },
  {
    img: unsplash("1601593346740-925612772716", 600),
    t: "Latest accessories",
    s: "Cases, MagSafe &amp; more in stock",
  },
];

const ShopGallery = () => (
  <section className="gallery-section">
    <div className="wrap">
      <div className="section-head" style={{ marginBottom: 8 }}>
        <div className="copy">
          <span className="eyebrow">Inside the shop</span>
          <h2 style={{ fontSize: 36 }}>A proper local shop, not just a website.</h2>
        </div>
        <a href="#contact" className="btn btn-ghost btn-sm">
          Visit us
          <Icon name="arrow" size={14} />
        </a>
      </div>

      <div className="gallery-grid">
        {GALLERY.map((g, i) => (
          <div className={"gallery-tile " + (g.big ? "big" : "")} key={i}>
            <img src={g.img} alt={g.t} loading="lazy" />
            <div className="gallery-caption">
              <div className="t">{g.t}</div>
              <div className="s">{g.s}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ============================================================
// Why Choose Us
// ============================================================
const WHY = [
  { num: "01", icon: "bolt", title: "Fast turnaround", desc: "Most repairs finished while you grab a coffee on Bow Street — usually under an hour." },
  { num: "02", icon: "coins", title: "Honest pricing", desc: "Fixed quote upfront. No call-outs, no surprise charges when you collect." },
  { num: "03", icon: "heart", title: "Friendly local support", desc: "Family-run shop. Drop in any time — we'll take a look at your phone for free." },
  { num: "04", icon: "award", title: "Experienced technicians", desc: "Years of hands-on experience across Apple, Samsung, Google and more." },
  { num: "05", icon: "mapPin", title: "Easy to find", desc: "Right on Antrim Street, two minutes from the bus station. Free parking nearby." },
  { num: "06", icon: "shield", title: "90-day warranty", desc: "Every repair comes with a written warranty. If something's off, we'll sort it." },
];

const WhyUs = () => (
  <section className="section" id="about" style={{ background: "var(--white)" }}>
    <div className="wrap">
      <div className="section-head">
        <div className="copy">
          <span className="eyebrow">Why locals choose us</span>
          <h2>A small shop that does the job properly.</h2>
          <p style={{ marginTop: 14, fontSize: 17 }}>
            We've been fixing phones for people across Lisburn, Hillsborough and Moira for years.
            No call centres, no fuss — just careful work and fair prices.
          </p>
        </div>
      </div>

      <div className="why-grid">
        {WHY.map((w) => (
          <div className="why-cell" key={w.num}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span className="why-num">{w.num}</span>
              <div style={{
                width: 36, height: 36, borderRadius: 10, background: "var(--mist)",
                color: "var(--navy)", display: "grid", placeItems: "center"
              }}>
                <Icon name={w.icon} size={16} />
              </div>
            </div>
            <h3>{w.title}</h3>
            <p>{w.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ============================================================
// Reviews
// ============================================================
const REVIEWS = [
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
    text: "Bought a refurbished iPhone 12 for my son. Came with a case and screen protector fitted. Couldn't have been easier — first place I'd recommend.",
    name: "James Wilson",
    when: "3 weeks ago",
    init: "JW",
    color: "#18a86b",
  },
];

const Stars = ({ n = 5, size = 14 }) => (
  <span className="review-stars">
    {Array.from({ length: n }).map((_, i) => (
      <Icon key={i} name="starFilled" size={size} />
    ))}
  </span>
);

const Reviews = () => (
  <section className="section reviews-section">
    <div className="wrap">
      <div className="section-head">
        <div className="copy">
          <span className="eyebrow">Local reviews</span>
          <h2>What customers say about the shop.</h2>
        </div>
        <div className="review-summary">
          <span className="score">4.9</span>
          <div>
            <Stars n={5} />
            <div style={{ fontSize: 12.5, color: "var(--quiet)", marginTop: 2 }}>Google rating</div>
          </div>
          <span className="count">238 reviews</span>
        </div>
      </div>

      <div className="reviews-grid">
        {REVIEWS.map((r) => (
          <div className="review-card" key={r.name}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Stars n={5} />
              <Icon name="google" size={18} stroke={1.4} style={{ color: "var(--quiet)" }} />
            </div>
            <p className="review-text">"{r.text}"</p>
            <div className="review-author">
              <span className="avatar" style={{ background: r.color }}>{r.init}</span>
              <div className="meta">
                <div className="name">{r.name}</div>
                <div className="when">{r.when} · verified</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

window.Products = Products;
window.ShopGallery = ShopGallery;
window.WhyUs = WhyUs;
window.Reviews = Reviews;
