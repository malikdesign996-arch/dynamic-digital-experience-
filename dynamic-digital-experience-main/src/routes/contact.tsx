import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/Layout";
import { ProcessSection, FAQ } from "@/components/Sections";

const faqJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "Do you handle GST registration for new businesses?", acceptedAnswer: { "@type": "Answer", text: "Yes. We handle end-to-end GST registration, including new entity registration, amendments, and multi-state registration for businesses operating across Delhi NCR and beyond." } },
    { "@type": "Question", name: "What is your minimum engagement size?", acceptedAnswer: { "@type": "Answer", text: "We work with a range of mandates, from individual ITR filing to multi-crore corporate advisory. There is no fixed minimum." } },
    { "@type": "Question", name: "Do you work with clients outside Adarsh Nagar and New Delhi?", acceptedAnswer: { "@type": "Answer", text: "Our office is based in Adarsh Nagar and most clients are in New Delhi and Delhi NCR, but we also advise clients remotely across India." } },
  ],
});

export default function Contact() {
  return (
    <Layout>
      <Helmet>
        <title>Contact MSM Advisory | CA Sunil Malik, Adarsh Nagar, New Delhi</title>
        <meta name="description" content="Request a consultation with CA Sunil Malik. E1, Rajan Babu Road, Block D, Adarsh Nagar, New Delhi — 110033. +91 99531 80513." />
        <meta property="og:url" content="/contact" />
        <link rel="canonical" href="/contact" />
        <script type="application/ld+json">{faqJsonLd}</script>
      </Helmet>
      <section style={{ background: "#111317", padding: "140px 5% 60px" }} className="dark-section">
        <div style={{ maxWidth: 960, position: "relative", zIndex: 1 }}>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>CONTACT</div>
          <h1 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(48px,6vw,88px)", color: "#EFEFEA", lineHeight: 1.05, letterSpacing: "-0.02em" }}>Begin the Conversation.</h1>
        </div>
      </section>

      <section style={{ background: "#181b20", padding: "60px 5% 100px" }}>
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
          <div>
            <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#B09E80", marginBottom: 24 }}>REGISTERED OFFICE</div>
            <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 28, color: "#EFEFEA", lineHeight: 1.4 }}>E1, Rajan Babu Road,<br />Block D, Adarsh Nagar,<br />New Delhi — 110033</div>
            <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 12 }}>
              <a href="tel:+919953180513" style={{ fontFamily: "DM Mono, monospace", fontSize: 11, letterSpacing: "0.2em", color: "#B09E80", textDecoration: "none" }}>+91 99531 80513</a>
              <a href="mailto:sunilmalik.29@gmail.com" style={{ fontFamily: "DM Mono, monospace", fontSize: 10, letterSpacing: "0.2em", color: "#7a6e5e", textDecoration: "none" }}>sunilmalik.29@gmail.com</a>
              <a href="https://in.linkedin.com/in/sunil-malik-49608356" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "DM Mono, monospace", fontSize: 10, letterSpacing: "0.2em", color: "#7a6e5e", textDecoration: "none" }}>LINKEDIN — CA SUNIL MALIK ↗</a>
            </div>
            <div style={{ marginTop: 48, padding: 24, border: "1px solid rgba(176,158,128,0.2)" }}>
              <div style={{ fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.25em", color: "#7a6e5e", marginBottom: 8 }}>OFFICE HOURS</div>
              <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 14, color: "rgba(239,239,234,0.75)", lineHeight: 1.85 }}>Monday — Saturday<br />09:00 — 19:00 IST</div>
            </div>
          </div>
          <div>
            <ThreeStepForm />
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section style={{ background: "#0d0f12", padding: "0" }}>
        <div style={{ width: "100%", height: 360, border: "1px solid rgba(176,158,128,0.2)", position: "relative" }}>
          <iframe
            title="MSM Advisory Office — Adarsh Nagar"
            src="https://www.openstreetmap.org/export/embed.html?bbox=77.180%2C28.715%2C77.200%2C28.730&layer=mapnik&marker=28.7225%2C77.1900"
            style={{ width: "100%", height: "100%", border: 0, filter: "grayscale(100%) invert(0.92) contrast(0.9)" }}
            loading="lazy"
          />
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section style={{ background: "#EFEFEA", padding: "80px 5%", textAlign: "center" }}>
        <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>PREFER TO MESSAGE DIRECTLY?</div>
        <h2 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(28px,4vw,44px)", color: "#111317", marginBottom: 24 }}>Start the Conversation on WhatsApp.</h2>
        <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 14, color: "#3a3a38", maxWidth: 480, margin: "0 auto 32px", lineHeight: 1.85 }}>
          Most clients in New Delhi and Adarsh Nagar reach us first on WhatsApp. Send a message and CA Sunil Malik's office will respond within one business day.
        </div>
        <a href="https://wa.me/919953180513?text=Hello%20CA%20Sunil%20Malik%2C%20I%20would%20like%20to%20discuss%20my%20financial%20requirements." target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp" style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "18px 36px", background: "#111317", border: "1px solid #B09E80", textDecoration: "none" }}>
          <span style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.25em", color: "#B09E80" }}>MESSAGE ON WHATSAPP →</span>
        </a>
      </section>

      <ProcessSection />
      <FAQ />
    </Layout>
  );
}

