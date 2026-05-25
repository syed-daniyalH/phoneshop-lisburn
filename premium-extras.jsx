// ============================================================
// Premium add-ons: Announcement bar, Stats strip,
// How It Works, Repair Pricing Table
// ============================================================

// -------------------------------------------------------------
// Announcement bar — top-of-page premium signal
// -------------------------------------------------------------
const AnnouncementBar = () => {
  return (
    <div className="announce">
      <div className="wrap announce-inner">
        <div className="announce-items">
          <span className="announce-item green">
            <span className="pulse" />
            Open today — until 6:30pm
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
              <Icon name="starFilled" size={11} />
              <Icon name="starFilled" size={11} />
              <Icon name="starFilled" size={11} />
              <Icon name="starFilled" size={11} />
              <Icon name="starFilled" size={11} />
            </span>
            4.9 · 238 Google reviews
          </span>
          <span className="announce-divider hide-mob" />
          <a href="tel:07599877667">
            <Icon name="phone" size={12} />
            07599 877667
          </a>
        </div>
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// Stats strip — instant credibility under the hero
// -------------------------------------------------------------
const STATS = [
  { num: "2,400", suffix: "+", label: "Repairs completed", sub: "Since 2017" },
  { num: "30", suffix: "min", label: "Average screen repair", sub: "While you wait" },
  { num: "4.9", suffix: "/5", label: "Google rating", sub: "238 reviews" },
  { num: "90", suffix: "days", label: "Warranty on every repair", sub: "In writing" },
];

// Count-up hook
const useCountUp = (target, duration = 1400) => {
  const [val, setVal] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    if (!ref.current || done) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDone(true);
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(target * eased);
            if (t < 1) requestAnimationFrame(tick);
            else setVal(target);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, duration, done]);

  return [val, ref];
};

const Stat = ({ num, suffix, label, sub, isFloat }) => {
  const targetNum = parseFloat(num.replace(/,/g, ""));
  const [value, ref] = useCountUp(targetNum);
  const formatted = isFloat
    ? value.toFixed(1)
    : Math.round(value).toLocaleString("en-GB");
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
};

const StatsStrip = () => (
  <section className="stats-strip">
    <div className="wrap">
      <div className="stats-grid">
        {STATS.map((s) => (
          <Stat key={s.label} {...s} isFloat={s.num.includes(".")} />
        ))}
      </div>
    </div>
  </section>
);

// -------------------------------------------------------------
// How It Works — 4-step process timeline
// -------------------------------------------------------------
const STEPS = [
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
    desc: "Most repairs done in 30–60 minutes while you wait, with quality replacement parts.",
    time: "30–60 min",
  },
  {
    n: "04",
    icon: "check",
    title: "Pick up & 90-day warranty",
    desc: "We test it with you before you leave. Any issues — bring it back, no quibbles.",
    time: "Guaranteed",
  },
];

const HowItWorks = () => (
  <section className="section process-section">
    <div className="wrap">
      <div className="section-head" style={{ marginBottom: 8 }}>
        <div className="copy">
          <span className="eyebrow">How it works</span>
          <h2>Simple, honest, no surprises.</h2>
          <p style={{ marginTop: 14, fontSize: 17 }}>
            From your first message to picking up your repaired phone — here's exactly what to expect.
          </p>
        </div>
      </div>

      <div className="process-grid">
        {STEPS.map((s) => (
          <div className="process-step" key={s.n}>
            <div className="process-num">
              {s.n}
              <span className="ico">
                <Icon name={s.icon} size={12} stroke={2.2} />
              </span>
            </div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <span className="time">
              <Icon name="clock" size={11} />
              {s.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// -------------------------------------------------------------
// Repair Pricing Table — transparency = trust
// -------------------------------------------------------------
const PRICES = [
  {
    icon: "screen",
    name: "Screen Replacement",
    sub: "OEM-quality display + fitting",
    apple: "£89",
    samsung: "£99",
    other: "£59",
    time: "30–60 min",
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
    sub: "Inspection, clean &amp; recovery attempt",
    apple: "from £35",
    samsung: "from £35",
    other: "from £30",
    time: "24–48 hr",
  },
];

const RepairPricing = () => (
  <section className="section pricing-section">
    <div className="wrap">
      <div className="section-head">
        <div className="copy">
          <span className="eyebrow">Transparent pricing</span>
          <h2>Honest prices on the most common repairs.</h2>
          <p style={{ marginTop: 14, fontSize: 17 }}>
            Indicative prices for popular models — final quote confirmed before any work starts.
            No hidden fees, no diagnostic charges.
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
          <div className="col time-col" style={{ textAlign: "right" }}>Turnaround</div>
        </div>

        {PRICES.map((p) => (
          <div className="pricing-row" key={p.name}>
            <div className="service">
              <div className="service-ico">
                <Icon name={p.icon} size={18} stroke={1.6} />
              </div>
              <div>
                <div className="service-name">{p.name}</div>
                <div className="service-sub" dangerouslySetInnerHTML={{ __html: p.sub }} />
              </div>
            </div>
            <div className="price" data-label="Apple">
              <span className="price-from" style={{ display: "none" }}>from</span>{p.apple}
            </div>
            <div className="price" data-label="Samsung">{p.samsung}</div>
            <div className="price" data-label="Other">{p.other}</div>
            <div className="time">
              <span className="dot" />
              {p.time}
            </div>
          </div>
        ))}

        <div className="pricing-foot">
          <span className="note">
            <Icon name="info" size={14} />
            All repairs include a 90-day warranty and free diagnosis.
          </span>
          <a href="tel:07599877667" className="btn btn-sm btn-primary">
            <Icon name="phone" size={13} /> Call for exact price
          </a>
        </div>
      </div>
    </div>
  </section>
);

window.AnnouncementBar = AnnouncementBar;
window.StatsStrip = StatsStrip;
window.HowItWorks = HowItWorks;
window.RepairPricing = RepairPricing;
