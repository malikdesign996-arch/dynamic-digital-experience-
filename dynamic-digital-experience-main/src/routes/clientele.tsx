import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/Layout";
import { CaseStudies } from "@/components/Sections";

const verticals = [
  ["01 · REAL ESTATE", "Real Estate & Construction", "RERA-linked revenue recognition, joint development agreements, and input tax credit on construction inputs are where most builders lose money to avoidable mistakes. We structure for both.", "CASE: ₹2.1 CR RESTRUCTURED — FAMILY BUILDER GROUP"],
  ["02 · STARTUPS", "Startups & DPIIT-Recognised Entities", "DPIIT recognition, 80-IAC tax holiday eligibility, and ESOP structuring need to be right from day one — fixing them later costs founders equity and time.", "CASE: ₹5 CR FUNDED — TECHNOLOGY STARTUP"],
  ["03 · MANUFACTURING", "Manufacturing & Industrial", "Transfer pricing exposure, inventory valuation under Ind AS, and GST on inter-state stock transfers are the three places manufacturing margins quietly erode.", "CASE: ₹43L SAVED — TRANSFER PRICING RESTRUCTURE"],
  ["04 · EXPORT / FEMA", "Export & FEMA-Regulated Trade", "FEMA compliance on foreign remittances, DTAA optimisation, and export incentive claims under RoDTEP require a CA who reads cross-border rules, not just domestic ones.", "CASE: 22% TAX REDUCTION — UAE/SINGAPORE EXPORT ENTERPRISE"],
  ["05 · HNI FAMILY OFFICES", "HNI & Family Office Structuring", "Multi-generational wealth needs succession planning, capital gains sequencing, and entity structuring that survives a change in family leadership — not just annual filing.", "CASE: TWO-GENERATION SUCCESSION PLAN EXECUTED"],
  ["06 · PROFESSIONAL SERVICES", "Professional Services Firms", "Partnership remuneration structuring, presumptive taxation eligibility, and GST on professional fees billed across states are routinely misfiled by generalist accountants.", "CASE: PARTNERSHIP RESTRUCTURED FOR LOWER EFFECTIVE TAX"],
  ["07 · HEALTHCARE", "Healthcare & Multi-Unit Clinics", "Multi-location clinics need consolidated statutory audit, GST exemption boundaries on medical services, and clean books that lenders trust before approving expansion finance.", "CASE: ZERO QUALIFICATIONS — ₹15 CR TERM LOAN SECURED"],
  ["08 · RETAIL", "Retail & Trading Businesses", "High-volume, low-margin retail lives and dies on GST reconciliation accuracy and inventory tracking — the two areas where most local retailers face the heaviest notices.", "CASE: GST NOTICE RESOLVED WITH ZERO PENALTY"],
];

export default function Clientele() {
  return (
    <Layout>
      <Helmet>
        <title>Clientele | MSM Advisory — Sectors We Serve in New Delhi</title>
        <meta name="description" content="We don't speak in generic services. We speak in your sector. Eight verticals served by MSM Advisory." />
        <meta property="og:url" content="/clientele" />
        <link rel="canonical" href="/clientele" />
      </Helmet>
      <section style={{ background: "#111317", padding: "140px 5% 80px" }} className="dark-section">
        <div style={{ maxWidth: 960, position: "relative", zIndex: 1 }}>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>WHO WE SERVE</div>
          <h1 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(40px,5.5vw,80px)", color: "#EFEFEA", lineHeight: 1.05, letterSpacing: "-0.02em" }}>We Don't Speak in Generic Services. We Speak in Your Sector.</h1>
        </div>
      </section>

      <section style={{ background: "#111317", padding: "60px 5% 100px" }}>
        <div className="four-col vertical-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "rgba(176,158,128,0.12)" }}>
          {verticals.map(([t, h, b, c]) => (
            <div key={t} className="vertical-card" style={{ background: "#181b20", padding: "36px 28px" }}>
              <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.2em", color: "#7a6e5e", marginBottom: 16 }}>{t}</div>
              <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 22, color: "#EFEFEA", marginBottom: 12 }}>{h}</div>
              <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 13, color: "rgba(239,239,234,0.6)", lineHeight: 1.85, marginBottom: 16 }}>{b}</div>
              <div style={{ fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.15em", color: "#B09E80" }}>{c}</div>
            </div>
          ))}
        </div>
      </section>

      <CaseStudies />
    </Layout>
  );
}
