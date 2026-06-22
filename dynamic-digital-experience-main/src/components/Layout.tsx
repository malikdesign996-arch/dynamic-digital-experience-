import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { useMSMEffects } from "@/lib/msm-effects";

export function Layout({ children }: { children: ReactNode }) {
  useMSMEffects();
  return (
    <>
      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, height: 72, background: "rgba(17,19,23,0.88)", backdropFilter: "blur(24px)", borderBottom: "1px solid rgba(176,158,128,0.07)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 5%", zIndex: 1000 }}>
        <div>
          <Link to="/" style={{ textDecoration: "none" }}>
            <div id="msm-logo" style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 16, color: "#EFEFEA" }}>MSM Advisory</div>
            <div id="msm-logo-sub" style={{ fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.25em", color: "#7a6e5e", marginTop: 2 }}>MALIK SUNIL & COMPANY · CA SUNIL MALIK</div>
          </Link>
        </div>
        <div className="nav-center" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div id="nav-clock" style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.2em", color: "#B09E80" }} />
          <div id="ca-availability" />
          <div id="market-strip" style={{ display: "flex", gap: 16 }}>
            <div id="market-0" />
            <div id="market-1" />
            <div id="market-2" />
          </div>
        </div>
        <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <Link to="/about" style={navLink}>ABOUT</Link>
          <Link to="/services" style={navLink}>SERVICES</Link>
          <Link to="/clientele" style={navLink}>CLIENTELE</Link>
          <Link to="/insights" style={navLink}>INSIGHTS</Link>
          <Link to="/contact" style={navLink}>CONTACT</Link>
          <button id="sound-btn" onClick={() => window.toggleSound?.()} aria-label="Toggle ambient sound" style={{ background: "transparent", border: "1px solid rgba(176,158,128,0.2)", padding: "8px 12px", cursor: "pointer", fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.2em", color: "#7a6e5e" }}>♪ OFF</button>
          <Link to="/contact" className="btn-primary" style={{ padding: "12px 24px", background: "#B09E80", color: "#111317", fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.2em", textDecoration: "none" }}>REQUEST INVITATION</Link>
        </div>
        <button id="hamburger" onClick={() => window.openMobileMenu?.()} style={{ display: "none", flexDirection: "column", gap: 6, background: "transparent", border: "none", cursor: "pointer", padding: 8 }}>
          <span style={{ width: 24, height: 1, background: "#B09E80", display: "block" }} />
          <span style={{ width: 24, height: 1, background: "#B09E80", display: "block" }} />
          <span style={{ width: 24, height: 1, background: "#B09E80", display: "block" }} />
        </button>
      </nav>

      {/* Regulatory ticker */}
      <div style={{ marginTop: 72, background: "#0d0f12", borderBottom: "1px solid rgba(176,158,128,0.06)", height: 32, display: "flex", alignItems: "center", overflow: "hidden" }}>
        <div style={{ fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.25em", color: "#7a6e5e", padding: "0 16px", whiteSpace: "nowrap", borderRight: "1px solid rgba(176,158,128,0.1)" }}>REGULATORY ALERTS</div>
        <div id="regulatory-ticker" style={{ flex: 1, overflow: "hidden" }} />
      </div>

      {/* Audio */}
      <audio id="ambient-audio" loop style={{ display: "none" }}>
        <source src="/audio/ambient.mp3" type="audio/mpeg" />
      </audio>

      {/* Side rails */}
      <div className="left-rail"><div className="rail-text">MSM ADVISORY · MALIK SUNIL & COMPANY · ICAI REGISTERED</div></div>
      <div className="right-rail"><div className="rail-text">CA SUNIL MALIK · FCA · NEW DELHI · EST. 2012</div></div>

      <main>{children}</main>

      {/* WhatsApp */}
      <a id="whatsapp-btn" href="https://wa.me/919953180513?text=Hello%20CA%20Sunil%20Malik%2C%20I%20would%20like%20to%20discuss%20my%20financial%20requirements." target="_blank" rel="noopener noreferrer" style={{ position: "fixed", left: 40, bottom: 48, zIndex: 300, background: "#111317", border: "1px solid #B09E80", padding: "12px 20px", textDecoration: "none", display: "flex", flexDirection: "column", gap: 4 }}>
        <span style={{ fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.25em", color: "#7a6e5e" }}>QUICK CONNECT</span>
        <span style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.2em", color: "#B09E80" }}>+91 99531 80513</span>
      </a>

      {/* Mobile menu */}
      <div id="mobile-menu" style={{ position: "fixed", inset: 0, background: "#111317", zIndex: 999997, display: "flex", flexDirection: "column", justifyContent: "center", padding: "5%", opacity: 0, pointerEvents: "none", transition: "opacity 0.5s" }}>
        <button onClick={() => window.closeMobileMenu?.()} style={{ position: "absolute", top: 24, right: 24, background: "transparent", border: "none", cursor: "pointer" }}>
          <svg width="24" height="24" viewBox="0 0 24 24"><line x1="4" y1="4" x2="20" y2="20" stroke="#B09E80" strokeWidth="1" /><line x1="20" y1="4" x2="4" y2="20" stroke="#B09E80" strokeWidth="1" /></svg>
        </button>
        <nav>
          {[
            { to: "/", n: "01", l: "Home" }, { to: "/about", n: "02", l: "About Us" }, { to: "/services", n: "03", l: "Services" },
            { to: "/clientele", n: "04", l: "Clientele" }, { to: "/insights", n: "05", l: "Insights" }, { to: "/contact", n: "06", l: "Contact" },
          ].map((i) => (
            <Link key={i.to} to={i.to} onClick={() => window.closeMobileMenu?.()} style={{ display: "block", fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(28px,7vw,56px)", color: "#EFEFEA", textDecoration: "none", padding: "12px 0", borderBottom: "1px solid rgba(176,158,128,0.1)" }}>{i.n} · {i.l}</Link>
          ))}
        </nav>
        <div style={{ marginTop: 40 }}>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.25em", color: "#B09E80" }}>+91 99531 80513</div>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.2em", color: "#7a6e5e", marginTop: 8 }}>sunilmalik.29@gmail.com</div>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ background: "#0d0f12", borderTop: "1px solid #B09E80", padding: "80px 5% 40px" }}>
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 48, marginBottom: 64 }}>
          <div>
            <div style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 20, color: "#EFEFEA", marginBottom: 8 }}>MSM Advisory</div>
            <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 13, color: "#7a6e5e", lineHeight: 1.85 }}>Malik Sunil & Company. Institutional-grade CA advisory. ICAI Registered. Est. 2012.</div>
          </div>
          <div>
            <div style={footerH}>PRACTICE AREAS</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["Corporate Tax", "Statutory Audit", "Entity Architecture", "Capital Sourcing"].map((s) => (
                <Link key={s} to="/services" style={footerLink}>{s}</Link>
              ))}
            </div>
          </div>
          <div>
            <div style={footerH}>THE FIRM</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Link to="/" style={footerLink}>Home</Link>
              <Link to="/about" style={footerLink}>About Us</Link>
              <Link to="/clientele" style={footerLink}>Clientele</Link>
              <Link to="/insights" style={footerLink}>Insights</Link>
              <Link to="/contact" style={footerLink}>Contact</Link>
              <a href="https://in.linkedin.com/in/sunil-malik-49608356" target="_blank" rel="noopener noreferrer" style={footerLink}>LinkedIn — CA Sunil Malik ↗</a>
            </div>
          </div>
          <div>
            <div style={footerH}>REGISTERED OFFICE</div>
            <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 13, color: "#7a6e5e", lineHeight: 1.85 }}>E1, Rajan Babu Road<br />Block D, Adarsh Nagar<br />New Delhi — 110033</div>
            <div style={{ marginTop: 16 }}>
              <a href="tel:+919953180513" style={{ fontFamily: "DM Mono, monospace", fontSize: 9, color: "#B09E80", textDecoration: "none", display: "block", marginBottom: 4 }}>+91 99531 80513</a>
              <a href="mailto:sunilmalik.29@gmail.com" style={{ fontFamily: "DM Mono, monospace", fontSize: 9, color: "#7a6e5e", textDecoration: "none" }}>sunilmalik.29@gmail.com</a>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(176,158,128,0.1)", paddingTop: 40, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 32 }}>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.2em", color: "#7a6e5e", lineHeight: 2 }}>All engagements subject to ICAI Code of Ethics</div>
          <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 12, color: "rgba(122,110,94,0.6)", lineHeight: 1.85 }}>The content of this website is for informational purposes only and does not constitute legal, financial or tax advice. All client information is held in strict professional confidence in accordance with ICAI regulations.</div>
        </div>
        <div style={{ borderTop: "1px solid rgba(176,158,128,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.2em", color: "rgba(176,158,128,0.4)" }}>© 2025 MALIK SUNIL & COMPANY · MSM ADVISORY · ICAI REGISTERED · NEW DELHI · EST. 2012</div>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 7, letterSpacing: "0.2em", color: "rgba(176,158,128,0.2)" }}>POWERED BY malikravi0005@gmail.com</div>
        </div>
      </footer>
    </>
  );
}

