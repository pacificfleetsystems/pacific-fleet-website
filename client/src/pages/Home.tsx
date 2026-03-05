/**
 * PFS Home Page — Industrial Dark design
 * Matches pacificfleetsystems.com exactly
 */
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import {
  ArrowRight, CheckCircle2, Monitor, Fuel, Wrench, BarChart3,
  Shield, Clock, Users, MapPin, Zap, TrendingDown
} from "lucide-react";

const MINING_HERO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663400635878/4zXmFMgwLAoz7nkjH4deen/pfs_mining_fleet_real_d60e6b66.jpg";
const CONSTRUCTION = "https://d2xsxph8kpxj0f.cloudfront.net/310519663400635878/4zXmFMgwLAoz7nkjH4deen/pfs_construction_real_c0734b00.jpg";

const stats = [
  { value: "24/7", label: "Live Monitoring" },
  { value: "60s", label: "Update Interval" },
  { value: "100+", label: "Machine Types" },
  { value: "AU + NZ", label: "Coverage" },
];

const problems = [
  {
    title: "Multiple OEM Portals",
    desc: "Cat VisionLink, Komatsu KOMTRAX, Hitachi ConSite — each with its own login, its own data format, its own blind spots. Your team wastes hours every week switching between systems.",
  },
  {
    title: "Invisible Idle Time",
    desc: "Industry data shows 25–40% of heavy machinery engine hours are idle. Without real-time visibility, that fuel cost and machine wear is completely invisible to you.",
  },
  {
    title: "Reactive Maintenance",
    desc: "Waiting for a machine to break down on site costs 3–5× more than planned maintenance. Without engine hour and fault code data, you can't plan ahead.",
  },
  {
    title: "No Utilisation Data",
    desc: "You're paying ownership costs on machines you can't prove are earning their keep. Without utilisation data, you can't make confident hire-in or hire-out decisions.",
  },
];

const outcomes = [
  { stat: "22%", label: "Avg. Fuel Saving", title: "Idle Time Elimination", desc: "Identify machines and operators with excessive idle. Set automated alerts. Recover thousands in fuel costs per machine, per year — within the first 90 days.", icon: <Fuel size={20} /> },
  { stat: "0", label: "Billing Disputes", title: "Proof of Utilisation", desc: "Automated utilisation reports prove every hour billed. Eliminate end-of-hire disputes entirely with timestamped, GPS-verified records.", icon: <BarChart3 size={20} /> },
  { stat: "60%", label: "Fewer Breakdowns", title: "Predictive Maintenance", desc: "Service reminders triggered by actual engine hours — not calendar time. Catch fault codes before they become breakdowns. Keep machines on the job.", icon: <Wrench size={20} /> },
  { stat: "1", label: "Login for All Brands", title: "Mixed-Fleet Consolidation", desc: "Replace Cat, Komatsu, Hitachi, and Volvo OEM portals with a single dashboard. Your entire fleet — one view, one login, one report.", icon: <Monitor size={20} /> },
  { stat: "24/7", label: "Asset Protection", title: "Geofence & Security", desc: "After-hours movement alerts, boundary violations, instant SMS and email notifications. Theft recovery with full GPS history and timestamped evidence.", icon: <Shield size={20} /> },
  { stat: "100+", label: "Machine Types Supported", title: "Cost-Per-Hour Reporting", desc: "Monthly cost-per-hour reports by machine. Identify underperforming assets. Make confident fleet investment decisions backed by operational data.", icon: <TrendingDown size={20} /> },
];

const capabilities = [
  { title: "Live GPS Tracking", desc: "Real-time position for every asset — vehicles, machinery, and attachments — on a single map.", icon: <MapPin size={18} /> },
  { title: "CAN Bus Diagnostics", desc: "Deep engine data direct from the ECU: hours, RPM, fuel burn, fault codes, and service alerts.", icon: <Zap size={18} /> },
  { title: "Utilisation Reports", desc: "Automated daily and weekly reports showing productive hours, idle time, and downtime by machine.", icon: <BarChart3 size={18} /> },
  { title: "Geofence Alerts", desc: "Instant notifications when machines move outside authorised zones — day or night.", icon: <Shield size={18} /> },
  { title: "Service Scheduling", desc: "Automatic service reminders based on actual engine hours, not calendar time.", icon: <Wrench size={18} /> },
  { title: "Fuel & Cost Analytics", desc: "Identify your highest-cost machines and operators. Make data-driven decisions on your fleet mix.", icon: <Fuel size={18} /> },
];