function ThreeStepForm() {
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (res.ok) {
        form.style.display = "none";
        const s = document.getElementById("form-success");
        if (s) s.style.display = "block";
      }
    } catch {
      alert("Please try again or contact us directly.");
    }
  }
  return (
    <form id="msm-form" action="https://formspree.io/f/xbdvjjgv" method="POST" onSubmit={onSubmit}>
      <input type="hidden" name="_subject" value="New MSM Advisory Mandate" />
      <input type="hidden" name="_replyto" id="replyto-field" />
      <input type="text" name="_gotcha" style={{ display: "none" }} />
      <div style={{ display: "flex", gap: 8, marginBottom: 40 }}>
        <div className="step-dot" data-step="1" style={{ flex: 1, height: 1, background: "#B09E80" }} />
        <div className="step-dot" data-step="2" style={{ flex: 1, height: 1, background: "rgba(176,158,128,0.2)" }} />
        <div className="step-dot" data-step="3" style={{ flex: 1, height: 1, background: "rgba(176,158,128,0.2)" }} />
      </div>
      <div id="step-label" style={{ fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.25em", color: "#7a6e5e", marginBottom: 32 }}>STEP 1 OF 3</div>

      <div id="form-step-1">
        <h3 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 28, color: "#EFEFEA", marginBottom: 32 }}>Legal Entity Identification.</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <input name="entity_name" placeholder="Legal Entity Name" style={fi} />
          <select name="industry" style={{ ...fi, appearance: "none" }}>
            <option value="" style={{ background: "#111317" }}>Industry Sector</option>
            {["Manufacturing", "Technology", "Real Estate", "Healthcare", "Retail", "Export Import", "Other"].map((o) => <option key={o} value={o} style={{ background: "#111317" }}>{o}</option>)}
          </select>
          <select name="engagement_type" style={{ ...fi, appearance: "none" }}>
            <option value="" style={{ background: "#111317" }}>Nature of Engagement</option>
            {["Corporate Tax", "Statutory Audit", "Entity Architecture", "Capital Sourcing", "Comprehensive Advisory"].map((o) => <option key={o} value={o} style={{ background: "#111317" }}>{o}</option>)}
          </select>
        </div>
        <button type="button" onClick={() => window.nextStep?.(2)} className="btn-primary" style={btn}>CONTINUE →</button>
      </div>

      <div id="form-step-2" style={{ display: "none" }}>
        <h3 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 28, color: "#EFEFEA", marginBottom: 32 }}>Annual Turnover Classification.</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: "rgba(176,158,128,0.2)" }}>
          {[["MICRO", "Below ₹1 Cr"], ["SMALL", "₹1–5 Cr"], ["MID", "₹5–25 Cr"], ["GROWTH", "₹25–100 Cr"], ["ENTERPRISE", "₹100–500 Cr"], ["INSTITUTIONAL", "Above ₹500 Cr"]].map(([t, l]) => (
            <label key={l} className="turnover-tile" onClick={(e) => {
              document.querySelectorAll<HTMLElement>(".turnover-tile").forEach((x) => { x.style.background = "#111317"; x.style.border = "1px solid transparent"; });
              (e.currentTarget as HTMLElement).style.background = "rgba(176,158,128,0.08)";
              (e.currentTarget as HTMLElement).style.border = "1px solid #B09E80";
            }} style={{ padding: "24px 16px", background: "#111317", cursor: "pointer", border: "1px solid transparent" }}>
              <input type="radio" name="turnover" value={l} style={{ display: "none" }} />
              <div style={{ fontFamily: "DM Mono, monospace", fontSize: 7, letterSpacing: "0.2em", color: "#7a6e5e", marginBottom: 8 }}>{t}</div>
              <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 18, color: "#EFEFEA" }}>{l}</div>
            </label>
          ))}
        </div>
        <button type="button" onClick={() => window.nextStep?.(3)} className="btn-primary" style={btn}>CONTINUE →</button>
      </div>

      <div id="form-step-3" style={{ display: "none" }}>
        <h3 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 28, color: "#EFEFEA", marginBottom: 32 }}>Executive Verification Coordinates.</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <input name="full_name" placeholder="Full Name of Authorised Signatory" style={fi} />
          <input name="designation" placeholder="Designation" style={fi} />
          <input name="phone" placeholder="Direct Contact Number" style={fi} />
          <input name="email" type="email" placeholder="Corporate Email Address" onInput={(e) => { const r = document.getElementById("replyto-field") as HTMLInputElement | null; if (r) r.value = (e.target as HTMLInputElement).value; }} style={fi} />
          <textarea name="mandate_description" placeholder="Brief Mandate Description" rows={3} style={{ ...fi, resize: "none" }} />
        </div>
        <button type="submit" className="btn-primary" style={btn}>SUBMIT MANDATE →</button>
      </div>

      <div id="form-success" style={{ display: "none", textAlign: "center", padding: "60px 0" }}>
        <div style={{ width: 52, height: 52, border: "1px solid #B09E80", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
          <svg width="24" height="24" viewBox="0 0 24 24"><polyline points="4,12 9,17 20,6" fill="none" stroke="#B09E80" strokeWidth="1.5" /></svg>
        </div>
        <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 36, color: "#EFEFEA", marginBottom: 16 }}>Mandate Received.</div>
        <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 14, color: "#7a6e5e" }}>CA Sunil Malik's office will contact you within one business day.</div>
      </div>
    </form>
  );
}
const fi: React.CSSProperties = { padding: "16px 0", background: "transparent", border: "none", borderBottom: "1px solid rgba(176,158,128,0.4)", color: "#EFEFEA", fontFamily: "Inter, sans-serif", fontSize: 14, fontWeight: 300, outline: "none" };
const btn: React.CSSProperties = { marginTop: 32, padding: "20px 40px", background: "#B09E80", color: "#111317", border: "none", fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.25em", cursor: "pointer" };
