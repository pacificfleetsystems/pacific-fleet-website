import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const MINING_REAL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663400635878/4zXmFMgwLAoz7nkjH4deen/pfs_mining_fleet_real_d60e6b66.jpg";

const plans = [
  {
    name: "Essential",
    badge: "",
    price: { au: "$29", nz: "$35" },
    period: "/ asset / month",
    contract: "36-month",
    desc: "GPS tracking, geofencing, and basic utilisation reporting. Ideal for light vehicles and small plant fleets.",
    features: [
      "Live GPS tracking (60s update)",
      "Geofence alerts (SMS + email)",
      "Basic utilisation reports",
      "Engine hours monitoring",
      "Mobile app access",
      "Email support",
    ],
    cta: "Get a Quote",
    highlight: false,
  },
  {
    name: "Professional",
    badge: "Most Popular",
    price: { au: "$49", nz: "$59" },
    period: "/ asset / month",
    contract: "36-month",
    desc: "Full CAN bus diagnostics, maintenance scheduling, and advanced reporting. The standard for heavy machinery operations.",
    features: [
      "Everything in Essential",
      "CAN bus diagnostics (fuel, load, fault codes)",
      "Maintenance scheduling by engine hours",
      "Idle time analysis and alerts",
      "Operator ID (RFID or PIN)",
      "Daily utilisation reports",
      "Priority phone + email support",
    ],
    cta: "Get a Quote",
    highlight: true,
  },
  {
    name: "Enterprise",
    badge: "",
    price: { au: "Custom", nz: "Custom" },
    period: "pricing",
    contract: "24, 36 or 60-month",
    desc: "For large fleets and complex operations. Custom integrations, dedicated account management, and volume pricing.",
    features: [
      "Everything in Professional",
      "Volume pricing (10+ assets)",
      "Custom reporting and dashboards",
      "API access for integrations",
      "Dedicated account manager",
      "On-site training and installation support",
      "SLA-backed uptime guarantee",
    ],
    cta: "Contact Us",
    highlight: false,
  },
];

const faqs = [
  {
    q: "Is there a minimum contract term?",
    a: "Yes. Our minimum contract term is 24 months. We also offer 36-month and 60-month contracts — longer terms come with lower monthly rates.",
  },
  {
    q: "What's included in the monthly subscription?",
    a: "Your subscription includes the hardware (device + SIM), platform access for unlimited users, all reports and alerts, and AU/NZ-based support. There are no per-user fees.",
  },
  {
    q: "Can I finance the hardware?",
    a: "Yes. We offer $0 upfront hardware financing through our approved finance partner. You pay a slightly higher monthly rate to cover the hardware cost over the contract term.",
  },
  {
    q: "How does pricing work for mixed fleets?",
    a: "Pricing is per asset per month. Different asset types may have different pricing depending on the device required. We'll provide a fixed monthly quote for your entire fleet.",
  },
  {
    q: "Are there any setup or installation fees?",
    a: "No setup fees. Installation is straightforward and we provide full guides and remote support. For large fleets, we can arrange on-site installation support.",
  },
  {
    q: "What happens at the end of my contract?",
    a: "At the end of your contract, you can renew on the same or updated terms, or return the hardware. We'll contact you 90 days before your contract end date.",
  },
];

