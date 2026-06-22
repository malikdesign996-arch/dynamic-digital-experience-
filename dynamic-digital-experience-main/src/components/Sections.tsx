// Reusable section components for MSM pages

export function HealthScanner() {
  return (
    <section style={{ background: "#EFEFEA", padding: "80px 5%" }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>MSM INTELLIGENCE ENGINE</div>
        <h2 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(36px,4vw,52px)", color: "#111317", marginBottom: 32 }}>Your Financial Health Score.</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={lbl}>ANNUAL TURNOVER (₹ CR)</label>
            <input id="scanner-turnover" type="number" placeholder="e.g. 5" style={inp} />
          </div>
          <div>
            <label style={lbl}>ENTITY TYPE</label>
            <select id="scanner-entity" style={{ ...inp, background: "#EFEFEA", appearance: "none" }}>
              <option value="">Select Entity Type</option>
              <option value="proprietorship">Proprietorship / HUF</option>
              <option value="partnership">Partnership / LLP</option>
              <option value="private_limited">Private Limited Company</option>
              <option value="public_limited">Public Limited Company</option>
            </select>
          </div>
          <div>
            <label style={lbl}>INDUSTRY SECTOR</label>
            <select id="scanner-industry" style={{ ...inp, background: "#EFEFEA", appearance: "none" }}>
              <option value="">Select Industry</option>
              <option value="manufacturing">Manufacturing</option>
              <option value="technology">Technology / IT</option>
              <option value="real_estate">Real Estate</option>
              <option value="healthcare">Healthcare</option>
              <option value="retail">Retail / FMCG</option>
              <option value="export">Export / Import</option>
              <option value="startup">Startup / Emerging</option>
              <option value="other">Other</option>
            </select>
          </div>
          <button onClick={() => window.runHealthScanner?.()} className="btn-primary" style={{ padding: 20, background: "#B09E80", color: "#111317", border: "none", fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", cursor: "pointer", marginTop: 8 }}>CALCULATE MY HEALTH SCORE →</button>
        </div>
        <div id="scanner-result" style={{ marginTop: 40 }} />
      </div>
    </section>
  );
}
const lbl: React.CSSProperties = { fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.25em", color: "#7a6e5e", display: "block", marginBottom: 8 };
const inp: React.CSSProperties = { width: "100%", padding: 16, background: "transparent", border: "none", borderBottom: "1px solid #B09E80", fontFamily: "Inter, sans-serif", fontSize: 14, color: "#111317", outline: "none" };

export function WeightOfNumbers() {
  return (
    <section id="weight-section" style={{ background: "#111317", position: "relative", overflow: "hidden" }} className="dark-section">
      <div id="weight-track" style={{ height: "500vh", position: "relative" }}>
        <div id="weight-sticky" style={{ position: "sticky", top: 0, height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          {[
            { eb: "PORTFOLIO MANAGED", n: "₹50Cr+", sub: "managed in client portfolios" },
            { eb: "YEARS OF PRACTICE", n: "12", sub: "years without a single compliance failure" },
            { eb: "FILINGS COMPLETED", n: <span id="filing-count">0</span>, sub: "tax filings completed with zero penalty" },
            { eb: "CLIENT RETENTION", n: "99.4%", sub: "clients who never left" },
          ].map((p, i) => (
            <div key={i} className="weight-panel" data-panel={i} style={{ position: "absolute", opacity: 0, transition: "opacity 0.5s", textAlign: "center", width: "100%" }}>
              <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.4em", color: "#7a6e5e", marginBottom: 24 }}>{p.eb}</div>
              <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(80px,15vw,180px)", color: "#B09E80", lineHeight: 0.9 }}>{p.n}</div>
              <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 14, color: "rgba(239,239,234,0.5)", marginTop: 24, letterSpacing: "0.1em" }}>{p.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CaseStudies() {
  const cases = [
    { tag: "01 · MANUFACTURING · DIRECT TAX", h: "₹43L Saved", b: "Transfer pricing restructuring for a ₹28 Cr manufacturing entity reduced effective tax rate by 18% while achieving full CBDT compliance." },
    { tag: "02 · REAL ESTATE · ENTITY ARCHITECTURE", h: "₹2.1 Cr Restructured", b: "Family business converted from proprietorship to LLP structure. Succession plan executed. Capital protected across two generations." },
    { tag: "03 · TECHNOLOGY STARTUP · CAPITAL", h: "₹5 Cr Funded", b: "DPIIT recognition secured. 80-IAC tax holiday activated. CMA data package prepared. Series A bridge funding closed within 60 days." },
    { tag: "04 · HEALTHCARE · STATUTORY AUDIT", h: "Zero Qualifications", b: "Statutory audit for a multi-unit healthcare chain. Risk-based framework deployed. Clean report issued. Lender confidence secured for ₹15 Cr term loan." },
    { tag: "05 · EXPORT · INTERNATIONAL TAX", h: "DTAA Optimised", b: "Cross-border tax planning for export enterprise operating across UAE and Singapore. FEMA compliance. 22% reduction in international tax burden." },
  ];
  return (
    <section style={{ background: "#181b20", padding: "80px 0 0", overflow: "hidden" }}>
      <div style={{ padding: "0 5%", marginBottom: 40 }}>
        <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>CLIENT OUTCOMES</div>
        <h2 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(36px,4vw,56px)", color: "#EFEFEA" }}>Results That Speak.</h2>
      </div>
      <div id="case-track" style={{ display: "flex", gap: 1, overflowX: "auto", scrollSnapType: "x mandatory", padding: "0 5% 80px", cursor: "grab" }}>
        {cases.map((c, i) => (
          <div key={i} style={{ flex: "0 0 380px", scrollSnapAlign: "start", background: "#111317", padding: 48, border: "1px solid rgba(176,158,128,0.1)" }}>
            <div style={{ fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.25em", color: "#7a6e5e", marginBottom: 16 }}>{c.tag}</div>
            <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 28, color: "#B09E80", marginBottom: 16 }}>{c.h}</div>
            <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 14, color: "rgba(239,239,234,0.7)", lineHeight: 1.85 }}>{c.b}</div>
          </div>
        ))}
      </div>
      <div style={{ padding: "0 5% 80px", display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 48, height: 1, background: "#B09E80", animation: "scrollHint 2s ease-in-out infinite" }} />
        <span style={{ fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.3em", color: "#7a6e5e" }}>DRAG TO EXPLORE</span>
      </div>
    </section>
  );
}

export function QuoteWall() {
  return (
    <section id="quote-wall" style={{ background: "#111317", overflow: "hidden", padding: "120px 5%", position: "relative", minHeight: "60vh", display: "flex", alignItems: "center" }}>
      <div id="quote-bg" style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
        <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 100, fontSize: "clamp(80px,12vw,160px)", color: "rgba(176,158,128,0.03)", whiteSpace: "nowrap", transition: "transform 0.1s linear" }}>PRECISION · AUTHORITY · TRUST</div>
      </div>
      <div id="quote-mid" style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
        <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.4em", color: "rgba(176,158,128,0.06)", whiteSpace: "nowrap" }}>MALIK SUNIL & COMPANY · MSM ADVISORY · ICAI REGISTERED · EST. 2012 · NEW DELHI</div>
      </div>
      <div style={{ position: "relative", zIndex: 2, maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 32 }}>THE FOUNDING PRINCIPLE</div>
        <blockquote style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(28px,4vw,52px)", color: "#EFEFEA", lineHeight: 1.3, borderLeft: "1px solid #B09E80", paddingLeft: 32, margin: 0, textAlign: "left" }}>“Precision in compliance is not a constraint — it is the architecture of lasting enterprise value.”</blockquote>
        <div style={{ fontFamily: "DM Mono, monospace", fontSize: 8.5, letterSpacing: "0.25em", color: "#7a6e5e", marginTop: 24 }}>— CA SUNIL MALIK, FCA · MANAGING PARTNER</div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  const steps = [
    { n: "01", h: "Intake Call", b: "A short call to understand your business, your numbers, and what you actually need — usually 15–20 minutes." },
    { n: "02", h: "Diagnostic Review", b: "We review your existing filings, structure, and compliance position to spot risk and opportunity before quoting anything." },
    { n: "03", h: "Mandate Letter", b: "A clear, written scope of work and fee structure — no surprises, no vague retainers. You know exactly what you're signing." },
    { n: "04", h: "Engagement Start", b: "Work begins, documentation is collected, and you receive direct updates from CA Sunil Malik's office at every stage." },
  ];
  return (
    <section style={{ background: "#111317", padding: "100px 5%" }} className="dark-section">
      <div style={{ marginBottom: 56, position: "relative", zIndex: 1 }}>
        <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>HOW AN ENGAGEMENT BEGINS</div>
        <h2 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(32px,4.5vw,52px)", color: "#EFEFEA" }}>From First Contact to Engagement.</h2>
      </div>
      <div className="four-col" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "rgba(176,158,128,0.15)", position: "relative", zIndex: 1 }}>
        {steps.map((s) => (
          <div key={s.n} style={{ background: "#111317", padding: "40px 32px" }}>
            <div style={{ fontFamily: "DM Mono, monospace", fontSize: 32, color: "#7a6e5e", marginBottom: 24 }}>{s.n}</div>
            <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 22, color: "#EFEFEA", marginBottom: 12 }}>{s.h}</div>
            <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 13, color: "rgba(239,239,234,0.6)", lineHeight: 1.85 }}>{s.b}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FAQ() {
  const faqs = [
    ["Do you handle GST registration for new businesses?", "Yes. We handle end-to-end GST registration, including new entity registration, amendments, and multi-state registration for businesses operating across Delhi NCR and beyond."],
    ["What is your minimum engagement size?", "We work with a range of mandates, from individual ITR filing to multi-crore corporate advisory. There is no fixed minimum — the diagnostic call helps us recommend the right scope for your situation."],
    ["Are you empanelled with any banks or institutions?", "Bank empanelment details are available on request during your initial consultation. Contact us directly for the current list of institutional affiliations."],
    ["Do you work with clients outside Adarsh Nagar and New Delhi?", "Our office is based in Adarsh Nagar and most of our clients are in New Delhi and the wider Delhi NCR region, but we also advise clients remotely across India, including export businesses with cross-border tax requirements."],
    ["How quickly will I get a response after submitting an enquiry?", "CA Sunil Malik's office responds to all enquiries — whether via the contact form, WhatsApp, or phone — within one business day."],
    ["Can you handle both personal income tax and company-level compliance?", "Yes. We handle individual ITR filing, HNI tax planning, and full corporate compliance — including GST, statutory audit, and ROC filings — often for the same family or business group."],
  ];
  return (
    <section style={{ background: "#181b20", padding: "100px 5%" }}>
      <div style={{ marginBottom: 48 }}>
        <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>COMMON QUESTIONS</div>
        <h2 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(32px,4.5vw,52px)", color: "#EFEFEA" }}>Before You Call.</h2>
      </div>
      <div style={{ maxWidth: 800 }}>
        {faqs.map(([q, a]) => (
          <div key={q} className="faq-item" style={{ borderBottom: "1px solid rgba(176,158,128,0.15)" }}>
            <button className="faq-question" onClick={(e) => window.toggleFaq?.(e.currentTarget)} aria-expanded="false" style={{ width: "100%", textAlign: "left", background: "none", border: "none", padding: "28px 0", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
              <span style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 18, color: "#EFEFEA" }}>{q}</span>
              <span className="faq-icon" style={{ fontFamily: "DM Mono, monospace", color: "#B09E80", fontSize: 18, flexShrink: 0, marginLeft: 16 }}>+</span>
            </button>
            <div className="faq-answer" style={{ display: "none", paddingBottom: 28, fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 14, color: "rgba(239,239,234,0.65)", lineHeight: 1.85, maxWidth: 680 }}>{a}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Signature() {
  return (
    <div id="signature-container" style={{ padding: "32px 0", borderTop: "1px solid #7a6e5e", marginTop: 32 }}>
      <svg id="signature-svg" viewBox="0 0 300 80" style={{ width: 220, height: 60, overflow: "visible" }}>
        <path id="sig-path" d="M10,50 C20,20 35,15 45,35 C50,45 48,55 40,58 C30,62 20,55 25,45 C30,35 50,30 70,40 C85,48 90,55 95,45 C100,35 98,25 110,30 C120,35 115,50 125,45 C135,40 140,25 155,35 C165,45 160,58 170,50 C180,42 185,30 200,38 C215,46 210,58 220,52 C230,46 235,32 250,40 C260,46 258,58 268,50 C275,44 278,35 288,42" fill="none" stroke="#B09E80" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 20, color: "#EFEFEA", marginTop: 8 }}>CA Sunil Malik</div>
      <div style={{ fontFamily: "DM Mono, monospace", fontSize: 8.5, letterSpacing: "0.25em", color: "#7a6e5e", marginTop: 4 }}>FCA · MANAGING PARTNER · MALIK SUNIL & COMPANY</div>
    </div>
  );
}
