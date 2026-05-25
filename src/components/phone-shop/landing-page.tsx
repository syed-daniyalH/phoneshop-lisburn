"use client";

import Image from "next/image";
import {
  type ChangeEvent,
  type FormEvent,
  type MouseEvent as ReactMouseEvent,
  type TouchEvent as ReactTouchEvent,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  brands,
  categories,
  faqs,
  gallery,
  hours,
  mapsLink,
  navLinks,
  prices,
  products,
  quoteOptions,
  reviews,
  services,
  shopPhoneDisplay,
  shopPhoneHref,
  shopName,
  shopAddress,
  stats,
  steps,
  whatsappLink,
  whyPoints,
} from "./content";
import { BrandMark, Icon } from "./icons";
import { BatteryIssue, CrackedScreen, HeroPhone, PremiumProduct } from "./illustrations";

type QuoteFormValues = {
  issue: string;
  message: string;
  model: string;
  name: string;
  phone: string;
};

const initialQuoteForm: QuoteFormValues = {
  name: "",
  phone: "",
  model: "",
  issue: "",
  message: "",
};

const getClientX = (
  event:
    | MouseEvent
    | TouchEvent
    | ReactMouseEvent<HTMLDivElement>
    | ReactTouchEvent<HTMLDivElement>,
) => ("touches" in event ? event.touches[0]?.clientX ?? 0 : event.clientX);

function useCountUp(target: number, duration = 1400) {
  const [value, setValue] = useState(0);
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current || done) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        setDone(true);
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - (1 - progress) ** 3;
          setValue(target * eased);

          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setValue(target);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [done, duration, target]);

  return { ref, value };
}

function StatCard({
  label,
  num,
  sub,
  suffix,
}: {
  label: string;
  num: string;
  sub: string;
  suffix: string;
}) {
  const target = Number.parseFloat(num.replace(/,/g, ""));
  const { ref, value } = useCountUp(target);
  const formatted = num.includes(".") ? value.toFixed(1) : Math.round(value).toLocaleString("en-GB");

  return (
    <div className="stat" ref={ref}>
      <div className="num">
        {formatted}
        <span className="suffix">{suffix}</span>
      </div>
      <div className="label">{label}</div>
      <div className="sub">{sub}</div>
    </div>
  );
}

function Stars({ n = 5, size = 14 }: { n?: number; size?: number }) {
  return (
    <span className="review-stars">
      {Array.from({ length: n }).map((_, index) => (
        <Icon key={index} name="starFilled" size={size} />
      ))}
    </span>
  );
}

