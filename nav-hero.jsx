// ============================================================
// Navbar + Hero
// ============================================================

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Repairs", href: "#repairs" },
  { label: "Phones & Accessories", href: "#products" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className={"nav " + (scrolled ? "scrolled" : "")}>
        <div className="wrap nav-inner">
          <a href="#home" className="brand" onClick={() => setOpen(false)}>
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

          <nav className="nav-links">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="nav-link">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav-cta">
            <a href="https://wa.me/447599877667" className="btn btn-sm btn-ghost desktop-only">
              <Icon name="whatsapp" size={16} />
              WhatsApp
            </a>
            <a href="tel:07599877667" className="btn btn-sm btn-blue">
              <Icon name="phone" size={15} />
              Call now
            </a>
            <button
              className="nav-burger"
              aria-label="Menu"
              onClick={() => setOpen((o) => !o)}
            >
              <Icon name={open ? "close" : "menu"} size={20} />
            </button>
          </div>
        </div>
      </header>

      <div className={"mobile-menu " + (open ? "open" : "")}>
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
            <Icon name="arrow" size={16} />
          </a>
        ))}
        <div className="cta-row">
          <a href="tel:07599877667" className="btn btn-blue">
            <Icon name="phone" size={15} />
            Call
          </a>
          <a href="https://wa.me/447599877667" className="btn btn-whatsapp">
            <Icon name="whatsapp" size={15} />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
};

// -------------------------------------------------------------
// Hero
// -------------------------------------------------------------
const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-eyebrow-row">
              <span className="open-tag">
                <span className="pulse" /> Open today · until 6:30pm
              </span>
              <span style={{ fontSize: 13, color: "var(--quiet)", fontWeight: 500 }}>
                Antrim Street, Lisburn
              </span>
            </div>

            <h1>
              Fast, reliable phone&nbsp;repairs <span className="accent">in&nbsp;Lisburn.</span>
            </h1>

            <p className="hero-sub">
              Screens, batteries, charging ports, accessories and friendly local mobile support
              — done properly, usually the same day.
            </p>

            <div className="hero-cta">
              <a href="#quote" className="btn btn-lg btn-blue">
                Get a repair quote
                <Icon name="arrow" size={16} />
              </a>
              <a href="tel:07599877667" className="btn btn-lg btn-primary">
                <Icon name="phone" size={16} />
                Call 07599 877667
              </a>
              <a href="https://wa.me/447599877667" className="btn btn-lg btn-ghost">
                <Icon name="whatsapp" size={16} />
                WhatsApp
              </a>
            </div>

            <div className="trust-row">
              {[
                { icon: "bolt", label: "Same-day repairs", sub: "Most fixes in 30–60 min" },
                { icon: "mapPin", label: "Local Lisburn shop", sub: "Antrim Street" },
                { icon: "shield", label: "Quality parts", sub: "90-day warranty" },
                { icon: "heart", label: "Friendly support", sub: "Real people, no jargon" },
              ].map((t) => (
                <div className="trust" key={t.label}>
                  <div className="trust-icon">
                    <Icon name={t.icon} size={14} />
                  </div>
                  <div className="trust-label">{t.label}</div>
                  <div className="trust-sub">{t.sub}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <HeroPhone />
            <div className="hero-photo-strip">
              <img
                src="https://images.unsplash.com/photo-1567721913486-6585f069b332?w=600&q=80&auto=format&fit=crop"
                alt="Phone repair in progress"
                loading="lazy"
              />
              <span className="tag">In the shop today</span>
            </div>
            <div className="float-card fc-1">
              <div className="ico" style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>
                <Icon name="bolt" size={16} />
              </div>
              <div>
                <div className="t">Screen replaced</div>
                <div className="s">iPhone 13 · 42 min</div>
              </div>
            </div>
            <div className="float-card fc-2">
              <div className="ico" style={{ background: "#e8f7ee", color: "var(--green)" }}>
                <Icon name="check" size={16} />
              </div>
              <div>
                <div className="t">Ready for collection</div>
                <div className="s">Samsung S22 · battery</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

window.Navbar = Navbar;
window.Hero = Hero;