export default function Pricing() {
  return (
    <div style={{ background: "var(--pfs-navy)", minHeight: "100vh", paddingBottom: "52px" }}>
      <Navbar />

      {/* Hero */}
      <section style={{ position: "relative", paddingTop: "10rem", paddingBottom: "5rem", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <img src={MINING_REAL} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(13,27,42,0.9)" }} />
        </div>
        <div className="container" style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: "700px", margin: "0 auto" }}>
          <div className="pfs-label" style={{ justifyContent: "center", marginBottom: "1.25rem" }}>Subscription Pricing</div>
          <h1 className="pfs-h2" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "1.25rem" }}>
            Simple, fixed monthly pricing.<br />
            <span className="pfs-orange-text">No surprises.</span>
          </h1>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "1rem", lineHeight: 1.7, color: "rgba(245,242,236,0.8)" }}>
            One fixed monthly rate per asset. Hardware, SIM, platform, and support — all included. Available in AUD and NZD.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", maxWidth: "1000px", margin: "0 auto" }}>
            {plans.map((plan) => (
              <div key={plan.name} className="pfs-card" style={{ padding: "2rem", position: "relative", border: plan.highlight ? "1px solid var(--pfs-orange)" : undefined, display: "flex", flexDirection: "column" }}>
                {plan.badge && (
                  <div style={{ position: "absolute", top: "-1px", left: "50%", transform: "translateX(-50%)", background: "var(--pfs-orange)", color: "#fff", fontFamily: "'Barlow', sans-serif", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.25rem 0.75rem", whiteSpace: "nowrap" }}>
                    {plan.badge}
                  </div>
                )}
                <div style={{ marginBottom: "1.5rem" }}>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.5rem", fontWeight: 700, marginBottom: "1rem" }}>{plan.name}</h3>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "0.25rem", marginBottom: "0.25rem" }}>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "2.5rem", fontWeight: 800, color: plan.highlight ? "var(--pfs-orange)" : "var(--pfs-white)", lineHeight: 1 }}>{plan.price.au}</span>
                    <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.82rem", color: "var(--pfs-silver)" }}>{plan.period}</span>
                  </div>
                  <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.72rem", color: "rgba(168,184,200,0.6)", marginBottom: "0.75rem" }}>
                    AUD · NZD {plan.price.nz} · {plan.contract}
                  </div>
                  <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.85rem", lineHeight: 1.6, color: "rgba(245,242,236,0.65)" }}>{plan.desc}</p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "2rem", flex: 1 }}>
                  {plan.features.map((f) => (
                    <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                      <CheckCircle2 size={13} style={{ color: "var(--pfs-orange)", flexShrink: 0, marginTop: "2px" }} />
                      <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.82rem", color: "rgba(245,242,236,0.8)" }}>{f}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href={plan.name === "Enterprise" ? "/contact" : "/quote"}
                  className="btn-primary"
                  style={{ justifyContent: "center", background: plan.highlight ? "var(--pfs-orange)" : "transparent", border: plan.highlight ? "none" : "1.5px solid rgba(255,255,255,0.3)", color: plan.highlight ? "#fff" : "var(--pfs-white)" }}
                >
                  {plan.cta} <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", fontFamily: "'Barlow', sans-serif", fontSize: "0.82rem", color: "rgba(168,184,200,0.5)", marginTop: "1.5rem" }}>
            Prices shown are per asset per month on a 36-month contract. 24-month and 60-month rates available.{" "}
            <Link href="/calculator" style={{ color: "var(--pfs-orange)", textDecoration: "none" }}>Calculate your ROI →</Link>
          </p>
        </div>
      </section>

      {/* What's included */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="pfs-label" style={{ justifyContent: "center", marginBottom: "1rem" }}>What's Included</div>
            <h2 className="pfs-h2">Everything. No hidden costs.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem", maxWidth: "900px", margin: "0 auto" }}>
            {[
              { title: "Hardware", desc: "Device + SIM card, pre-configured and ready to install." },
              { title: "Platform Access", desc: "Unlimited user logins. Web and mobile app. No per-seat fees." },
              { title: "All Reports", desc: "Utilisation, idle time, maintenance, geofence history — all included." },
              { title: "AU + NZ Support", desc: "Phone and email support from our Australian and New Zealand team." },
              { title: "Software Updates", desc: "Platform improvements and new features rolled out automatically." },
              { title: "SIM Data", desc: "Cellular data for device connectivity — included in your monthly rate." },
            ].map((item) => (
              <div key={item.title} className="pfs-card" style={{ padding: "1.5rem" }}>
                <div style={{ width: "3px", height: "18px", background: "var(--pfs-orange)", marginBottom: "0.75rem" }} />
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.5rem" }}>{item.title}</h3>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.82rem", lineHeight: 1.6, color: "rgba(245,242,236,0.65)" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Finance option */}
      <section className="pfs-section-sm" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }} className="lg:grid-cols-2 grid-cols-1">
            <div>
              <div className="pfs-label" style={{ marginBottom: "1rem" }}>$0 Upfront Finance</div>
              <h2 className="pfs-h2" style={{ marginBottom: "1rem" }}>No capital outlay required.</h2>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", lineHeight: 1.8, color: "rgba(245,242,236,0.75)", marginBottom: "1.5rem" }}>
                Finance your hardware through our approved partner and pay nothing upfront. The hardware cost is spread across your contract term and added to your monthly subscription rate.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {["No capital outlay", "Fixed monthly rate for the full contract term", "Finance subject to approval", "Available for all contract lengths"].map((t) => (
                  <div key={t} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <CheckCircle2 size={13} style={{ color: "var(--pfs-orange)", flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.875rem", color: "rgba(245,242,236,0.8)" }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="pfs-card" style={{ padding: "2rem" }}>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--pfs-silver)", marginBottom: "1rem" }}>Example: 10-asset fleet, 36 months</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {[
                  { label: "Monthly subscription (Professional)", value: "$490/mo" },
                  { label: "Hardware finance (10 × FMC650)", value: "$154/mo" },
                  { label: "Total monthly (AUD)", value: "$644/mo", highlight: true },
                  { label: "Upfront cost", value: "$0", highlight: true },
                ].map((row) => (
                  <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.5rem 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.82rem", color: "rgba(245,242,236,0.7)" }}>{row.label}</span>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.1rem", fontWeight: 700, color: row.highlight ? "var(--pfs-orange)" : "var(--pfs-white)" }}>{row.value}</span>
                  </div>
                ))}
              </div>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.72rem", color: "rgba(168,184,200,0.5)", marginTop: "1rem" }}>
                Indicative only. Finance subject to approval. Contact us for an exact quote.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="pfs-label" style={{ justifyContent: "center", marginBottom: "1rem" }}>Frequently Asked Questions</div>
            <h2 className="pfs-h2">Pricing questions, answered.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "1.25rem", maxWidth: "900px", margin: "0 auto" }}>
            {faqs.map((faq) => (
              <div key={faq.q} className="pfs-card" style={{ padding: "1.75rem" }}>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.75rem", color: "var(--pfs-white)" }}>{faq.q}</h3>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.875rem", lineHeight: 1.7, color: "rgba(245,242,236,0.65)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pfs-section-sm" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto" }}>
          <h2 className="pfs-h2" style={{ marginBottom: "1rem" }}>Get a fixed quote for your fleet.</h2>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", color: "rgba(245,242,236,0.7)", marginBottom: "2rem" }}>
            Tell us about your fleet and we'll have a fixed monthly quote back to you within 24 hours.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
            <Link href="/quote" className="btn-primary">Get a Quote <ArrowRight size={14} /></Link>
            <Link href="/calculator" className="btn-primary btn-secondary">Calculate ROI First</Link>
          </div>
        </div>
      </section>

      <Footer />
      <StickyBar />
    </div>
  );
}