const navLink: React.CSSProperties = { fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.25em", color: "#7a6e5e", textDecoration: "none" };
const footerH: React.CSSProperties = { fontFamily: "DM Mono, monospace", fontSize: 8.5, letterSpacing: "0.25em", color: "#B09E80", marginBottom: 16 };
const footerLink: React.CSSProperties = { fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 13, color: "#7a6e5e", textDecoration: "none" };

export function TickerTape() {
  const txt = "★ 12+ YEARS OF INSTITUTIONAL TRUST  ·  ★ ₹50 CR+ PORTFOLIO MANAGED  ·  ★ ICAI REGISTERED FIRM  ·  ★ 99.4% CLIENT RETENTION  ·  ★ NEW DELHI  ·  ★ EST. 2012  ·  ★ CA SUNIL MALIK FCA  ·  ★ DIRECT TAX  ·  ★ STATUTORY AUDIT  ·  ★ CORPORATE ADVISORY  ·  ";
  return (
    <div style={{ overflow: "hidden", height: 48, background: "#111317", borderTop: "1px solid rgba(176,158,128,0.06)", borderBottom: "1px solid rgba(176,158,128,0.06)", display: "flex", alignItems: "center" }}>
      <div style={{ display: "inline-block", animation: "ticker 30s linear infinite", whiteSpace: "nowrap", fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.25em", color: "#B09E80" }}>
        {txt}{txt}
      </div>
    </div>
  );
}
