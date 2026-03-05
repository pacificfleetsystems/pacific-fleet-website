import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const MINING_REAL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663400635878/4zXmFMgwLAoz7nkjH4deen/pfs_mining_fleet_real_d60e6b66.jpg";
const CONSTRUCTION = "https://d2xsxph8kpxj0f.cloudfront.net/310519663400635878/4zXmFMgwLAoz7nkjH4deen/pfs_construction_real_c0734b00.jpg";

const industries = [
  {
    id: "mining",
    label: "Mining & Quarrying",
    heading: "Full fleet visibility for mining operations",
    subheading: "From haul trucks to light vehicles — one dashboard.",
    img: MINING_REAL,
    desc: `Mining and quarrying operations run some of the most expensive machinery on earth. A single haul truck can cost $3–5M. An unplanned breakdown can cost $50,000 per day in lost production. Pacific Fleet Systems gives mining operations real-time visibility over every asset — from 300-tonne haul trucks to support utes — in a single dashboard.`,
    points: [
      "Live GPS tracking for all haul trucks, excavators, dozers, and support vehicles",
      "CAN bus diagnostics for Cat, Komatsu, Hitachi, and Liebherr machines",
      "Idle time monitoring — recover fuel costs across your entire fleet",
      "Geofence alerts for pit boundaries and restricted zones",
      "Automated shift utilisation reports for operations managers",
      "Engine hour-based maintenance scheduling to reduce unplanned breakdowns",
    ],
    stat: { value: "30%", label: "Reduction in unplanned breakdowns" },
  },
  {
    id: "construction",
    label: "Construction & Civil",
    heading: "Track every machine from mobilisation to demob",
    subheading: "Know where every asset is and what it's doing.",
    img: CONSTRUCTION,
    desc: `Construction and civil projects run on tight margins. Equipment hire costs, fuel, and maintenance are the biggest variables. Pacific Fleet Systems gives project managers and fleet managers real-time visibility over every machine on site — owned or hired — so they can optimise utilisation and eliminate waste.`,
    points: [
      "Mixed-brand fleet tracking — Cat, Komatsu, Volvo, JCB, and more",
      "Mobilisation and demobilisation tracking with GPS timestamps",
      "Utilisation reports by project, by machine, and by operator",
      "Fuel consumption monitoring and idle time alerts",
      "Geofence alerts for site boundaries and restricted zones",
      "Integration with hire agreements — prove hours billed",
    ],
    stat: { value: "22%", label: "Average fuel saving in first 90 days" },
  },
  {
    id: "plant-hire",
    label: "Plant Hire & Rental",
    heading: "Prove every hour. Eliminate every dispute.",
    subheading: "Automated utilisation reporting for hire fleets.",
    img: MINING_REAL,
    desc: `Plant hire and rental businesses face a unique challenge: proving to clients exactly how much their equipment was used — and recovering assets that overstay the hire period. Pacific Fleet Systems solves both problems with automated utilisation reports and real-time GPS tracking.`,
    points: [
      "Automated utilisation reports — prove every hour billed",
      "End-of-hire GPS timestamps and engine hour records",
      "Asset recovery alerts when machines overstay hire periods",
      "Geofence notifications for delivery and pickup confirmation",
      "Client-facing reports — eliminate billing disputes entirely",
      "Fleet-wide visibility for dispatch and logistics teams",
    ],
    stat: { value: "0", label: "Billing disputes with utilisation reports" },
  },
  {
    id: "forklifts",
    label: "Forklifts & Warehousing",
    heading: "Indoor and outdoor tracking for forklift fleets",
    subheading: "Operator ID, impact detection, and compliance reporting.",
    img: CONSTRUCTION,
    desc: `Forklift fleets present unique compliance and safety challenges. Operator certification, pre-start checks, impact events, and service intervals all need to be tracked and documented. Pacific Fleet Systems provides a complete solution for forklift fleet management — from small warehouse operations to large distribution centres.`,
    points: [
      "Operator ID via RFID or PIN — know who's driving every machine",
      "Impact detection and event logging for safety compliance",
      "Pre-start check integration and compliance reporting",
      "Engine hour-based service scheduling",
      "Indoor positioning for warehouse operations",
      "Battery state monitoring for electric forklifts",
    ],
    stat: { value: "100%", label: "Operator accountability with RFID ID" },
  },
  {
    id: "commercial",
    label: "Commercial Vehicles",
    heading: "Light vehicle and truck fleet management",
    subheading: "GPS tracking, driver behaviour, and compliance.",
    img: MINING_REAL,
    desc: `Commercial vehicle fleets — from utes and vans to rigid trucks — need GPS tracking, driver behaviour monitoring, and compliance reporting. Pacific Fleet Systems provides a complete solution for commercial vehicle fleet management, including fatigue management integration and logbook automation.`,
    points: [
      "Live GPS tracking for all light vehicles and trucks",
      "Driver behaviour monitoring — speeding, harsh braking, acceleration",
      "Logbook automation for FBT compliance",
      "Fatigue management integration",
      "Fuel card integration and cost reporting",
      "Geofence alerts for delivery zones and restricted areas",
    ],
    stat: { value: "15%", label: "Reduction in fuel costs with driver behaviour monitoring" },
  },
];

