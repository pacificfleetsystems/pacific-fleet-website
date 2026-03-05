import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const MINING_REAL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663400635878/4zXmFMgwLAoz7nkjH4deen/pfs_mining_fleet_real_d60e6b66.jpg";
const CONSTRUCTION = "https://d2xsxph8kpxj0f.cloudfront.net/310519663400635878/4zXmFMgwLAoz7nkjH4deen/pfs_construction_real_c0734b00.jpg";

const platformFeatures = [
  { title: "Single Source of Truth", desc: "All your assets — owned, hired, any brand — on one dashboard. No more switching between portals." },
  { title: "Real-Time Updates", desc: "Asset positions update every 30 seconds. Live alerts for geofence breaches, idle time, and fault codes." },
  { title: "CAN Bus Integration", desc: "Deep engine data from Cat, Komatsu, Hitachi, Liebherr, and more. Fuel, load, fault codes — direct from the ECU." },
  { title: "Theft Recovery", desc: "GPS history for insurance claims. Geofence alerts. Proven recovery in QLD and WA." },
  { title: "Remote Coverage", desc: "Designed for low-coverage regions. External antennas, controlled SIM connectivity, satellite fallback options." },
  { title: "Maintenance Intelligence", desc: "Service reminders based on actual engine hours. Reduce unplanned breakdowns by up to 30%." },
];

const canBusData = [
  "Fuel consumption (L/hr)", "Engine load %", "Fault codes (DTC)", "Operating hours",
  "Coolant temperature", "Hydraulic pressure", "Idle time analysis", "Service interval triggers",
];

const hardware = [
  {
    model: "FMC650 Heavy Duty",
    badge: "Primary",
    use: "Mining trucks, excavators, loaders",
    features: ["CAN bus + OBD2 + hardwired", "External antenna support", "IP67 dust and water proof", "Full diagnostics + theft recovery"],
    price: "AUD $555",
    finance: "$0 upfront via finance partner",
    highlight: true,
  },
  {
    model: "FTC305 Advanced LTE",
    badge: "Remote Sites",
    use: "Remote sites, full LTE diagnostics",
    features: ["Advanced LTE connectivity", "Full CAN bus diagnostics", "External GNSS antenna", "Low-coverage optimised"],
    price: "AUD $425",
    finance: "$0 upfront via finance partner",
    highlight: false,
  },
  {
    model: "FMC130 Mid Hardwired",
    badge: "Versatile",
    use: "Medium trucks, forklifts, commercial fleet",
    features: ["Hardwired installation", "CAN bus support", "Compact form factor", "Ideal for mixed fleets"],
    price: "AUD $325",
    finance: "AUD $50 upfront + subscription",
    highlight: false,
  },
];

const steps = [
  { num: "01", title: "We scope your fleet", desc: "Tell us what machines you run, where they operate, and what data you need. We recommend the right device for each asset type." },
  { num: "02", title: "Hardware ships pre-configured", desc: "Devices arrive SIM-provisioned, configured, and ready to install. No IT department required." },
  { num: "03", title: "Installation in under an hour", desc: "Most devices install in 30–60 minutes. We provide full installation guides and remote support." },
  { num: "04", title: "Live on day one", desc: "Your fleet appears on the dashboard immediately after installation. We walk you through the platform on a live call." },
];