function AnnouncementBar() {
  return (
    <div className="announce">
      <div className="wrap announce-inner">
        <div className="announce-items">
          <span className="announce-item green">
            <span className="pulse" />
            Open today - until 6:30pm
          </span>
          <span className="announce-divider hide-mob" />
          <span className="announce-item hide-mob">
            <Icon name="bolt" size={13} />
            Same-day screen &amp; battery repairs
          </span>
          <span className="announce-divider hide-mob" />
          <span className="announce-item hide-mob">
            <Icon name="shield" size={13} />
            90-day repair warranty
          </span>
        </div>
        <div className="announce-right">
          <span className="announce-rating hide-mob">
            <span className="stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <Icon key={index} name="starFilled" size={11} />
              ))}
            </span>
            4.9 - 238 Google reviews
          </span>
          <span className="announce-divider hide-mob" />
          <a href={shopPhoneHref}>
            <Icon name="phone" size={12} />
            {shopPhoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? "scrolled" : ""}`}>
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
              <span className="loc">Lisburn - NI</span>
            </div>
          </a>

          <nav className="nav-links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-cta">
            <a href={whatsappLink} className="btn btn-sm btn-ghost desktop-only">
              <Icon name="whatsapp" size={16} />
              WhatsApp
            </a>
            <a href={shopPhoneHref} className="btn btn-sm btn-blue">
              <Icon name="phone" size={15} />
              Call now
            </a>
            <button className="nav-burger" aria-label="Menu" onClick={() => setOpen((value) => !value)}>
              <Icon name={open ? "close" : "menu"} size={20} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${open ? "open" : ""}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
            <Icon name="arrow" size={16} />
          </a>
        ))}
        <div className="cta-row">
          <a href={shopPhoneHref} className="btn btn-blue">
            <Icon name="phone" size={15} />
            Call
          </a>
          <a href={whatsappLink} className="btn btn-whatsapp">
            <Icon name="whatsapp" size={15} />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}

function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-eyebrow-row">
              <span className="open-tag">
                <span className="pulse" /> Open today - until 6:30pm
              </span>
              <span style={{ fontSize: 13, color: "var(--quiet)", fontWeight: 500 }}>
                Antrim Street, Lisburn
              </span>
            </div>

            <h1>
              Fast, reliable phone repairs <span className="accent">in Lisburn.</span>
            </h1>

            <p className="hero-sub">
              Screens, batteries, charging ports, accessories and friendly local mobile support - done
              properly, usually the same day.
            </p>

            <div className="hero-cta">
              <a href="#quote" className="btn btn-lg btn-blue">
                Get a repair quote
                <Icon name="arrow" size={16} />
              </a>
              <a href={shopPhoneHref} className="btn btn-lg btn-primary">
                <Icon name="phone" size={16} />
                Call {shopPhoneDisplay}
              </a>
              <a href={whatsappLink} className="btn btn-lg btn-ghost">
                <Icon name="whatsapp" size={16} />
                WhatsApp
              </a>
            </div>

            <div className="trust-row">
              {[
                { icon: "bolt", label: "Same-day repairs", sub: "Most fixes in 30-60 min" },
                { icon: "mapPin", label: "Local Lisburn shop", sub: "Antrim Street" },
                { icon: "shield", label: "Quality parts", sub: "90-day warranty" },
                { icon: "heart", label: "Friendly support", sub: "Real people, no jargon" },
              ].map((trust) => (
                <div className="trust" key={trust.label}>
                  <div className="trust-icon">
                    <Icon name={trust.icon as "bolt" | "mapPin" | "shield" | "heart"} size={14} />
                  </div>
                  <div className="trust-label">{trust.label}</div>
                  <div className="trust-sub">{trust.sub}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <HeroPhone />
            <div className="hero-photo-strip">
              <Image
                src="https://images.unsplash.com/photo-1567721913486-6585f069b332?w=600&q=80&auto=format&fit=crop"
                alt="Phone repair in progress"
                width={600}
                height={420}
              />
              <span className="tag">In the shop today</span>
            </div>
            <div className="float-card fc-1">
              <div className="ico" style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>
                <Icon name="bolt" size={16} />
              </div>
              <div>
                <div className="t">Screen replaced</div>
                <div className="s">iPhone 13 - 42 min</div>
              </div>
            </div>
            <div className="float-card fc-2">
              <div className="ico" style={{ background: "#e8f7ee", color: "var(--green)" }}>
                <Icon name="check" size={16} />
              </div>
              <div>
                <div className="t">Ready for collection</div>
                <div className="s">Samsung S22 - battery</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsStrip() {
  return (
    <section className="stats-strip">
      <div className="wrap">
        <div className="stats-grid">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="section-head">
          <div className="copy">
            <span className="eyebrow">What we do</span>
            <h2>Repairs, accessories and honest advice - all under one roof.</h2>
          </div>
          <p style={{ maxWidth: 320, fontSize: 15 }}>
            Walk-ins welcome on Antrim Street. If you&apos;re not sure what&apos;s wrong with your phone,
            bring it in and we&apos;ll take a look for free.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="card card-hover service-card" key={service.title}>
              <span className="price-tag">{service.price}</span>
              <div className="service-icon">
                <Icon name={service.icon} size={24} stroke={1.5} />
              </div>
              <div>
                <h3>{service.title}</h3>
              </div>
              <p>{service.desc}</p>
              <a href="#quote" className="arrow">
                Get a quote <Icon name="arrow" size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section className="section process-section">
      <div className="wrap">
        <div className="section-head" style={{ marginBottom: 8 }}>
          <div className="copy">
            <span className="eyebrow">How it works</span>
            <h2>Simple, honest, no surprises.</h2>
            <p style={{ marginTop: 14, fontSize: 17 }}>
              From your first message to picking up your repaired phone - here&apos;s exactly what to expect.
            </p>
          </div>
        </div>

        <div className="process-grid">
          {steps.map((step) => (
            <div className="process-step" key={step.n}>
              <div className="process-num">
                {step.n}
                <span className="ico">
                  <Icon name={step.icon} size={12} stroke={2.2} />
                </span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              <span className="time">
                <Icon name="clock" size={11} />
                {step.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RepairPricingSection() {
  return (
    <section className="section pricing-section">
      <div className="wrap">
        <div className="section-head">
          <div className="copy">
            <span className="eyebrow">Transparent pricing</span>
            <h2>Honest prices on the most common repairs.</h2>
            <p style={{ marginTop: 14, fontSize: 17 }}>
              Indicative prices for popular models - final quote confirmed before any work starts. No hidden
              fees, no diagnostic charges.
            </p>
          </div>
          <a href="#quote" className="btn btn-blue btn-sm">
            Get a tailored quote
            <Icon name="arrow" size={14} />
          </a>
        </div>

        <div className="pricing-card">
          <div className="pricing-head">
            <div className="col">Repair</div>
            <div className="col brand">Apple</div>
            <div className="col brand">Samsung</div>
            <div className="col brand">Other</div>
            <div className="col time-col" style={{ textAlign: "right" }}>
              Turnaround
            </div>
          </div>

          {prices.map((price) => (
            <div className="pricing-row" key={price.name}>
              <div className="service">
                <div className="service-ico">
                  <Icon name={price.icon} size={18} stroke={1.6} />
                </div>
                <div>
                  <div className="service-name">{price.name}</div>
                  <div className="service-sub">{price.sub}</div>
                </div>
              </div>
              <div className="price" data-label="Apple">
                {price.apple}
              </div>
              <div className="price" data-label="Samsung">
                {price.samsung}
              </div>
              <div className="price" data-label="Other">
                {price.other}
              </div>
              <div className="time">
                <span className="dot" />
                {price.time}
              </div>
            </div>
          ))}

          <div className="pricing-foot">
            <span className="note">
              <Icon name="info" size={14} />
              All repairs include a 90-day warranty and free diagnosis.
            </span>
            <a href={shopPhoneHref} className="btn btn-sm btn-primary">
              <Icon name="phone" size={13} /> Call for exact price
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function BeforeAfterSection() {
  const [positions, setPositions] = useState({ a: 50, b: 50 });

  const handleDrag =
    (key: "a" | "b") =>
    (event: ReactMouseEvent<HTMLDivElement> | ReactTouchEvent<HTMLDivElement>) => {
      event.preventDefault();
      const rect = event.currentTarget.getBoundingClientRect();

      const move = (clientX: number) => {
        const percent = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
        setPositions((current) => ({ ...current, [key]: percent }));
      };

      const onMove = (nativeEvent: MouseEvent | TouchEvent) => {
        move(getClientX(nativeEvent));
      };

      const onUp = () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("touchmove", onMove);
        window.removeEventListener("mouseup", onUp);
        window.removeEventListener("touchend", onUp);
      };

      move(getClientX(event));
      window.addEventListener("mousemove", onMove);
      window.addEventListener("touchmove", onMove);
      window.addEventListener("mouseup", onUp);
      window.addEventListener("touchend", onUp);
    };

  const items = [
    {
      key: "a" as const,
      title: "iPhone 13 Pro - screen replacement",
      time: "Completed in 45 minutes",
      price: "£89",
      before: <CrackedScreen cracked />,
      after: <CrackedScreen cracked={false} />,
    },
    {
      key: "b" as const,
      title: "Samsung S21 - battery replacement",
      time: "Completed in 35 minutes",
      price: "£49",
      before: <BatteryIssue bad />,
      after: <BatteryIssue bad={false} />,
    },
  ];

  return (
    <section className="section ba-section" id="repairs">
      <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
        <div className="section-head">
          <div className="copy">
            <span className="eyebrow">Real repairs</span>
            <h2>Drag the slider to see what we fix every day.</h2>
            <p style={{ marginTop: 14, fontSize: 17 }}>
              Two recent jobs from the shop. We&apos;ll send you photos of yours once it&apos;s done if you&apos;d
              like.
            </p>
          </div>
        </div>

        <div className="ba-grid">
          {items.map((item) => (
            <div className="ba-card" key={item.key}>
              <div className="ba-slider" onMouseDown={handleDrag(item.key)} onTouchStart={handleDrag(item.key)}>
                <div className="ba-side before">{item.before}</div>
                <div className="ba-side after" style={{ clipPath: `inset(0 0 0 ${positions[item.key]}%)` }}>
                  {item.after}
                </div>
                <div className="ba-label before">Before</div>
                <div className="ba-label after">After</div>
                <div className="ba-handle" style={{ left: `${positions[item.key]}%` }} />
                <div className="ba-handle-icon" style={{ left: `${positions[item.key]}%` }}>
                  <Icon name="arrowSlider" size={18} stroke={2} />
                </div>
              </div>
              <div className="ba-meta">
                <div>
                  <h3>{item.title}</h3>
                  <div className="time">{item.time}</div>
                </div>
                <div className="ba-price">{item.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteFormSection() {
  const [form, setForm] = useState<QuoteFormValues>(initialQuoteForm);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState(whatsappLink);
  const [successMessage, setSuccessMessage] = useState("");

  const update =
    (key: keyof QuoteFormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((current) => ({ ...current, [key]: event.target.value }));
    };

  const resetForm = () => {
    setSubmitted(false);
    setSubmitError("");
    setSuccessMessage("");
    setForm(initialQuoteForm);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as { message?: string; whatsappUrl?: string };

      if (!response.ok || !data.whatsappUrl) {
        throw new Error(data.message || "We couldn't prepare your quote request.");
      }

      setWhatsappUrl(data.whatsappUrl);
      setSuccessMessage(data.message || "Your quote request is ready to send.");
      setSubmitted(true);
      window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "We couldn't prepare your quote request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section split-section" id="quote">
      <div className="wrap">
        <div className="split-grid">
          <div className="quote-side">
            <span className="eyebrow" style={{ marginBottom: 14, display: "inline-flex" }}>
              Free quote
            </span>
            <h2>Tell us what&apos;s wrong - we&apos;ll help you start the repair properly.</h2>
            <p>
              Send a few details and we&apos;ll prepare a proper quote request for WhatsApp so you can reach the
              shop in one clean step. No upfront payment, no obligation.
            </p>

            <ul className="quote-bullets">
              <li>
                <span className="qb-icon">
                  <Icon name="check" size={14} stroke={2.2} />
                </span>
                <div>
                  <strong>Quick reply</strong> - usually within an hour during opening times.
                </div>
              </li>
              <li>
                <span className="qb-icon">
                  <Icon name="check" size={14} stroke={2.2} />
                </span>
                <div>
                  <strong>Honest pricing</strong> - fixed quote, no surprises when you collect.
                </div>
              </li>
              <li>
                <span className="qb-icon">
                  <Icon name="check" size={14} stroke={2.2} />
                </span>
                <div>
                  <strong>90-day warranty</strong> on every repair we do in the shop.
                </div>
              </li>
            </ul>

            <div
              style={{
                display: "flex",
                gap: 12,
                padding: 18,
                background: "var(--white)",
                border: "1px solid var(--line)",
                borderRadius: 14,
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: "var(--blue-soft)",
                  color: "var(--blue)",
                  display: "grid",
                  placeItems: "center",
                  flexShrink: 0,
                }}
              >
                <Icon name="quote" size={18} />
              </div>
              <div>
                <p style={{ color: "var(--navy)", fontSize: 14.5, lineHeight: 1.5 }}>
                  &quot;Dropped my iPhone the night before a trip - Sehar had me fixed and out of the door in
                  under an hour. Really sound shop.&quot;
                </p>
                <div style={{ fontSize: 12.5, color: "var(--quiet)", marginTop: 8 }}>Lauren M. - Lisburn</div>
              </div>
            </div>
          </div>

          <form className="quote-card" onSubmit={submit}>
            {submitted ? (
              <div className="quote-success">
                <div className="check">
                  <Icon name="check" size={28} stroke={2.2} />
                </div>
                <h3 style={{ fontSize: 22 }}>Quote request ready.</h3>
                <p style={{ maxWidth: 360, fontSize: 14.5 }}>{successMessage}</p>
                <div className="quote-success-actions">
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-blue btn-sm">
                    Open WhatsApp again
                    <Icon name="whatsapp" size={15} />
                  </a>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={resetForm}>
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2>Get a repair quote</h2>
                <p className="sub">Takes about 30 seconds. We&apos;ll package it into a clean WhatsApp request.</p>

                <div className="quote-grid">
                  <div className="field">
                    <label htmlFor="qf-name">Your name</label>
                    <input id="qf-name" type="text" placeholder="e.g. Sarah Doherty" required value={form.name} onChange={update("name")} />
                  </div>
                  <div className="field">
                    <label htmlFor="qf-phone">Phone number</label>
                    <input id="qf-phone" type="tel" placeholder="07..." required value={form.phone} onChange={update("phone")} />
                  </div>
                  <div className="field">
                    <label htmlFor="qf-model">Device model</label>
                    <input id="qf-model" type="text" placeholder="e.g. iPhone 13 Pro" required value={form.model} onChange={update("model")} />
                  </div>
                  <div className="field">
                    <label htmlFor="qf-issue">Repair issue</label>
                    <select id="qf-issue" required value={form.issue} onChange={update("issue")}>
                      <option value="">Select an issue...</option>
                      {quoteOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field field-full">
                    <label htmlFor="qf-msg">Anything else (optional)</label>
                    <textarea
                      id="qf-msg"
                      rows={3}
                      placeholder="Any details, when it happened, when you need it back..."
                      value={form.message}
                      onChange={update("message")}
                    />
                  </div>
                </div>

                {submitError ? <p className="quote-error">{submitError}</p> : null}

                <div className="quote-foot">
                  <small>
                    <Icon name="shield" size={12} />
                    Your details stay with us - no spam, ever.
                  </small>
                  <button type="submit" className="btn btn-blue" disabled={isSubmitting}>
                    {isSubmitting ? "Preparing quote..." : "Send quote request"}
                    <Icon name="arrow" size={15} />
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function ProductsSection() {
  const [category, setCategory] = useState<(typeof categories)[number]>("Cases");
  const items = products.filter((product) => product.cat === category);
  const counts = Object.fromEntries(
    categories.map((value) => [value, products.filter((product) => product.cat === value).length]),
  ) as Record<(typeof categories)[number], number>;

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
          {categories.map((value) => (
            <button key={value} className={`cat-tab ${category === value ? "active" : ""}`} onClick={() => setCategory(value)}>
              {value}
              <span className="count">{counts[value]}</span>
            </button>
          ))}
        </div>

        <div className="products-grid">
          {items.map((product) => (
            <div className="product-card" key={product.name}>
              <div
                className={`product-thumb ${product.svg ? "product-thumb-svg" : ""}`}
                style={product.svg ? { background: product.svgBg } : undefined}
              >
                {product.svg ? (
                  <PremiumProduct kind={product.svg} color={product.svgColor} />
                ) : product.img ? (
                  <Image src={product.img} alt={product.name} width={640} height={640} />
                ) : (
                  <div aria-hidden="true" />
                )}
                {product.badge ? (
                  <span className={`product-badge ${product.refurb ? "refurb" : ""}`}>{product.badge}</span>
                ) : null}
              </div>
              <div className="product-meta">
                <span className="brand">{product.brand}</span>
                <span className="name">{product.name}</span>
                <div className="price-row">
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span className="price">{product.price}</span>
                    {product.was ? <span className="was">{product.was}</span> : null}
                  </div>
                  <span
                    className="stock"
                    style={{
                      color: product.stock === "Low stock" ? "var(--amber)" : "var(--green)",
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "currentColor",
                        display: "inline-block",
                      }}
                    />
                    {product.stock}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShopGallerySection() {
  return (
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
          {gallery.map((item) => (
            <div className={`gallery-tile ${item.big ? "big" : ""}`} key={item.title}>
              <Image src={item.img} alt={item.title} width={item.big ? 900 : 600} height={item.big ? 720 : 480} />
              <div className="gallery-caption">
                <div className="t">{item.title}</div>
                <div className="s">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUsSection() {
  return (
    <section className="section" id="about" style={{ background: "var(--white)" }}>
      <div className="wrap">
        <div className="section-head">
          <div className="copy">
            <span className="eyebrow">Why locals choose us</span>
            <h2>A small shop that does the job properly.</h2>
            <p style={{ marginTop: 14, fontSize: 17 }}>
              We&apos;ve been fixing phones for people across Lisburn, Hillsborough and Moira for years. No
              call centres, no fuss - just careful work and fair prices.
            </p>
          </div>
        </div>

        <div className="why-grid">
          {whyPoints.map((point) => (
            <div className="why-cell" key={point.num}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span className="why-num">{point.num}</span>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: "var(--mist)",
                    color: "var(--navy)",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <Icon name={point.icon} size={16} />
                </div>
              </div>
              <h3>{point.title}</h3>
              <p>{point.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  return (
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
          {reviews.map((review) => (
            <div className="review-card" key={review.name}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Stars n={5} />
                <Icon name="google" size={18} stroke={1.4} style={{ color: "var(--quiet)" }} />
              </div>
              <p className="review-text">&quot;{review.text}&quot;</p>
              <div className="review-author">
                <span className="avatar" style={{ background: review.color }}>
                  {review.init}
                </span>
                <div className="meta">
                  <div className="name">{review.name}</div>
                  <div className="when">{review.when} - verified</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandsSection() {
  return (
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
            Don&apos;t see your phone? Pop in or message us - chances are we can still help.
          </p>
        </div>
        <div className="brands-strip">
          {brands.map((brand) => (
            <div className="brand-cell" key={brand}>
              <BrandMark name={brand} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section faq-section">
      <div className="wrap">
        <div className="faq-grid">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 style={{ marginTop: 14, marginBottom: 18 }}>Quick answers.</h2>
            <p style={{ fontSize: 16 }}>
              Couldn&apos;t find what you were looking for? Give us a call on{" "}
              <a href={shopPhoneHref} style={{ color: "var(--blue)", fontWeight: 600 }}>
                {shopPhoneDisplay}
              </a>{" "}
              or drop into the shop on Antrim Street.
            </p>

            <div style={{ marginTop: 28, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href={shopPhoneHref} className="btn btn-blue btn-sm">
                <Icon name="phone" size={14} /> Call us
              </a>
              <a href={whatsappLink} className="btn btn-ghost btn-sm">
                <Icon name="whatsapp" size={14} /> WhatsApp
              </a>
            </div>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div className={`faq-item ${openIndex === index ? "open" : ""}`} key={faq.q}>
                <button className="faq-q" onClick={() => setOpenIndex(openIndex === index ? -1 : index)}>
                  <span>{faq.q}</span>
                  <span className="faq-toggle">
                    <Icon name="plus" size={14} stroke={2.2} />
                  </span>
                </button>
                <div className="faq-a">
                  <div className="faq-a-inner">{faq.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const todayIndex = (new Date().getDay() + 6) % 7;

  return (
    <section className="section contact-section" id="contact">
      <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
        <div className="contact-grid">
          <div className="contact-info">
            <div>
              <span className="eyebrow">Find the shop</span>
              <h2 style={{ marginTop: 14 }}>Come and say hello.</h2>
              <p style={{ marginTop: 12, fontSize: 16 }}>
                We&apos;re right on Antrim Street in the centre of Lisburn - easy to find, with plenty of parking
                nearby.
              </p>
            </div>

            <div className="contact-row">
              <div className="contact-ico">
                <Icon name="mapPin" size={18} />
              </div>
              <div>
                <div className="label">Address</div>
                <div className="value">
                  Antrim Street, Lisburn
                  <br />
                  BT28, Northern Ireland
                </div>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-ico">
                <Icon name="phone" size={18} />
              </div>
              <div>
                <div className="label">Phone</div>
                <a href={shopPhoneHref} className="value big">
                  {shopPhoneDisplay}
                </a>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-ico">
                <Icon name="user" size={18} />
              </div>
              <div>
                <div className="label">Ask for</div>
                <div className="value">Sehar - founder &amp; lead technician</div>
              </div>
            </div>

            <div className="contact-actions">
              <a href={shopPhoneHref} className="btn btn-blue">
                <Icon name="phone" size={15} /> Call now
              </a>
              <a href={whatsappLink} className="btn btn-whatsapp">
                <Icon name="whatsapp" size={15} /> WhatsApp
              </a>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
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
              <svg viewBox="0 0 600 480" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                <path d="M0 280 L600 240" stroke="rgba(255,255,255,0.08)" strokeWidth="22" />
                <path d="M280 0 L320 480" stroke="rgba(255,255,255,0.1)" strokeWidth="28" />
                <path d="M0 380 L600 360" stroke="rgba(255,255,255,0.06)" strokeWidth="14" />
                <path d="M120 0 L140 480" stroke="rgba(255,255,255,0.06)" strokeWidth="14" />
                <path d="M0 120 L600 100" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                <path d="M460 0 L470 480" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                <rect x="160" y="140" width="100" height="110" fill="rgba(255,255,255,0.03)" rx="4" />
                <rect x="340" y="280" width="100" height="60" fill="rgba(255,255,255,0.03)" rx="4" />
                <rect x="340" y="140" width="100" height="100" fill="rgba(255,255,255,0.03)" rx="4" />
                <text x="180" y="200" fontFamily="var(--sans)" fontSize="10" fill="rgba(255,255,255,0.22)" letterSpacing="2">
                  ANTRIM ST
                </text>
                <text x="370" y="320" fontFamily="var(--sans)" fontSize="9" fill="rgba(255,255,255,0.18)" letterSpacing="1">
                  CASTLE ST
                </text>
                <text x="370" y="180" fontFamily="var(--sans)" fontSize="9" fill="rgba(255,255,255,0.18)" letterSpacing="1">
                  BOW ST
                </text>
              </svg>
              <div className="map-tag">{shopName}</div>
              <div className="map-pin">
                <div className="map-pin-ring" />
                <div className="map-pin-dot" />
              </div>
            </div>
            <div className="map-foot">
              <div className="addr">
                <strong>{shopName}</strong>
                {shopAddress}
              </div>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-blue">
                <Icon name="directions" size={14} /> Open in maps
              </a>
            </div>
          </div>
        </div>

        <div className="hours-card" style={{ marginTop: 32 }}>
          <h4>Opening hours</h4>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0 32px" }}>
            {hours.map((hour, index) => (
              <div className={`hours-row ${index === todayIndex ? "today" : ""}`} key={hour.day}>
                <span className="day">
                  {hour.day}
                  {index === todayIndex ? " - Today" : ""}
                </span>
                <span className="time">{hour.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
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
                <span className="loc">Lisburn - NI</span>
              </div>
            </a>
            <p>
              A small, family-run mobile phone shop on Antrim Street, Lisburn. Repairs, accessories and
              refurbished handsets - done properly, at fair prices.
            </p>
            <div className="social-row">
              <a href={shopPhoneHref} className="social" aria-label="Call the shop">
                <Icon name="phone" size={16} />
              </a>
              <a href="#quote" className="social" aria-label="Get a repair quote">
                <Icon name="chat" size={16} />
              </a>
              <a href={mapsLink} className="social" aria-label="Open directions" target="_blank" rel="noreferrer">
                <Icon name="mapPin" size={16} />
              </a>
              <a href={whatsappLink} className="social" aria-label="WhatsApp the shop">
                <Icon name="whatsapp" size={16} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h5>Quick links</h5>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h5>Services</h5>
            <ul>
              <li>
                <a href="#services">Screen replacement</a>
              </li>
              <li>
                <a href="#services">Battery replacement</a>
              </li>
              <li>
                <a href="#services">Charging port repair</a>
              </li>
              <li>
                <a href="#services">Phone unlocking</a>
              </li>
              <li>
                <a href="#products">Accessories</a>
              </li>
              <li>
                <a href="#products">Refurbished phones</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>Contact</h5>
            <ul>
              <li>
                <a href={mapsLink} target="_blank" rel="noopener noreferrer">
                  Antrim Street, Lisburn
                </a>
              </li>
              <li>
                <a href={shopPhoneHref}>{shopPhoneDisplay}</a>
              </li>
              <li>
                <a href={whatsappLink}>WhatsApp message</a>
              </li>
              <li>
                <a href="#quote">Get a repair quote</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© {new Date().getFullYear()} {shopName}. All rights reserved.</div>
          <div style={{ display: "flex", gap: 18 }}>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a href="#quote">Quote</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Floaters() {
  return (
    <div className="floaters">
      <a href={whatsappLink} className="floater wa" aria-label="WhatsApp us">
        <Icon name="whatsapp" size={24} stroke={1.8} />
      </a>
      <a href={shopPhoneHref} className="floater call" aria-label="Call us">
        <Icon name="phone" size={22} stroke={1.8} />
      </a>
    </div>
  );
}

export function PhoneShopLandingPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <HeroSection />
        <StatsStrip />
        <ServicesSection />
        <HowItWorksSection />
        <RepairPricingSection />
        <BeforeAfterSection />
        <QuoteFormSection />
        <ProductsSection />
        <ShopGallerySection />
        <WhyUsSection />
        <ReviewsSection />
        <BrandsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <Floaters />
    </>
  );
}
