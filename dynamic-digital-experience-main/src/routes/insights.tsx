import { Layout, TickerTape } from "@/components/Layout";
import { Helmet } from "react-helmet-async";

const articles: { title: string; body: string }[] = [
  { title: "Why More Businesses in Adarsh Nagar Are Switching Their CA Before Filing Season", body: `Every year, around January and February, we get a wave of calls from businesses in and around Adarsh Nagar who are unhappy with their current accountant — usually because a GST mismatch surfaced too late, or because nobody explained why their advance tax number changed from the previous quarter. Switching your CA mid-year feels riskier than it actually is. The transition mostly comes down to three things: getting access to your last two years of filings, a clean handover of your books, and a diagnostic review before any new work begins so nothing falls through the cracks. We've handled this switch for manufacturing units, small trading firms, and a few professional services partnerships based right here in Adarsh Nagar and across New Delhi, and the pattern is always the same — the businesses that switch early in the year, rather than waiting until the deadline panic, end up with cleaner filings and fewer notices. If your current CA can't explain a number on your own balance sheet in plain language, that's usually the first sign it's time for a second opinion.` },
  { title: "GST Notices Are Up Across Delhi NCR — Here's What's Actually Triggering Them", body: `We've noticed a clear uptick in GST scrutiny notices for small and mid-sized businesses across New Delhi this past year, and most of them trace back to one of three causes. The first is a mismatch between GSTR-1 and GSTR-3B that nobody reconciled monthly — it compounds quietly until the annual return flags it. The second is input tax credit claimed against a supplier who later got marked as non-compliant, which isn't always something you can control, but it is something you can monitor. The third, and most avoidable, is simply missing a return deadline by a few days and assuming the late fee is the only consequence — it usually isn't. For a CA practice based in Adarsh Nagar serving clients across New Delhi, this is daily work: reconciling returns before they become a department's problem rather than after. If you've received a notice already, don't ignore the response window — most can be resolved cleanly within it, but only if the reply is built on accurate reconciliation rather than a rushed explanation.` },
  { title: "Advance Tax Deadlines: A Founder's Checklist for FY Compliance", body: `Founders running a business for the first time almost always get advance tax wrong in year one — not because the concept is complicated, but because nobody tells them the four installment dates until a notice arrives. The schedule is fixed: 15% by mid-June, 45% by mid-September, 75% by mid-December, and 100% by mid-March, each cumulative on your estimated annual tax liability. The mistake we see most often in New Delhi startups is treating this as a year-end task instead of a quarterly one, which front-loads a huge cash outflow right when working capital is tightest. The fix is straightforward: re-estimate your projected income every quarter, not just once at the start of the year, especially if revenue is growing fast or seasonal. A founder who reviews this with their CA every quarter pays a more accurate amount each time and avoids the interest charged under Section 234B and 234C for underpayment. It's a small discipline that saves real money by March.` },
  { title: "Statutory Audit Season: What Lenders in Delhi Actually Look For in Your Books", body: `If you're applying for a term loan or working capital facility with a bank or NBFC in Delhi this year, your statutory audit report matters more than most founders realise — and not just the headline opinion. Lenders read the notes to accounts closely: related-party transactions, contingent liabilities, and how consistent your revenue recognition policy has been year over year. A clean, unqualified audit report with consistent accounting policies across three years carries far more weight than a single good year with shaky history. We work with several multi-location businesses across New Delhi preparing for exactly this kind of scrutiny — cleaning up related-party disclosures, tightening inventory valuation methods, and making sure debtor ageing schedules actually match the bank statements before the auditor signs off. The goal isn't just compliance; it's making your books tell a story a credit committee can approve quickly. If your last audit took longer than six weeks or raised more questions than it answered, that's usually a sign the underlying books need attention before the auditor ever gets involved.` },
  { title: "Choosing a Chartered Accountant in Adarsh Nagar: Questions Worth Asking Before You Sign", body: `Most business owners pick a CA the way they pick a plumber — on a referral, after a problem already exists. That works fine for simple filing, but for anything involving GST structuring, audit, or growth-stage compliance, it's worth asking a few sharper questions first. Ask how many clients in your specific industry they currently handle — a CA who mostly serves retail traders may not be the right fit for a manufacturing unit with transfer pricing exposure. Ask whether they review your numbers quarterly or only at filing deadlines; reactive accounting tends to cost more in penalties than it saves in fees. And ask directly about their ICAI registration and how long they've practiced from their current location — in a market like Adarsh Nagar and wider New Delhi, where new firms open every year, longevity and a verifiable registration number are still the simplest signals of reliability. A good CA should be able to answer all three without hesitation, and should welcome the questions rather than treat them as an inconvenience.` },
];

