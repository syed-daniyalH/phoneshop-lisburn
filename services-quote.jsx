// ============================================================
// Services + Before/After + Repair Quote Form
// ============================================================

const SERVICES = [
  {
    icon: "screen",
    title: "Screen Replacement",
    desc: "Cracked or unresponsive displays replaced with quality parts — most models done the same day.",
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
    desc: "Cases, screen protectors, chargers, cables and earphones — picked to actually last.",
    price: "in store",
  },
  {
    icon: "case",
    title: "New & Refurbished Phones",
    desc: "Carefully checked handsets at honest prices. Each one tested before it leaves the shop.",
    price: "from £89",
  },
];

const Services = () => (
  <section className="section" id="services">
    <div className="wrap">
      <div className="section-head">
        <div className="copy">
          <span className="eyebrow">What we do</span>
          <h2>Repairs, accessories and honest advice — all under one roof.</h2>
        </div>
        <p style={{ maxWidth: 320, fontSize: 15 }}>
          Walk-ins welcome on Antrim Street. If you're not sure what's wrong with your phone,
          bring it in and we'll take a look for free.
        </p>
      </div>

      <div className="services-grid">
        {SERVICES.map((s, i) => (
          <div className="card card-hover service-card" key={s.title}>
            <span className="price-tag">{s.price}</span>
            <div className="service-icon">
              <Icon name={s.icon} size={24} stroke={1.5} />
            </div>
            <div>
              <h3>{s.title}</h3>
            </div>
            <p>{s.desc}</p>
            <a href="#quote" className="arrow">
              Get a quote <Icon name="arrow" size={14} />
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ============================================================
// Before / After
// ============================================================
const BeforeAfter = () => {
  const [positions, setPositions] = React.useState({ a: 50, b: 50 });
  const handleDrag = (key) => (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const move = (clientX) => {
      const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
      setPositions((p) => ({ ...p, [key]: pct }));
    };
    const onMove = (ev) => {
      const cx = ev.touches ? ev.touches[0].clientX : ev.clientX;
      move(cx);
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchend", onUp);
    };
    move(e.clientX || (e.touches && e.touches[0].clientX));
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchend", onUp);
  };

  const items = [
    {
      key: "a",
      title: "iPhone 13 Pro — screen replacement",
      time: "Completed in 45 minutes",
      price: "£89",
      before: <CrackedScreen cracked={true} />,
      after: <CrackedScreen cracked={false} />,
    },
    {
      key: "b",
      title: "Samsung S21 — battery replacement",
      time: "Completed in 35 minutes",
      price: "£49",
      before: <BatteryIssue bad={true} />,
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
              Two recent jobs from the shop. We'll send you photos of yours once it's done if you'd like.
            </p>
          </div>
        </div>

        <div className="ba-grid">
          {items.map((it) => (
            <div className="ba-card" key={it.key}>
              <div className="ba-slider" onMouseDown={handleDrag(it.key)} onTouchStart={handleDrag(it.key)}>
                <div className="ba-side before">{it.before}</div>
                <div className="ba-side after" style={{ clipPath: `inset(0 0 0 ${positions[it.key]}%)` }}>
                  {it.after}
                </div>
                <div className="ba-label before">Before</div>
                <div className="ba-label after">After</div>
                <div className="ba-handle" style={{ left: `${positions[it.key]}%` }} />
                <div className="ba-handle-icon" style={{ left: `${positions[it.key]}%` }}>
                  <Icon name="arrowSlider" size={18} stroke={2} />
                </div>
              </div>
              <div className="ba-meta">
                <div>
                  <h3>{it.title}</h3>
                  <div className="time">{it.time}</div>
                </div>
                <div className="ba-price">{it.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================
// Repair Quote Form
// ============================================================
const QuoteForm = () => {
  const [submitted, setSubmitted] = React.useState(false);
  const [form, setForm] = React.useState({
    name: "",
    phone: "",
    model: "",
    issue: "",
    message: "",
  });

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section split-section" id="quote">
      <div className="wrap">
        <div className="split-grid">
          <div className="quote-side">
            <span className="eyebrow" style={{ marginBottom: 14, display: "inline-flex" }}>
              Free quote
            </span>
            <h2>Tell us what's wrong — we'll get back the same day.</h2>
            <p>
              Send a few details and we'll reply with a price and how long it'll take. No
              upfront payment, no obligation.
            </p>

            <ul className="quote-bullets">
              <li>
                <span className="qb-icon"><Icon name="check" size={14} stroke={2.2} /></span>
                <div><strong>Quick reply</strong> — usually within an hour during opening times.</div>
              </li>
              <li>
                <span className="qb-icon"><Icon name="check" size={14} stroke={2.2} /></span>
                <div><strong>Honest pricing</strong> — fixed quote, no surprises when you collect.</div>
              </li>
              <li>
                <span className="qb-icon"><Icon name="check" size={14} stroke={2.2} /></span>
                <div><strong>90-day warranty</strong> on every repair we do in the shop.</div>
              </li>
            </ul>

            <div style={{
              display: "flex", gap: 12, padding: 18, background: "var(--white)",
              border: "1px solid var(--line)", borderRadius: 14
            }}>
              <div style={{
                width: 42, height: 42, borderRadius: 12, background: "var(--blue-soft)",
                color: "var(--blue)", display: "grid", placeItems: "center", flexShrink: 0
              }}>
                <Icon name="quote" size={18} />
              </div>
              <div>
                <p style={{ color: "var(--navy)", fontSize: 14.5, lineHeight: 1.5 }}>
                  "Dropped my iPhone the night before a trip — Sehar had me fixed and out of
                  the door in under an hour. Really sound shop."
                </p>
                <div style={{ fontSize: 12.5, color: "var(--quiet)", marginTop: 8 }}>
                  Lauren M. · Lisburn
                </div>
              </div>
            </div>
          </div>

          <form className="quote-card" onSubmit={submit}>
            {submitted ? (
              <div className="quote-success">
                <div className="check"><Icon name="check" size={28} stroke={2.2} /></div>
                <h3 style={{ fontSize: 22 }}>Thanks — quote on the way.</h3>
                <p style={{ maxWidth: 320, fontSize: 14.5 }}>
                  We'll text you back at <strong style={{ color: "var(--navy)" }}>{form.phone || "your number"}</strong> with
                  a price and timing. Usually within the hour.
                </p>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ marginTop: 10 }}
                  onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", model: "", issue: "", message: "" }); }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <>
                <h2>Get a repair quote</h2>
                <p className="sub">Takes about 30 seconds. We'll reply by text.</p>

                <div className="quote-grid">
                  <div className="field">
                    <label htmlFor="qf-name">Your name</label>
                    <input id="qf-name" type="text" placeholder="e.g. Sarah Doherty" required value={form.name} onChange={update("name")} />
                  </div>
                  <div className="field">
                    <label htmlFor="qf-phone">Phone number</label>
                    <input id="qf-phone" type="tel" placeholder="07…" required value={form.phone} onChange={update("phone")} />
                  </div>
                  <div className="field">
                    <label htmlFor="qf-model">Device model</label>
                    <input id="qf-model" type="text" placeholder="e.g. iPhone 13 Pro" required value={form.model} onChange={update("model")} />
                  </div>
                  <div className="field">
                    <label htmlFor="qf-issue">Repair issue</label>
                    <select id="qf-issue" required value={form.issue} onChange={update("issue")}>
                      <option value="">Select an issue…</option>
                      <option>Cracked / damaged screen</option>
                      <option>Battery draining fast</option>
                      <option>Not charging / port issue</option>
                      <option>Water damage</option>
                      <option>Speaker or microphone</option>
                      <option>Camera / lens</option>
                      <option>Unlocking</option>
                      <option>Something else</option>
                    </select>
                  </div>
                  <div className="field field-full">
                    <label htmlFor="qf-msg">Anything else (optional)</label>
                    <textarea id="qf-msg" rows="3" placeholder="Any details, when it happened, when you need it back…" value={form.message} onChange={update("message")} />
                  </div>
                </div>

                <div className="quote-foot">
                  <small>
                    <Icon name="shield" size={12} />
                    Your details stay with us — no spam, ever.
                  </small>
                  <button type="submit" className="btn btn-blue">
                    Send quote request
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
};

window.Services = Services;
window.BeforeAfter = BeforeAfter;
window.QuoteForm = QuoteForm;
