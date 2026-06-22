import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Layout, TickerTape } from "@/components/Layout";
import { HealthScanner } from "@/components/Sections";
import { useEffect } from "react";

export default function Services() {
  useEffect(() => {
    // ensure tax calendar gets rendered on this route
    const el = document.getElementById("tax-calendar");
    if (el && !el.children.length) {
      // run via effects hook already
    }
  }, []);

  const blocks = [
    { eb: "01 · DIRECT TAX", h: "Corporate Tax & Litigation", b: "Direct tax planning, advance tax sequencing, transfer pricing documentation, scrutiny representation, and appellate work before CIT(A) and ITAT. We specialise in tax positions that survive the assessment, not just the filing." },
    { eb: "02 · ASSURANCE", h: "Statutory Audit & Risk", b: "Risk-based statutory audit under the Companies Act 2013, tax audit under Section 44AB, GST audit, and internal financial controls reporting. Clean, defensible reports that strengthen lender and board confidence." },
    { eb: "03 · STRUCTURE", h: "Entity Architecture", b: "Proprietorship → LLP → Private Limited conversions, family business restructuring, succession planning, ESOP design, and HUF/trust architecture for multi-generational capital protection." },
    { eb: "04 · CAPITAL", h: "Capital Sourcing & Lender Readiness", b: "CMA data preparation, projected financials, DPIIT/Startup India recognition, 80-IAC tax holiday, and lender-ready documentation packages for term loans, working capital, and equity rounds." },
  ];

  return (
    <Layout>
      <Helmet>
        <title>Services | MSM Advisory — Tax, Audit, Entity & Capital Advisory in New Delhi</title>
        <meta name="description" content="Corporate Tax, Statutory Audit, Entity Architecture and Capital Sourcing — CA in Adarsh Nagar, New Delhi." />
        <meta property="og:url" content="/services" />
        <link rel="canonical" href="/services" />
      </Helmet>
      <section style={{ background: "#111317", padding: "140px 5% 80px" }} className="dark-section">
        <div style={{ maxWidth: 960, position: "relative", zIndex: 1 }}>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>SERVICES</div>
          <h1 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(48px,6vw,88px)", color: "#EFEFEA", lineHeight: 1.05, letterSpacing: "-0.02em" }}>Four Disciplines. One Standard of Care.</h1>
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 15, color: "rgba(239,239,234,0.7)", lineHeight: 1.85, marginTop: 32, maxWidth: 720 }}>
            From a single ITR to a full corporate restructuring, every mandate is led by CA Sunil Malik directly from our Adarsh Nagar office — the same partner-level standard across every engagement.
          </p>
        </div>
      </section>

      <HealthScanner />

      {/* Service blocks */}
      <section style={{ background: "#181b20", padding: "100px 5%" }}>
        {blocks.map((s, i) => (
          <div key={s.eb} style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 48, padding: "48px 0", borderTop: i ? "1px solid rgba(176,158,128,0.15)" : "none" }} className="two-col">
            <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#B09E80" }}>{s.eb}</div>
            <div>
              <h2 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(28px,3.5vw,44px)", color: "#EFEFEA", marginBottom: 16, marginTop: 0 }}>{s.h}</h2>
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 14, color: "rgba(239,239,234,0.7)", lineHeight: 1.85, maxWidth: 720 }}>{s.b}</p>
            </div>
          </div>
        ))}
      </section>

      <TickerTape />

      {/* Tax Calendar */}
      <section style={{ background: "#111317", padding: "100px 5%" }} className="dark-section">
        <div style={{ marginBottom: 40, position: "relative", zIndex: 1 }}>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>STATUTORY CALENDAR</div>
          <h2 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(32px,4.5vw,52px)", color: "#EFEFEA" }}>Every Deadline. Mapped.</h2>
        </div>
        <div id="tax-calendar" style={{ position: "relative", zIndex: 1 }} />
      </section>

      {/* CTA */}
      <section style={{ background: "#181b20", padding: "120px 5%", textAlign: "center" }}>
        <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>BEGIN AN ENGAGEMENT</div>
        <h2 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(36px,5vw,64px)", color: "#EFEFEA", marginBottom: 32 }}>The Diagnostic Call Is Always Free.</h2>
        <Link to="/contact" className="btn-primary" style={{ display: "inline-block", padding: "20px 40px", background: "#B09E80", color: "#111317", fontFamily: "DM Mono, monospace", fontSize: 10, letterSpacing: "0.3em", textDecoration: "none" }}>REQUEST AN INVITATION →</Link>
      </section>
    </Layout>
  );
}
