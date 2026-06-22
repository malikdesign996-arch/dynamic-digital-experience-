import { Helmet } from "react-helmet-async";
import { Layout, TickerTape } from "@/components/Layout";
import { QuoteWall, Signature } from "@/components/Sections";
import sunilAsset from "@/assets/sunil-malik.jpeg";
import meetingAsset from "@/assets/meeting.jpg";

export default function About() {
  const timeline = [
    ["2012", "Practice Founded", "Malik Sunil & Company established in Adarsh Nagar, New Delhi."],
    ["2015", "First Statutory Audit Mandate", "Multi-unit manufacturing client onboarded."],
    ["2018", "Entity Architecture Practice Launched", "LLP and Pvt Ltd conversions become a dedicated discipline."],
    ["2020", "Capital Advisory Added", "CMA data, DPIIT and term-loan readiness packages launched."],
    ["2022", "Cross-border Tax Practice", "DTAA structuring for export and UAE/Singapore-linked clients."],
    ["2024", "12+ Years · 847 Filings", "Zero compliance failures since inception."],
  ];
  return (
    <Layout>
      <Helmet>
        <title>About | MSM Advisory — CA Sunil Malik, Adarsh Nagar, New Delhi</title>
        <meta name="description" content="Malik Sunil & Company has operated as a Chartered Accountant practice in Adarsh Nagar, New Delhi since 2012." />
        <meta property="og:title" content="About — MSM Advisory" />
        <meta property="og:url" content="/about" />
        <link rel="canonical" href="/about" />
      </Helmet>
      <section style={{ background: "#111317", padding: "140px 5% 100px" }} className="dark-section">
        <div style={{ maxWidth: 960, position: "relative", zIndex: 1 }}>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>ABOUT THE FIRM</div>
          <h1 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(48px,6vw,88px)", color: "#EFEFEA", lineHeight: 1.05, letterSpacing: "-0.02em" }}>A Practice Built on Precision, Not Volume.</h1>
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 15, color: "rgba(239,239,234,0.7)", lineHeight: 1.85, marginTop: 32, maxWidth: 720 }}>
            Malik Sunil & Company has operated as a Chartered Accountant practice in Adarsh Nagar, New Delhi since 2012 — built on the belief that compliance, done properly, is a competitive advantage rather than a cost. We work with a curated number of clients each year so every mandate receives partner-level attention from CA Sunil Malik directly.
          </p>
        </div>
      </section>

      {/* Boardroom banner */}
      <section style={{ position: "relative", height: "70vh", minHeight: 480, overflow: "hidden", borderTop: "1px solid rgba(176,158,128,0.2)", borderBottom: "1px solid rgba(176,158,128,0.2)" }}>
        <img src={meetingAsset} alt="Malik Sunil & Company boardroom, Adarsh Nagar, New Delhi" loading="lazy" width={1920} height={1080} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(17,19,23,0.55) 0%, rgba(17,19,23,0.2) 50%, rgba(17,19,23,0.85) 100%)" }} />
        <div style={{ position: "absolute", left: "5%", bottom: "8%", right: "5%", maxWidth: 720 }}>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#B09E80", marginBottom: 16 }}>THE OFFICE · ADARSH NAGAR</div>
          <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(28px,3.6vw,52px)", color: "#EFEFEA", lineHeight: 1.15 }}>
            One room. One principal. Every file opened, read, and signed in the same chair since 2012.
          </div>
        </div>
      </section>

      <TickerTape />

      {/* Timeline */}
      <section style={{ background: "#181b20", padding: "100px 5%" }}>
        <div style={{ marginBottom: 56 }}>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>TWELVE YEARS</div>
          <h2 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(36px,4.5vw,56px)", color: "#EFEFEA" }}>Built Year by Year.</h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {timeline.map(([y, h, b], i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: 32, padding: "32px 0", borderTop: i ? "1px solid rgba(176,158,128,0.15)" : "none" }}>
              <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 36, color: "#B09E80" }}>{y}</div>
              <div>
                <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.25em", color: "#7a6e5e", marginBottom: 8 }}>{h.toUpperCase()}</div>
                <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 15, color: "rgba(239,239,234,0.75)", lineHeight: 1.85 }}>{b}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section style={{ background: "#111317", padding: "100px 5%" }} className="dark-section">
        <div className="four-col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: "rgba(176,158,128,0.15)", position: "relative", zIndex: 1 }}>
          {[
            ["PRECISION", "Numbers Are Not Approximations", "Every reconciliation, every disclosure, every footnote — checked, then rechecked. Precision is the only acceptable standard."],
            ["AUTHORITY", "Partner-Led, Always", "Every engagement is led by CA Sunil Malik. No junior hand-offs, no ambiguous chains of accountability."],
            ["TRUST", "12 Years, Zero Failures", "Continuous practice from one office, one principal, one standard — the simplest form of institutional trust."],
          ].map(([t, h, b]) => (
            <div key={t} style={{ background: "#181b20", padding: "44px 32px" }}>
              <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#B09E80", marginBottom: 24 }}>{t}</div>
              <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 24, color: "#EFEFEA", marginBottom: 16 }}>{h}</div>
              <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 13, color: "rgba(239,239,234,0.6)", lineHeight: 1.85 }}>{b}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section style={{ background: "#181b20", padding: "120px 5%" }}>
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div style={{ position: "relative", aspectRatio: "4/5" }} id="portrait-img" data-cursor-expand>
            <img src={sunilAsset} alt="CA Sunil Malik" loading="lazy" width={800} height={1000} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", border: "1px solid #B09E80" }} />
            <canvas id="aura-canvas" />
          </div>
          <div>
            <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>MANAGING PARTNER</div>
            <h2 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(40px,5vw,72px)", color: "#EFEFEA", marginBottom: 24 }}>CA Sunil Malik, FCA.</h2>
            <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 14, color: "rgba(239,239,234,0.7)", lineHeight: 1.85 }}>
              Fellow Chartered Accountant of the Institute of Chartered Accountants of India. Founder of Malik Sunil & Company. Twelve years of continuous practice from Adarsh Nagar — advising founders, family offices, and mid-market boards on the questions that actually move financial outcomes.
            </p>
            <Signature />
            <a href="https://in.linkedin.com/in/sunil-malik-49608356" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 24, padding: "12px 24px", border: "1px solid #B09E80", fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.25em", color: "#B09E80", textDecoration: "none" }}>VIEW LINKEDIN PROFILE ↗</a>
          </div>
        </div>
      </section>

      <QuoteWall />
    </Layout>
  );
}