const industries = [
  { title: "Mining & Quarrying", desc: "Full fleet visibility across haul trucks, excavators, dozers, and support vehicles. Serving QLD and WA operations.", href: "/industries#mining", img: MINING_HERO },
  { title: "Construction & Civil", desc: "Track mixed-brand plant from mobilisation to demobilisation. Know where every machine is and what it's doing.", href: "/industries#construction", img: CONSTRUCTION },
  { title: "Plant Hire & Rental", desc: "Prove utilisation to clients, automate billing by engine hours, and recover assets that overstay the hire period.", href: "/industries#plant-hire", img: MINING_HERO },
  { title: "Forklifts & Warehousing", desc: "Indoor and outdoor tracking for forklift fleets. Operator ID, impact detection, and compliance reporting.", href: "/industries#forklifts", img: CONSTRUCTION },
];

const contracts = [
  { term: "24 Months", label: "Standard Term", desc: "Ideal for project-based or shorter-horizon operations. Fixed monthly rate, full platform access.", popular: false },
  { term: "36 Months", label: "Recommended", desc: "Our most popular contract. Best balance of flexibility and monthly rate. Includes priority support.", popular: true },
  { term: "60 Months", label: "Best Value", desc: "Lowest cost per asset per month. Preferred by large mining and civil contractors with long-term operations.", popular: false },
];