export default function Technology() {
  return (
    <div style={{ background: "var(--pfs-navy)", minHeight: "100vh", paddingBottom: "52px" }}>
      <Navbar />

      {/* Hero */}
      <section style={{ position: "relative", paddingTop: "10rem", paddingBottom: "6rem", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <img src={MINING_REAL} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(13,27,42,0.85)" }} />
        </div>
        <div className="container" style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: "700px", margin: "0 auto" }}>
          <div className="pfs-label" style={{ justifyContent: "center", marginBottom: "1.25rem" }}>The Technology</div>
          <h1 className="pfs-h2" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "1.25rem" }}>
            Industrial-grade hardware.<br />
            <span className="pfs-orange-text">Enterprise-grade platform.</span>
          </h1>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "1rem", lineHeight: 1.7, color: "rgba(245,242,236,0.8)" }}>
            Pacific Fleet Systems is built on purpose-designed telematics hardware and a proprietary cloud platform developed for heavy industry. Every component is selected for reliability in the harshest environments.
          </p>
        </div>
      </section>

      {/* Platform */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="pfs-label" style={{ justifyContent: "center", marginBottom: "1rem" }}>The Platform</div>
            <h2 className="pfs-h2">Built for your operation. Owned by Pacific Fleet Systems.</h2>
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", color: "rgba(245,242,236,0.65)", marginTop: "1rem", maxWidth: "600px", margin: "1rem auto 0" }}>
              Our fleet intelligence platform is developed and maintained by Pacific Fleet Systems. Configured specifically for heavy machinery operations in Australia and New Zealand, with no third-party platform dependencies.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
            {platformFeatures.map((f) => (
              <div key={f.title} className="pfs-card" style={{ padding: "1.75rem" }}>
                <div style={{ width: "3px", height: "20px", background: "var(--pfs-orange)", marginBottom: "1rem" }} />
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.6rem" }}>{f.title}</h3>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.85rem", lineHeight: 1.7, color: "rgba(245,242,236,0.65)" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAN Bus */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="lg:grid-cols-2 grid-cols-1">
            <div>
              <div className="pfs-label" style={{ marginBottom: "1.25rem" }}>CAN Bus Integration</div>
              <h2 className="pfs-h2" style={{ marginBottom: "1.25rem" }}>
                The data OEM portals<br />
                <span className="pfs-orange-text">won't give you.</span>
              </h2>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", lineHeight: 1.8, color: "rgba(245,242,236,0.75)", marginBottom: "1.75rem" }}>
                CAN bus integration reads directly from the machine's ECU — bypassing the OEM portal entirely. You get raw engine data: fuel consumption, load cycles, fault codes, and operating hours — all in your PFS dashboard.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginBottom: "1.5rem" }}>
                {canBusData.map((d) => (
                  <div key={d} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <CheckCircle2 size={12} style={{ color: "var(--pfs-orange)", flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.82rem", color: "rgba(245,242,236,0.75)" }}>{d}</span>
                  </div>
                ))}
              </div>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.82rem", color: "rgba(168,184,200,0.6)" }}>
                Supported brands: Caterpillar, Komatsu, Hitachi, Liebherr, Volvo, Doosan, Hyundai, JCB, and more.
              </p>
            </div>
            <div>
              <img src={CONSTRUCTION} alt="CAN bus integration" style={{ width: "100%", borderRadius: "2px", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Hardware */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="pfs-label" style={{ justifyContent: "center", marginBottom: "1rem" }}>Hardware Range</div>
            <h2 className="pfs-h2">The right device for every asset type.</h2>
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.9rem", color: "rgba(245,242,236,0.6)", marginTop: "0.75rem" }}>
              All devices ship pre-configured and SIM-provisioned. Ready to install on day one.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {hardware.map((h) => (
              <div key={h.model} className="pfs-card" style={{ padding: "2rem", border: h.highlight ? "1px solid var(--pfs-orange)" : undefined, position: "relative" }}>
                {h.highlight && (
                  <div style={{ position: "absolute", top: "-1px", left: "1.5rem", background: "var(--pfs-orange)", color: "#fff", fontFamily: "'Barlow', sans-serif", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.2rem 0.6rem" }}>
                    Primary
                  </div>
                )}
                <div style={{ display: "inline-block", background: "rgba(255,255,255,0.06)", borderRadius: "2px", padding: "0.2rem 0.6rem", fontFamily: "'Barlow', sans-serif", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--pfs-silver)", marginBottom: "1rem" }}>
                  {h.badge}
                </div>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.25rem" }}>{h.model}</h3>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.8rem", color: "var(--pfs-silver)", marginBottom: "1.25rem" }}>{h.use}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.5rem" }}>
                  {h.features.map((f) => (
                    <div key={f} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <ArrowRight size={11} style={{ color: "var(--pfs-orange)", flexShrink: 0 }} />
                      <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.82rem", color: "rgba(245,242,236,0.8)" }}>{f}</span>
                    </div>
                  ))}
                </div>
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "1rem" }}>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.5rem", fontWeight: 800, color: h.highlight ? "var(--pfs-orange)" : "var(--pfs-white)" }}>{h.price}</div>
                  <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.75rem", color: "rgba(168,184,200,0.6)", marginTop: "0.2rem" }}>{h.finance}</div>
                </div>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", fontFamily: "'Barlow', sans-serif", fontSize: "0.78rem", color: "rgba(168,184,200,0.5)", marginTop: "1.5rem" }}>
            All hardware prices are AUD. NZD pricing available — contact us for a quote. Finance option subject to approval.
          </p>
        </div>
      </section>

      {/* Getting Started */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="pfs-label" style={{ justifyContent: "center", marginBottom: "1rem" }}>Getting Started</div>
            <h2 className="pfs-h2">Live in 4 steps.</h2>
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.9rem", color: "rgba(245,242,236,0.6)", marginTop: "0.75rem" }}>
              From first conversation to live fleet visibility — typically within 5 business days.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
            {steps.map((s) => (
              <div key={s.num} className="pfs-card" style={{ padding: "2rem" }}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "2.5rem", fontWeight: 800, color: "rgba(232,80,26,0.25)", lineHeight: 1, marginBottom: "1rem" }}>{s.num}</div>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.75rem" }}>{s.title}</h3>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.85rem", lineHeight: 1.7, color: "rgba(245,242,236,0.65)" }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pfs-section-sm" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto" }}>
          <h2 className="pfs-h2" style={{ marginBottom: "1rem" }}>Ready to see it in action?</h2>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", color: "rgba(245,242,236,0.7)", marginBottom: "2rem" }}>
            We'll walk you through the platform on a live call and show you exactly what your fleet data would look like.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
            <Link href="/quote" className="btn-primary">Book a Demo Call <ArrowRight size={14} /></Link>
            <Link href="/pricing" className="btn-primary btn-secondary">View Pricing</Link>
          </div>
        </div>
      </section>

      <Footer />
      <StickyBar />
    </div>
  );
}
