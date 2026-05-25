// ============================================================
// Brands + FAQ + Contact + Footer + Floating contact buttons
// ============================================================

const BRANDS = ["Apple", "Samsung", "Huawei", "Xiaomi", "Pixel", "OnePlus"];

const Brands = () => (
  <section className="section" style={{ paddingTop: 48, paddingBottom: 48, background: "var(--paper)" }}>
    <div className="wrap">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 16 }}>
        <div>
          <span className="eyebrow">Brands we repair</span>
          <h3 style={{ fontSize: 22, marginTop: 10, fontWeight: 700, letterSpacing: "-0.02em" }}>
            We work on most major makes.
          </h3>
        </div>
        <p style={{ fontSize: 14, maxWidth: 320 }}>
          Don't see your phone? Pop in or message us — chances are we can still help.
        </p>
      </div>
      <div className="brands-strip">
        {BRANDS.map((b) => (
          <div className="brand-cell" key={b}>
            <BrandMark name={b} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ============================================================
// FAQ
// ============================================================
const FAQS = [
  {
    q: "How long does a screen repair take?",
    a: "Most screen repairs are done within 30 to 60 minutes while you wait. For less common models we'll order the part in and usually have it back to you within 24 to 48 hours.",
  },
  {
    q: "Do you repair iPhones and Samsung phones?",
    a: "Yes — those are the two we see most. We also handle Huawei, Xiaomi, Google Pixel, OnePlus, Sony and most other major brands. Just pop in or send us a message with the model.",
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
];

const FAQ = () => {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="section faq-section">
      <div className="wrap">
        <div className="faq-grid">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 style={{ marginTop: 14, marginBottom: 18 }}>
              Quick answers.
            </h2>
            <p style={{ fontSize: 16 }}>
              Couldn't find what you were looking for? Give us a call on{" "}
              <a href="tel:07599877667" style={{ color: "var(--blue)", fontWeight: 600 }}>07599 877667</a> or
              drop into the shop on Antrim Street.
            </p>

            <div style={{ marginTop: 28, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href="tel:07599877667" className="btn btn-blue btn-sm">
                <Icon name="phone" size={14} /> Call us
              </a>
              <a href="https://wa.me/447599877667" className="btn btn-ghost btn-sm">
                <Icon name="whatsapp" size={14} /> WhatsApp
              </a>
            </div>
          </div>

          <div className="faq-list">
            {FAQS.map((f, i) => (
              <div className={"faq-item " + (open === i ? "open" : "")} key={f.q}>
                <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>{f.q}</span>
                  <span className="faq-toggle">
                    <Icon name="plus" size={14} stroke={2.2} />
                  </span>
                </button>
                <div className="faq-a">
                  <div className="faq-a-inner">{f.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================
// Contact / Location
// ============================================================
const HOURS = [
  { day: "Monday", time: "9:30 — 6:30" },
  { day: "Tuesday", time: "9:30 — 6:30" },
  { day: "Wednesday", time: "9:30 — 6:30" },
  { day: "Thursday", time: "9:30 — 7:00" },
  { day: "Friday", time: "9:30 — 6:30" },
  { day: "Saturday", time: "10:00 — 5:30" },
  { day: "Sunday", time: "Closed" },
];

const Contact = () => {
  const todayIdx = (new Date().getDay() + 6) % 7; // Mon=0
  return (
    <section className="section contact-section" id="contact">
      <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
        <div className="contact-grid">
          <div className="contact-info">
            <div>
              <span className="eyebrow">Find the shop</span>
              <h2 style={{ marginTop: 14 }}>Come and say hello.</h2>
              <p style={{ marginTop: 12, fontSize: 16 }}>
                We're right on Antrim Street in the centre of Lisburn — easy to find,
                with plenty of parking nearby.
              </p>
            </div>

            <div className="contact-row">
              <div className="contact-ico"><Icon name="mapPin" size={18} /></div>
              <div>
                <div className="label">Address</div>
                <div className="value">Antrim Street, Lisburn<br />BT28, Northern Ireland</div>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-ico"><Icon name="phone" size={18} /></div>
              <div>
                <div className="label">Phone</div>
                <a href="tel:07599877667" className="value big">07599 877667</a>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-ico"><Icon name="user" size={18} /></div>
              <div>
                <div className="label">Ask for</div>
                <div className="value">Sehar — founder &amp; lead technician</div>
              </div>
            </div>

            <div className="contact-actions">
              <a href="tel:07599877667" className="btn btn-blue">
                <Icon name="phone" size={15} /> Call now
              </a>
              <a href="https://wa.me/447599877667" className="btn btn-whatsapp">
                <Icon name="whatsapp" size={15} /> WhatsApp
              </a>
              <a
                href="https://maps.google.com/?q=Antrim+Street+Lisburn"
                target="_blank"
                rel="noopener"
                className="btn btn-ghost"
                style={{ background: "rgba(255,255,255,0.06)", color: "white", borderColor: "rgba(255,255,255,0.14)" }}
              >
                <Icon name="directions" size={15} /> Directions
              </a>
            </div>
          </div>

          <div className="map-card">
            <div className="map-canvas">
              <div className="map-grid-bg" />
              {/* Stylised street lines */}
              <svg viewBox="0 0 600 480" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                <path d="M0 280 L600 240" stroke="rgba(255,255,255,0.08)" strokeWidth="22" />
                <path d="M280 0 L320 480" stroke="rgba(255,255,255,0.1)" strokeWidth="28" />
                <path d="M0 380 L600 360" stroke="rgba(255,255,255,0.06)" strokeWidth="14" />
                <path d="M120 0 L140 480" stroke="rgba(255,255,255,0.06)" strokeWidth="14" />
                <path d="M0 120 L600 100" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                <path d="M460 0 L470 480" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                {/* Block fills */}
                <rect x="160" y="140" width="100" height="110" fill="rgba(255,255,255,0.03)" rx="4" />
                <rect x="340" y="280" width="100" height="60" fill="rgba(255,255,255,0.03)" rx="4" />
                <rect x="340" y="140" width="100" height="100" fill="rgba(255,255,255,0.03)" rx="4" />
                <text x="180" y="200" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="rgba(255,255,255,0.22)" letterSpacing="2">ANTRIM ST</text>
                <text x="370" y="320" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fill="rgba(255,255,255,0.18)" letterSpacing="1">CASTLE ST</text>
                <text x="370" y="180" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fill="rgba(255,255,255,0.18)" letterSpacing="1">BOW ST</text>
              </svg>
              <div className="map-tag">The Phoneshop Lisburn</div>
              <div className="map-pin">
                <div className="map-pin-ring" />
                <div className="map-pin-dot" />
              </div>
            </div>
            <div className="map-foot">
              <div className="addr">
                <strong>The Phoneshop Lisburn</strong>
                Antrim Street, Lisburn, BT28
              </div>
              <a
                href="https://maps.google.com/?q=Antrim+Street+Lisburn"
                target="_blank"
                rel="noopener"
                className="btn btn-sm btn-blue"
              >
                <Icon name="directions" size={14} /> Open in maps
              </a>
            </div>
          </div>
        </div>

        <div className="hours-card" style={{ marginTop: 32 }}>
          <h4>Opening hours</h4>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0 32px" }}>
            {HOURS.map((h, i) => (
              <div className={"hours-row " + (i === todayIdx ? "today" : "")} key={h.day}>
                <span className="day">{h.day}{i === todayIdx ? " · Today" : ""}</span>
                <span className="time">{h.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================
// Footer
// ============================================================
const Footer = () => (
  <footer className="footer">
    <div className="wrap">
      <div className="footer-grid">
        <div className="footer-col footer-about">
          <a href="#home" className="brand" style={{ marginBottom: 0 }}>
            <div className="brand-mark">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="6" y="2" width="12" height="20" rx="3" stroke="currentColor" strokeWidth="1.8" />
                <rect x="10" y="18" width="4" height="1.6" rx="0.8" fill="currentColor" />
                <rect x="9" y="5" width="6" height="1" rx="0.5" fill="currentColor" />
              </svg>
            </div>
            <div className="brand-text">
              <span className="name">The Phoneshop</span>
              <span className="loc">Lisburn · NI</span>
            </div>
          </a>
          <p>
            A small, family-run mobile phone shop on Antrim Street, Lisburn.
            Repairs, accessories and refurbished handsets — done properly, at fair prices.
          </p>
          <div className="social-row">
            <a href="#" className="social" aria-label="Facebook"><Icon name="fb" size={16} /></a>
            <a href="#" className="social" aria-label="Instagram"><Icon name="ig" size={16} /></a>
            <a href="#" className="social" aria-label="TikTok"><Icon name="tt" size={16} /></a>
            <a href="https://wa.me/447599877667" className="social" aria-label="WhatsApp"><Icon name="whatsapp" size={16} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h5>Quick links</h5>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#repairs">Repairs</a></li>
            <li><a href="#products">Phones &amp; Accessories</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Services</h5>
          <ul>
            <li><a href="#services">Screen replacement</a></li>
            <li><a href="#services">Battery replacement</a></li>
            <li><a href="#services">Charging port repair</a></li>
            <li><a href="#services">Phone unlocking</a></li>
            <li><a href="#products">Accessories</a></li>
            <li><a href="#products">Refurbished phones</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Contact</h5>
          <ul>
            <li><a href="https://maps.google.com/?q=Antrim+Street+Lisburn" target="_blank" rel="noopener">Antrim Street, Lisburn</a></li>
            <li><a href="tel:07599877667">07599 877667</a></li>
            <li><a href="https://wa.me/447599877667">WhatsApp message</a></li>
            <li><a href="#quote">Get a repair quote</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div>© {new Date().getFullYear()} The Phoneshop Lisburn. All rights reserved.</div>
        <div style={{ display: "flex", gap: 18 }}>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

// ============================================================
// Floating contact buttons
// ============================================================
const Floaters = () => (
  <div className="floaters">
    <a href="https://wa.me/447599877667" className="floater wa" aria-label="WhatsApp us">
      <Icon name="whatsapp" size={24} stroke={1.8} />
    </a>
    <a href="tel:07599877667" className="floater call" aria-label="Call us">
      <Icon name="phone" size={22} stroke={1.8} />
    </a>
  </div>
);

window.Brands = Brands;
window.FAQ = FAQ;
window.Contact = Contact;
window.Footer = Footer;
window.Floaters = Floaters;