export default function Home() {
  return (
    <div style={{ background: "var(--pfs-navy)", minHeight: "100vh", paddingBottom: "52px" }}>
      <Navbar />

      {/* ===== HERO ===== */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        {/* Background image */}
        <div style={{ position: "absolute", inset: 0 }}>
          <img src={MINING_HERO} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(13,27,42,0.92) 0%, rgba(13,27,42,0.7) 50%, rgba(13,27,42,0.3) 100%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,27,42,0.8) 0%, transparent 50%)" }} />
        </div>

        <div className="container" style={{ position: "relative", zIndex: 2, paddingTop: "8rem", paddingBottom: "6rem" }}>
          <div style={{ maxWidth: "620px" }}>
            <div className="pfs-label" style={{ marginBottom: "1.5rem" }}>
              Australia, New Zealand & USA — Heavy Machinery Telematics
            </div>
            <h1 className="pfs-h1" style={{ marginBottom: "1.5rem" }}>
              One Platform.<br />
              <span className="pfs-orange-text">Every Machine.</span><br />
              Any Brand.
            </h1>
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "1.05rem", lineHeight: 1.7, color: "rgba(245,242,236,0.8)", marginBottom: "2.5rem", maxWidth: "500px" }}>
              Stop logging into three OEM portals every morning. Pacific Fleet Systems gives you live GPS tracking, CAN bus diagnostics, and utilisation reporting for your entire fleet — Cat, Komatsu, Hitachi, Volvo, and your utes — in a single dashboard.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "2.5rem" }}>
              <Link href="/quote" className="btn-primary">
                <Monitor size={15} /> Book a Demo
              </Link>
              <Link href="/quote" className="btn-primary btn-secondary">
                Get a Quote
              </Link>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem" }}>
              {["No capital outlay — $0 upfront finance available", "24, 36 or 60-month contracts", "Dedicated AU + NZ support"].map((t) => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  <CheckCircle2 size={13} style={{ color: "var(--pfs-orange)", flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.78rem", color: "rgba(245,242,236,0.7)" }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(15,34,54,0.9)", backdropFilter: "blur(8px)", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="container">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0" }}>
              {stats.map((s, i) => (
                <div key={s.value} style={{ padding: "1.25rem 1rem", textAlign: "center", borderRight: i < 3 ? "1px solid rgba(255,255,255,0.08)" : "none" }}>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.75rem", fontWeight: 800, color: "var(--pfs-white)", lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--pfs-silver)", marginTop: "0.25rem" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== THE PROBLEM ===== */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container">
          <div className="pfs-label" style={{ marginBottom: "1.25rem" }}>The Problem We Solve</div>
          <h2 className="pfs-h2" style={{ marginBottom: "0.75rem" }}>
            Mixed fleets are a management nightmare.<br />
            <span className="pfs-orange-text">They don't have to be.</span>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem", marginTop: "3rem" }}>
            {problems.map((p) => (
              <div key={p.title} className="pfs-card" style={{ padding: "1.75rem" }}>
                <div style={{ width: "3px", height: "24px", background: "var(--pfs-orange)", marginBottom: "1rem" }} />
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.75rem" }}>{p.title}</h3>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.875rem", lineHeight: 1.7, color: "rgba(245,242,236,0.7)" }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PLATFORM ===== */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="lg:grid-cols-2 grid-cols-1">
            <div>
              <div className="pfs-label" style={{ marginBottom: "1.25rem" }}>The Pacific Fleet Systems Platform</div>
              <h2 className="pfs-h2" style={{ marginBottom: "1.25rem" }}>
                Built for the way<br />
                <span className="pfs-orange-text">heavy industry operates</span>
              </h2>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", lineHeight: 1.8, color: "rgba(245,242,236,0.75)", marginBottom: "1.75rem" }}>
                Our platform is purpose-built for operations running mixed-brand heavy machinery. It reads data directly from machine ECUs via CAN bus — not just GPS pings — giving you engine hours, fuel burn, fault codes, and service alerts in real time.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2rem" }}>
                {[
                  "Compatible with Cat, Komatsu, Hitachi, Volvo, Liebherr, and 100+ machine types",
                  "CAN bus + OBDII + J1939 protocol support",
                  "Works on machinery, light vehicles, and trailers — all in one view",
                  "No per-user fees. Unlimited logins for your team.",
                ].map((t) => (
                  <div key={t} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem" }}>
                    <ArrowRight size={13} style={{ color: "var(--pfs-orange)", flexShrink: 0, marginTop: "4px" }} />
                    <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.875rem", color: "rgba(245,242,236,0.8)" }}>{t}</span>
                  </div>
                ))}
              </div>
              <Link href="/technology" className="btn-primary btn-secondary">
                Explore the Technology <ArrowRight size={14} />
              </Link>
            </div>
            <div style={{ position: "relative" }}>
              <img src={CONSTRUCTION} alt="Fleet management platform" style={{ width: "100%", borderRadius: "2px", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }} />
              <div style={{ position: "absolute", bottom: "1.5rem", left: "1.5rem", background: "rgba(13,27,42,0.92)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "2px", padding: "1rem 1.25rem" }}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "2.5rem", fontWeight: 800, color: "var(--pfs-orange)", lineHeight: 1 }}>22%</div>
                <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.75rem", color: "rgba(245,242,236,0.7)", marginTop: "0.25rem" }}>Average fuel saving from idle time<br />reduction in first 90 days</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CAN BUS ===== */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="lg:grid-cols-2 grid-cols-1">
            <div style={{ order: 2 }}>
              <div className="pfs-label" style={{ marginBottom: "1.25rem" }}>CAN Bus Technology</div>
              <h2 className="pfs-h2" style={{ marginBottom: "1.25rem" }}>
                GPS is just the start.<br />
                <span className="pfs-orange-text">We read the machine's brain.</span>
              </h2>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", lineHeight: 1.8, color: "rgba(245,242,236,0.75)", marginBottom: "1.75rem" }}>
                Standard GPS trackers tell you where a machine is. Our CAN bus devices connect directly to the ECU and tell you everything else: engine hours, RPM, fuel consumption, hydraulic pressure, coolant temperature, and active fault codes.
              </p>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.875rem", lineHeight: 1.7, color: "rgba(245,242,236,0.6)", marginBottom: "2rem" }}>
                This is the data your OEM dealer uses to service your machines — now available to you in real time, on any device, from anywhere.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                {[
                  { icon: "⏱", label: "Engine Hours" },
                  { icon: "⛽", label: "Fuel Consumption" },
                  { icon: "⚠", label: "Fault Codes" },
                  { icon: "🔧", label: "Service Alerts" },
                ].map((d) => (
                  <div key={d.label} className="pfs-card" style={{ padding: "0.875rem 1rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <span style={{ fontSize: "1.1rem" }}>{d.icon}</span>
                    <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.85rem", fontWeight: 600, color: "var(--pfs-white)" }}>{d.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ order: 1 }}>
              <img src={MINING_HERO} alt="CAN bus technology" style={{ width: "100%", borderRadius: "2px", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ===== OUTCOMES ===== */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div className="pfs-label" style={{ justifyContent: "center", marginBottom: "1rem" }}>Operational Outcomes</div>
            <h2 className="pfs-h2">
              What operators measure.<br />
              <span className="pfs-orange-text">What operators improve.</span>
            </h2>
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", color: "rgba(245,242,236,0.65)", marginTop: "1rem", maxWidth: "560px", margin: "1rem auto 0" }}>
              Pacific Fleet Systems is deployed against specific operational outcomes — not just "tracking." Here is what our clients measure and improve from day one.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {outcomes.map((o) => (
              <div key={o.title} className="pfs-card" style={{ padding: "2rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.25rem" }}>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "2.25rem", fontWeight: 800, color: "var(--pfs-orange)", lineHeight: 1 }}>{o.stat}</div>
                  <div>
                    <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--pfs-silver)" }}>{o.label}</div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                  <div style={{ color: "var(--pfs-orange)" }}>{o.icon}</div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.15rem", fontWeight: 700 }}>{o.title}</h3>
                </div>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.85rem", lineHeight: 1.7, color: "rgba(245,242,236,0.65)" }}>{o.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/calculator" className="btn-primary">
              Calculate My Fleet ROI <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CAPABILITIES ===== */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="pfs-label" style={{ justifyContent: "center", marginBottom: "1rem" }}>Platform Capabilities</div>
            <h2 className="pfs-h2">
              Everything your operations team needs.<br />
              <span className="pfs-orange-text">Nothing they don't.</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
            {capabilities.map((c) => (
              <div key={c.title} className="pfs-card" style={{ padding: "1.5rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "2px", background: "rgba(232,80,26,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--pfs-orange)", flexShrink: 0 }}>
                    {c.icon}
                  </div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.05rem", fontWeight: 700 }}>{c.title}</h3>
                </div>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.85rem", lineHeight: 1.7, color: "rgba(245,242,236,0.65)" }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== INDUSTRIES ===== */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy)" }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginBottom: "2.5rem" }}>
            <div>
              <div className="pfs-label" style={{ marginBottom: "1rem" }}>Industries We Serve</div>
              <h2 className="pfs-h2">
                Built for the industries that<br />
                <span className="pfs-orange-text">can't afford downtime</span>
              </h2>
            </div>
            <Link href="/industries" className="btn-primary btn-secondary">
              View All Industries <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" }}>
            {industries.map((ind) => (
              <Link key={ind.title} href={ind.href} style={{ display: "block", position: "relative", overflow: "hidden", borderRadius: "2px", textDecoration: "none", height: "260px" }}
                onMouseEnter={(e) => { const img = (e.currentTarget as HTMLElement).querySelector("img"); if (img) img.style.transform = "scale(1.04)"; }}
                onMouseLeave={(e) => { const img = (e.currentTarget as HTMLElement).querySelector("img"); if (img) img.style.transform = "scale(1)"; }}
              >
                <img src={ind.img} alt={ind.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,27,42,0.95) 0%, rgba(13,27,42,0.4) 60%, transparent 100%)" }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.5rem" }}>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "var(--pfs-white)", marginBottom: "0.4rem" }}>{ind.title}</h3>
                  <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.78rem", color: "rgba(245,242,236,0.7)", lineHeight: 1.5 }}>{ind.desc}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginTop: "0.75rem", color: "var(--pfs-orange)", fontFamily: "'Barlow', sans-serif", fontSize: "0.75rem", fontWeight: 600 }}>
                    Learn more <ArrowRight size={12} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTRACT TERMS ===== */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="pfs-label" style={{ justifyContent: "center", marginBottom: "1rem" }}>Contract Terms</div>
            <h2 className="pfs-h2">24, 36, or 60 months. Longer terms, better value.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem", maxWidth: "900px", margin: "0 auto" }}>
            {contracts.map((c) => (
              <div key={c.term} className="pfs-card" style={{ padding: "2rem", position: "relative", border: c.popular ? "1px solid var(--pfs-orange)" : undefined }}>
                {c.popular && (
                  <div style={{ position: "absolute", top: "-1px", left: "50%", transform: "translateX(-50%)", background: "var(--pfs-orange)", color: "#fff", fontFamily: "'Barlow', sans-serif", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.25rem 0.75rem" }}>
                    Most Popular
                  </div>
                )}
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "2rem", fontWeight: 800, color: c.popular ? "var(--pfs-orange)" : "var(--pfs-white)", marginBottom: "0.25rem" }}>{c.term}</div>
                <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--pfs-silver)", marginBottom: "1rem" }}>{c.label}</div>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.875rem", lineHeight: 1.7, color: "rgba(245,242,236,0.7)" }}>{c.desc}</p>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", fontFamily: "'Barlow', sans-serif", fontSize: "0.82rem", color: "rgba(168,184,200,0.6)", marginTop: "1.5rem" }}>
            All contracts include hardware, installation, platform access, and support.{" "}
            <Link href="/pricing" style={{ color: "var(--pfs-orange)", textDecoration: "none" }}>View full pricing →</Link>
          </p>
        </div>
      </section>

      {/* ===== DEMO CTA ===== */}
      <section className="pfs-section" style={{ background: "var(--pfs-navy)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="lg:grid-cols-2 grid-cols-1">
            <div>
              <div className="pfs-label" style={{ marginBottom: "1.25rem" }}>See It Live — 15 Minutes</div>
              <h2 className="pfs-h2" style={{ marginBottom: "1.25rem" }}>
                See your fleet<br />
                <span className="pfs-orange-text">in one view.</span>
              </h2>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", lineHeight: 1.8, color: "rgba(245,242,236,0.75)", marginBottom: "1.75rem" }}>
                Pacific Fleet Systems is built for off-road and mixed fleets — forklifts, plant, equipment, and attachments. In 15 minutes, we'll show utilisation using run-hours, maintenance and compliance triggers, and how operators and financiers reduce asset risk.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "2rem" }}>
                {[
                  "Mixed fleet visibility in one dashboard",
                  "True utilisation via run-hours (not just map pings)",
                  "Maintenance & compliance tied to usage",
                  "Theft recovery / asset protection workflows",
                ].map((t) => (
                  <div key={t} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <CheckCircle2 size={14} style={{ color: "var(--pfs-orange)", flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.875rem", color: "rgba(245,242,236,0.8)" }}>{t}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                <Link href="/quote" className="btn-primary">
                  <Monitor size={15} /> Book a Demo
                </Link>
                <Link href="/quote" className="btn-primary btn-secondary">
                  Get a Quote Instead
                </Link>
              </div>
            </div>
            <div className="pfs-card" style={{ padding: "2.5rem", textAlign: "center" }}>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "4rem", fontWeight: 800, color: "var(--pfs-orange)", lineHeight: 1 }}>15</div>
              <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--pfs-silver)", marginBottom: "1.5rem" }}>Minutes</div>
              <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--pfs-white)", lineHeight: 1.2 }}>See your fleet in one dashboard.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <StickyBar />
    </div>
  );
}