export default function Industries() {
  return (
    <div style={{ background: "var(--pfs-navy)", minHeight: "100vh", paddingBottom: "52px" }}>
      <Navbar />

      {/* Hero */}
      <section style={{ position: "relative", paddingTop: "10rem", paddingBottom: "5rem", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <img src={MINING_REAL} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(13,27,42,0.88)" }} />
        </div>
        <div className="container" style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: "700px", margin: "0 auto" }}>
          <div className="pfs-label" style={{ justifyContent: "center", marginBottom: "1.25rem" }}>Industries We Serve</div>
          <h1 className="pfs-h2" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "1.25rem" }}>
            Built for the industries that<br />
            <span className="pfs-orange-text">can't afford downtime</span>
          </h1>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "1rem", lineHeight: 1.7, color: "rgba(245,242,236,0.8)" }}>
            Pacific Fleet Systems is deployed across mining, construction, plant hire, forklift, and commercial vehicle operations in Australia, New Zealand, and the USA.
          </p>
        </div>
      </section>

      {/* Industry nav */}
      <div style={{ background: "var(--pfs-navy-mid)", borderBottom: "1px solid rgba(255,255,255,0.06)", position: "sticky", top: "64px", zIndex: 100 }}>
        <div className="container">
          <div style={{ display: "flex", gap: "0", overflowX: "auto", scrollbarWidth: "none" }}>
            {industries.map((ind) => (
              <a
                key={ind.id}
                href={`#${ind.id}`}
                style={{
                  padding: "1rem 1.25rem",
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  color: "rgba(245,242,236,0.65)",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  borderBottom: "2px solid transparent",
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => { const el = e.currentTarget; el.style.color = "var(--pfs-white)"; el.style.borderBottomColor = "var(--pfs-orange)"; }}
                onMouseLeave={(e) => { const el = e.currentTarget; el.style.color = "rgba(245,242,236,0.65)"; el.style.borderBottomColor = "transparent"; }}
              >
                {ind.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Industry sections */}
      {industries.map((ind, i) => (
        <section key={ind.id} id={ind.id} className="pfs-section" style={{ background: i % 2 === 0 ? "var(--pfs-navy)" : "var(--pfs-navy-mid)" }}>
          <div className="container">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="lg:grid-cols-2 grid-cols-1">
              <div style={{ order: i % 2 === 0 ? 1 : 2 }}>
                <div className="pfs-label" style={{ marginBottom: "1rem" }}>{ind.label}</div>
                <h2 className="pfs-h2" style={{ marginBottom: "0.5rem" }}>{ind.heading}</h2>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.9rem", color: "var(--pfs-orange)", marginBottom: "1.25rem" }}>{ind.subheading}</p>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.9rem", lineHeight: 1.8, color: "rgba(245,242,236,0.75)", marginBottom: "1.75rem" }}>{ind.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "2rem" }}>
                  {ind.points.map((pt) => (
                    <div key={pt} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem" }}>
                      <CheckCircle2 size={13} style={{ color: "var(--pfs-orange)", flexShrink: 0, marginTop: "3px" }} />
                      <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.875rem", color: "rgba(245,242,236,0.8)" }}>{pt}</span>
                    </div>
                  ))}
                </div>
                <Link href="/quote" className="btn-primary">
                  Get a Quote for {ind.label} <ArrowRight size={14} />
                </Link>
              </div>
              <div style={{ order: i % 2 === 0 ? 2 : 1, position: "relative" }}>
                <img src={ind.img} alt={ind.label} style={{ width: "100%", borderRadius: "2px", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }} />
                <div style={{ position: "absolute", bottom: "1.5rem", left: "1.5rem", background: "rgba(13,27,42,0.92)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "2px", padding: "1rem 1.25rem" }}>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "2rem", fontWeight: 800, color: "var(--pfs-orange)", lineHeight: 1 }}>{ind.stat.value}</div>
                  <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.72rem", color: "rgba(245,242,236,0.7)", marginTop: "0.2rem" }}>{ind.stat.label}</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="pfs-section-sm" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto" }}>
          <h2 className="pfs-h2" style={{ marginBottom: "1rem" }}>Don't see your industry?</h2>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", color: "rgba(245,242,236,0.7)", marginBottom: "2rem" }}>
            We work with any operation running heavy machinery, plant equipment, or mixed-brand fleets. Get in touch and we'll tell you if we can help.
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
