import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Layout, TickerTape } from "@/components/Layout";
import { HealthScanner, CaseStudies, QuoteWall, Signature } from "@/components/Sections";
import sunilAsset from "@/assets/sunil-malik.jpeg";
import notebookAsset from "@/assets/notebook-plan.jpg";

export default function Home() {
  return (
    <Layout>
      <Helmet>
        <title>MSM Advisory | Best CA in Adarsh Nagar, Delhi | CA Sunil Malik</title>
        <meta name="description" content="MSM Advisory — Malik Sunil & Company. Widely regarded among the best CA firms in Adarsh Nagar, Delhi, serving New Delhi for 12+ years in Corporate Tax, GST, Statutory Audit, Entity Architecture and Capital Advisory." />
        <meta property="og:title" content="MSM Advisory | Best CA in Adarsh Nagar, Delhi & New Delhi | CA Sunil Malik" />
        <meta property="og:description" content="Institutional-grade CA advisory based in Adarsh Nagar, serving New Delhi for 12+ years." />
        <meta property="og:url" content="/" />
        <link rel="canonical" href="/" />
      </Helmet>
      {/* HERO */}
      <section style={{ background: "#111317", minHeight: "100vh", position: "relative", display: "flex", alignItems: "center", padding: "80px 5%", overflow: "hidden" }}>
        <canvas id="hero-canvas" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "auto" }} />
        <div className="hero-grid" style={{ position: "relative", zIndex: 2, display: "grid", gridTemplateColumns: "58% 42%", gap: 48, width: "100%", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "DM Mono, monospace", fontSize: 10, letterSpacing: "0.3em", color: "#B09E80", marginBottom: 16 }}>MSM ADVISORY · NEW DELHI · EST. 2012</div>
            <div id="typewriter-tagline" style={{ fontFamily: "DM Mono, monospace", fontSize: 11, letterSpacing: "0.25em", color: "#7a6e5e", minHeight: 20, marginBottom: 24 }} />
            <h1 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(48px,6.5vw,96px)", color: "#EFEFEA", lineHeight: 1.05, letterSpacing: "-0.02em", margin: 0 }}>
              Twelve Years of Financial <span style={{ color: "#B09E80" }}>Clarity.</span> Held to a Standard Few Firms Meet.
            </h1>
            <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 14, color: "rgba(239,239,234,0.7)", lineHeight: 1.85, maxWidth: 560, marginTop: 32 }}>
              Malik Sunil & Company is a Chartered Accountant practice in Adarsh Nagar, New Delhi — advising ambitious enterprises on corporate tax, GST, statutory audit, entity architecture and capital strategy since 2012.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: 40, flexWrap: "wrap" }}>
              <Link to="/contact" className="btn-primary" style={{ padding: "18px 32px", background: "#B09E80", color: "#111317", fontFamily: "DM Mono, monospace", fontSize: 10, letterSpacing: "0.25em", textDecoration: "none" }}>REQUEST AN INVITATION</Link>
              <Link to="/services" className="btn-ghost" style={{ padding: "18px 32px", background: "transparent", color: "#B09E80", border: "1px solid #B09E80", fontFamily: "DM Mono, monospace", fontSize: 10, letterSpacing: "0.25em", textDecoration: "none" }}>VIEW PRACTICE AREAS</Link>
            </div>
          </div>
          <div style={{ position: "relative", aspectRatio: "4/5" }} data-cursor-expand id="portrait-img">
            <img src={sunilAsset} alt="CA Sunil Malik — Managing Partner, Malik Sunil & Company" loading="eager" width={920} height={1150} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", border: "1px solid #B09E80" }} />
            <canvas id="aura-canvas" />
            <div style={{ position: "absolute", bottom: -1, left: -1, right: -1, padding: "12px 16px", background: "rgba(17,19,23,0.85)", borderTop: "1px solid #B09E80", display: "flex", justifyContent: "space-between", fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.25em", color: "#B09E80" }}>
              <span>CA SUNIL MALIK · FCA</span><span>MANAGING PARTNER</span>
            </div>
          </div>
        </div>
      </section>

      {/* STAT BANNER */}
      <section style={{ background: "#181b20", padding: "60px 5%", borderTop: "1px solid rgba(176,158,128,0.1)", borderBottom: "1px solid rgba(176,158,128,0.1)" }}>
        <div className="four-col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 48, textAlign: "center" }}>
          {[
            { f: "12+", l: "Years of Institutional Rigor" },
            { f: "50", l: "₹50 Cr+ Portfolio Scope", prefix: "₹", suffix: " Cr+" },
            { f: "99.4", l: "Client Retention Rate", suffix: "%" },
          ].map((s) => (
            <div key={s.l}>
              <div data-final={s.f} style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(48px,6vw,84px)", color: "#B09E80", lineHeight: 1 }}>0{s.suffix || ""}</div>
              <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginTop: 16 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section style={{ background: "#111317", padding: "120px 5%", position: "relative" }} className="dark-section">
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 64 }}>
            <div>
              <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>WHO WE SERVE</div>
              <h2 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(36px,4.5vw,56px)", color: "#EFEFEA", margin: 0, lineHeight: 1.1 }}>
                A Selective <span style={{ color: "#B09E80" }}>Clientele.</span>
              </h2>
            </div>
            <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 13, color: "rgba(239,239,234,0.55)", lineHeight: 1.8, maxWidth: 420 }}>
              Eight verticals. Twelve years. Every engagement reviewed and signed personally by the managing partner.
            </div>
          </div>
          <div className="four-col" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "rgba(176,158,128,0.15)" }}>
            {[
              ["01", "Manufacturing & MSME", "Multi-unit factories, supply-chain audits, GST input-credit reconciliation across state lines."],
              ["02", "Real Estate & Developers", "RERA compliance, project costing, JV structuring across Delhi NCR and Tier-II markets."],
              ["03", "Technology Startups", "DPIIT recognition, ESOP architecture, Section 80-IAC tax holidays, funding-round due diligence."],
              ["04", "Healthcare & Clinics", "Multi-location books, doctor-partnership LLPs, capital expenditure planning for diagnostic centres."],
              ["05", "Retail & E-commerce", "Marketplace reconciliation, TCS recovery, inventory valuation, omni-channel GST compliance."],
              ["06", "Exporters & Cross-Border", "DTAA structuring, FEMA advisory, UAE & Singapore entity coordination, EEFC accounts."],
              ["07", "Family Offices & HNIs", "Succession planning, trust structures, residential-status optimisation, estate consolidation."],
              ["08", "Professional Firms", "Architects, law firms, consulting practices — partnership conversions and statutory audits."],
            ].map(([n, h, b]) => (
              <div key={n} className="vertical-card" data-tilt style={{ background: "#181b20", padding: "40px 28px" }}>
                <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.2em", color: "#B09E80", marginBottom: 20 }}>{n}</div>
                <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 22, color: "#EFEFEA", marginBottom: 14, lineHeight: 1.2 }}>{h}</div>
                <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 12, color: "rgba(239,239,234,0.6)", lineHeight: 1.8 }}>{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TickerTape />
      <HealthScanner />


      {/* Practice Matrix */}
      <section style={{ background: "#111317", padding: "100px 5%" }} className="dark-section">
        <div style={{ marginBottom: 56, position: "relative", zIndex: 1 }}>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>PRACTICE MATRIX</div>
          <h2 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(36px,4.5vw,56px)", color: "#EFEFEA" }}>Four Disciplines. One Standard.</h2>
        </div>
        <div className="four-col" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "rgba(176,158,128,0.15)", position: "relative", zIndex: 1 }}>
          {[
            ["01", "Corporate Tax", "Direct tax planning, advance tax structuring, and litigation support for growing Indian enterprises."],
            ["02", "Statutory Audit", "Independent risk-based audits that lenders and boards trust. Clean reports, year over year."],
            ["03", "Entity Architecture", "Proprietorship to LLP to Private Limited — structured for tax efficiency and succession."],
            ["04", "Capital Sourcing", "CMA data, DPIIT recognition, and lender-ready financials for term loans and equity rounds."],
          ].map(([n, h, b]) => (
            <div key={n} className="vertical-card" data-tilt style={{ background: "#181b20", padding: "44px 32px" }}>
              <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.2em", color: "#7a6e5e", marginBottom: 24 }}>{n}</div>
              <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 24, color: "#EFEFEA", marginBottom: 16 }}>{h}</div>
              <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 13, color: "rgba(239,239,234,0.6)", lineHeight: 1.85 }}>{b}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Engagement Process — compact strip */}
      <section style={{ background: "#181b20", padding: "48px 5%", borderTop: "1px solid rgba(176,158,128,0.12)", borderBottom: "1px solid rgba(176,158,128,0.12)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, alignItems: "center" }} className="four-col">
          {[
            ["I.", "Introductory Call", "30-minute call with the principal."],
            ["II.", "Scoping Note", "Written engagement letter within 48 hrs."],
            ["III.", "Onboarding", "Document checklist, secure portal access."],
            ["IV.", "Continuous Filing", "Calendar-driven compliance, signed personally."],
          ].map(([n, h, b]) => (
            <div key={n as string} style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 22, color: "#B09E80", lineHeight: 1, minWidth: 28 }}>{n}</div>
              <div>
                <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.25em", color: "#EFEFEA", marginBottom: 6 }}>{(h as string).toUpperCase()}</div>
                <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 12, color: "rgba(239,239,234,0.55)", lineHeight: 1.6 }}>{b}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      

      <CaseStudies />
      <QuoteWall />

      {/* The Principal */}
      <section style={{ background: "#181b20", padding: "120px 5%" }}>
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>THE PRINCIPAL</div>
            <h2 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(36px,4.5vw,56px)", color: "#EFEFEA", marginBottom: 24 }}>CA Sunil Malik, FCA.</h2>
            <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 14, color: "rgba(239,239,234,0.7)", lineHeight: 1.85, marginBottom: 16 }}>
              Founder and managing partner of Malik Sunil & Company. ICAI Fellow Chartered Accountant. Twelve years of continuous practice from Adarsh Nagar, New Delhi — advising founders, family offices, and mid-market enterprises across manufacturing, technology, real estate, healthcare, retail, and cross-border trade.
            </p>
            <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 14, color: "rgba(239,239,234,0.6)", lineHeight: 1.85 }}>
              Every engagement is led personally. Every filing carries his signature.
            </p>
            <Signature />
            <a href="https://in.linkedin.com/in/sunil-malik-49608356" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 24, padding: "12px 24px", border: "1px solid #B09E80", fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.25em", color: "#B09E80", textDecoration: "none" }}>VIEW LINKEDIN PROFILE ↗</a>
          </div>
          <div>
            <img src={notebookAsset} alt="MSM Advisory financial planning notebook" loading="lazy" width={1400} height={820} style={{ width: "100%", border: "1px solid #B09E80" }} />
          </div>
        </div>
      </section>
    </Layout>
  );
}
