import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import { ArrowRight } from "lucide-react";

const MINING_REAL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663400635878/4zXmFMgwLAoz7nkjH4deen/pfs_mining_fleet_real_d60e6b66.jpg";
const CONSTRUCTION = "https://d2xsxph8kpxj0f.cloudfront.net/310519663400635878/4zXmFMgwLAoz7nkjH4deen/pfs_construction_real_c0734b00.jpg";

const values = [
  { title: "Operational Honesty", desc: "We tell you what your fleet is actually doing — not what you hope it's doing. The data doesn't lie, and neither do we." },
  { title: "Built for the Field", desc: "Our hardware is selected and tested for the harshest environments in Australia and New Zealand. If it doesn't work in a QLD mine, we don't sell it." },
  { title: "Outcomes Over Features", desc: "We don't sell software features. We sell operational outcomes: fuel savings, fewer breakdowns, eliminated disputes. If you can't measure it, it doesn't matter." },
  { title: "AU + NZ First", desc: "We're based in Australia and New Zealand. Our support team knows your environment, your brands, and your challenges. No offshore call centres." },
];

const stats = [
  { value: "100+", label: "Machine types supported" },
  { value: "AU + NZ + USA", label: "Operational coverage" },
  { value: "24/7", label: "Live monitoring" },
  { value: "5 days", label: "Typical deployment time" },
];

export default function About() {
  return (
    <div style={{ background: "var(--pfs-navy)", minHeight: "100vh", paddingBottom: "52px" }}>
      <Navbar />

      {/* Hero */}
      <section style={{ position: "relative", paddingTop: "10rem", paddingBottom: "5rem", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <img src={MINING_REAL} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(13,27,42,0.88)" }} />
        </div>
        <div className="container" style={{ position: "relative", zIndex: 2, maxWidth: "700px" }}>
          <div className="pfs-label" style={{ marginBottom: "1.25rem" }}>About Pacific Fleet Systems</div>
          <h1 className="pfs-h2" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "1.25rem" }}>
            We built the platform we<br />
            <span className="pfs-orange-text">wished existed.</span>
          </h1>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "1rem", lineHeight: 1.7, color: "rgba(245,242,236,0.8)", maxWidth: "580px" }}>
            Pacific Fleet Systems was founded by people who spent years working with heavy machinery operations and saw the same problem everywhere: mixed-brand fleets, multiple portals, and no single source of truth.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="lg:grid-cols-2 grid-cols-1">
            <div>
              <div className="pfs-label" style={{ marginBottom: "1.25rem" }}>Our Story</div>
              <h2 className="pfs-h2" style={{ marginBottom: "1.25rem" }}>
                The problem was always<br />
                <span className="pfs-orange-text">the same.</span>
              </h2>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", lineHeight: 1.8, color: "rgba(245,242,236,0.75)", marginBottom: "1.25rem" }}>
                Mining operations running Cat, Komatsu, and Hitachi machines — each with its own OEM portal, its own data format, its own blind spots. Construction companies hiring in plant from five different suppliers with no way to verify utilisation. Plant hire businesses losing money on billing disputes they couldn't prove.
              </p>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", lineHeight: 1.8, color: "rgba(245,242,236,0.75)", marginBottom: "1.25rem" }}>
                Pacific Fleet Systems was built to solve that problem. One platform. Every machine. Any brand. We connect directly to machine ECUs via CAN bus and deliver the data that matters — engine hours, fuel burn, fault codes, and utilisation — in a single dashboard.
              </p>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", lineHeight: 1.8, color: "rgba(245,242,236,0.75)" }}>
                We're based in Australia and New Zealand, and we serve operations across QLD, WA, and NZ — as well as expanding into the USA. Every client gets a dedicated point of contact who knows their fleet and their operation.
              </p>
            </div>
            <div>
              <img src={CONSTRUCTION} alt="About Pacific Fleet Systems" style={{ width: "100%", borderRadius: "2px", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="pfs-section-sm" style={{ background: "var(--pfs-navy)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0" }}>
            {stats.map((s, i) => (
              <div key={s.value} style={{ padding: "2rem 1.5rem", textAlign: "center", borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "2.5rem", fontWeight: 800, color: "var(--pfs-orange)", lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--pfs-silver)", marginTop: "0.5rem" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="pfs-label" style={{ justifyContent: "center", marginBottom: "1rem" }}>Our Values</div>
            <h2 className="pfs-h2">How we operate.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {values.map((v) => (
              <div key={v.title} className="pfs-card" style={{ padding: "2rem" }}>
                <div style={{ width: "3px", height: "24px", background: "var(--pfs-orange)", marginBottom: "1rem" }} />
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.75rem" }}>{v.title}</h3>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.875rem", lineHeight: 1.7, color: "rgba(245,242,236,0.65)" }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="lg:grid-cols-2 grid-cols-1">
            <div>
              <div className="pfs-label" style={{ marginBottom: "1.25rem" }}>Where We Operate</div>
              <h2 className="pfs-h2" style={{ marginBottom: "1.25rem" }}>
                Australia, New Zealand<br />
                <span className="pfs-orange-text">and the USA.</span>
              </h2>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", lineHeight: 1.8, color: "rgba(245,242,236,0.75)", marginBottom: "1.5rem" }}>
                Our primary markets are Queensland and Western Australia — the heart of Australian mining and construction — and New Zealand. We're expanding into the USA with the same platform and the same commitment to local support.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {[
                  { region: "Queensland, Australia", detail: "Mining, construction, plant hire" },
                  { region: "Western Australia", detail: "Mining, resources, civil" },
                  { region: "New Zealand", detail: "Construction, plant hire, commercial" },
                  { region: "USA (expanding)", detail: "Mining, heavy construction" },
                ].map((r) => (
                  <div key={r.region} className="pfs-card" style={{ padding: "0.875rem 1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.875rem", fontWeight: 600, color: "var(--pfs-white)" }}>{r.region}</span>
                    <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.78rem", color: "var(--pfs-silver)" }}>{r.detail}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img src={MINING_REAL} alt="Pacific Fleet Systems coverage" style={{ width: "100%", borderRadius: "2px", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pfs-section-sm" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto" }}>
          <h2 className="pfs-h2" style={{ marginBottom: "1rem" }}>Ready to talk about your fleet?</h2>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", color: "rgba(245,242,236,0.7)", marginBottom: "2rem" }}>
            We're based in Australia and New Zealand. Call us, email us, or book a demo call — we'll respond same day.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
            <Link href="/quote" className="btn-primary">Book a Demo <ArrowRight size={14} /></Link>
            <Link href="/contact" className="btn-primary btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>

      <Footer />
      <StickyBar />
    </div>
  );
}