export default function Insights() {
  return (
    <Layout>
      <Helmet>
        <title>Insights | MSM Advisory — CA Notes from Adarsh Nagar, New Delhi</title>
        <meta name="description" content="Working notes from CA Sunil Malik on GST, audit, advance tax, and choosing a Chartered Accountant in Adarsh Nagar and New Delhi." />
        <meta property="og:url" content="/insights" />
        <link rel="canonical" href="/insights" />
      </Helmet>
      <section style={{ background: "#111317", padding: "140px 5% 80px" }} className="dark-section">
        <div style={{ maxWidth: 960, position: "relative", zIndex: 1 }}>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#7a6e5e", marginBottom: 16 }}>INSIGHTS</div>
          <h1 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(48px,6vw,88px)", color: "#EFEFEA", lineHeight: 1.05, letterSpacing: "-0.02em" }}>Working Notes from the Practice.</h1>
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 15, color: "rgba(239,239,234,0.7)", lineHeight: 1.85, marginTop: 32, maxWidth: 720 }}>
            Field notes on GST, audit, advance tax, and the working realities of running a Chartered Accountant practice in Adarsh Nagar, New Delhi — written by CA Sunil Malik.
          </p>
        </div>
      </section>

      {/* Featured */}
      <section style={{ background: "#181b20", padding: "80px 5%" }}>
        <div style={{ border: "1px solid #B09E80", padding: 56 }}>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#B09E80", marginBottom: 16 }}>FEATURED · {String(1).padStart(2, "0")}</div>
          <h2 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: "clamp(32px,4vw,52px)", color: "#EFEFEA", marginBottom: 24, marginTop: 0 }}>{articles[0].title}</h2>
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 14.5, color: "rgba(239,239,234,0.75)", lineHeight: 1.95, margin: 0 }}>{articles[0].body}</p>
        </div>
      </section>

      <TickerTape />

      {/* Grid */}
      <section style={{ background: "#111317", padding: "100px 5%" }} className="dark-section">
        <div className="four-col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: "rgba(176,158,128,0.15)", position: "relative", zIndex: 1 }}>
          {articles.slice(1).map((a, i) => (
            <article key={i} className="vertical-card" style={{ background: "#181b20", padding: 32 }}>
              <div style={{ fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.25em", color: "#7a6e5e", marginBottom: 12 }}>NOTE · {String(i + 2).padStart(2, "0")}</div>
              <h3 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 22, color: "#EFEFEA", marginBottom: 16, marginTop: 0 }}>{a.title}</h3>
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 300, fontSize: 13, color: "rgba(239,239,234,0.6)", lineHeight: 1.85, margin: 0 }}>{a.body}</p>
            </article>
          ))}
          <article className="vertical-card" style={{ background: "#181b20", padding: 32, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
            <div style={{ fontFamily: "DM Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "#B09E80", marginBottom: 12 }}>NOTE · 06</div>
            <h3 style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontWeight: 200, fontSize: 24, color: "#EFEFEA" }}>Coming Soon</h3>
            <div style={{ fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.25em", color: "#7a6e5e", marginTop: 8 }}>NEXT NOTE IN PREPARATION</div>
          </article>
        </div>
      </section>

      {/* Embedded regulatory line */}
      <section style={{ background: "#0d0f12", padding: "0", borderTop: "1px solid rgba(176,158,128,0.06)" }}>
        <div style={{ background: "#0d0f12", height: 40, display: "flex", alignItems: "center", overflow: "hidden" }}>
          <div style={{ fontFamily: "DM Mono, monospace", fontSize: 8, letterSpacing: "0.25em", color: "#7a6e5e", padding: "0 16px", whiteSpace: "nowrap", borderRight: "1px solid rgba(176,158,128,0.1)" }}>REGULATORY ALERTS</div>
          <div id="regulatory-ticker" style={{ flex: 1, overflow: "hidden" }} />
        </div>
      </section>
    </Layout>
  );
}
