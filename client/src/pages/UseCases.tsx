import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import { Link } from "wouter";
import { ArrowRight, TrendingDown, Wrench, Clock, MapPin, Shield, BarChart3, Fuel, Users, FileText } from "lucide-react";

const MINING_REAL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663400635878/4zXmFMgwLAoz7nkjH4deen/pfs_mining_fleet_real_d60e6b66.jpg";
const CONSTRUCTION = "https://d2xsxph8kpxj0f.cloudfront.net/310519663400635878/4zXmFMgwLAoz7nkjH4deen/pfs_construction_real_c0734b00.jpg";

const useCases = [
  {
    id: "idle-time",
    icon: <Fuel size={22} />,
    title: "Idle Time Reduction",
    outcome: "Avg. 22% fuel saving",
    industry: "Mining / Construction / Plant Hire",
    problem: "Heavy machinery left idling burns fuel at 30–60% of its working rate. On a 25-machine fleet, unmanaged idle time can cost $180,000+ in fuel per year — and accelerates engine wear on top of that.",
    solution: "Pacific Fleet Systems tracks idle time in real time for every machine. Automated daily reports show idle hours by machine and operator. Supervisors receive alerts when machines exceed a set idle threshold. Operators are coached on idle behaviour, and the data is used in performance reviews.",
    outcomes: [
      "22% average reduction in idle fuel consumption",
      "Reduced engine wear and extended service intervals",
      "Operator accountability through named idle reports",
      "ROI typically achieved within 3–4 months on fuel saving alone",
    ],
    image: MINING_REAL,
  },
  {
    id: "utilisation",
    icon: <BarChart3 size={22} />,
    title: "Proof of Utilisation",
    outcome: "Eliminate billing disputes",
    industry: "Plant Hire / Rental",
    problem: "Plant hire operators face constant disputes over hours billed. Clients claim machines sat idle; operators have no data to prove otherwise. Without utilisation records, disputes are resolved by negotiation — not facts.",
    solution: "Every machine on Pacific Fleet Systems generates an automated utilisation report showing productive hours, idle hours, and total engine hours per day. Reports are exportable as PDFs and can be shared directly with clients. Billing is backed by data, not memory.",
    outcomes: [
      "Eliminate end-of-hire billing disputes entirely",
      "Automated daily utilisation reports per machine",
      "Client-shareable PDF reports with engine hour data",
      "Identify underutilised machines for redeployment or hire-out",
    ],
    image: CONSTRUCTION,
  },
  {
    id: "maintenance",
    icon: <Wrench size={22} />,
    title: "Predictive Maintenance",
    outcome: "60% fewer breakdowns",
    industry: "All Industries",
    problem: "Reactive maintenance — waiting for a machine to break down before servicing it — costs 3–5× more than planned maintenance. On a remote mining or construction site, a breakdown can halt an entire operation for days.",
    solution: "Pacific Fleet Systems reads engine hours directly from the ECU and triggers service reminders automatically. Fault codes are pushed to supervisors in real time. Maintenance history is logged against each machine. Service intervals are based on actual hours worked, not calendar time.",
    outcomes: [
      "Automated service reminders based on actual engine hours",
      "Real-time fault code alerts before failures occur",
      "Full maintenance history logged per machine",
      "Average 18% reduction in unplanned maintenance costs",
    ],
    image: MINING_REAL,
  },
  {
    id: "mixed-fleet",
    icon: <Clock size={22} />,
    title: "Mixed-Fleet Consolidation",
    outcome: "One login, all brands",
    industry: "Mining / Construction / Civil",
    problem: "Operations running Cat, Komatsu, Hitachi, Volvo, and a fleet of utes are logging into 4–6 different OEM portals every morning. Each has its own format, its own data, its own blind spots. Operations managers waste 4–6 hours per week just switching between systems.",
    solution: "Pacific Fleet Systems connects to all machine brands through a single platform. CAN bus devices read data directly from each machine's ECU regardless of brand. Everything — heavy plant, light vehicles, trailers — appears on one map with one login.",
    outcomes: [
      "Replace 3–8 OEM portals with a single dashboard",
      "Save 4–6 hours per week in portal management time",
      "Consistent data format across all machine brands",
      "One support contact for your entire fleet",
    ],
    image: CONSTRUCTION,
  },
  {
    id: "geofence",
    icon: <Shield size={22} />,
    title: "Geofence & Asset Security",
    outcome: "24/7 asset protection",
    industry: "All Industries",
    problem: "Heavy machinery theft costs the Australian construction and mining industry over $300M per year. Machines left on remote sites overnight or over weekends are particularly vulnerable. Without real-time alerts, theft is often not discovered until the next working day.",
    solution: "Pacific Fleet Systems allows you to define geofences around your sites, yards, and authorised operating areas. Any machine that moves outside a geofence after hours triggers an immediate SMS and email alert. Movement history is logged and available for police reports.",
    outcomes: [
      "Instant SMS/email alerts for after-hours movement",
      "Geofence zones for all sites and storage yards",
      "Full movement history for insurance and police reports",
      "Tamper detection and ignition alerts",
    ],
    image: MINING_REAL,
  },
  {
    id: "compliance",
    icon: <FileText size={22} />,
    title: "Compliance & Reporting",
    outcome: "Audit-ready records",
    industry: "Mining / Civil / Government",
    problem: "Mining and civil contractors face strict compliance requirements around plant inspection, operator certification, and equipment maintenance records. Manual record-keeping is time-consuming, error-prone, and difficult to audit.",
    solution: "Pacific Fleet Systems maintains a complete digital record of every machine's operating hours, location history, fault codes, and maintenance events. Reports are exportable in standard formats for safety audits, insurance reviews, and client reporting requirements.",
    outcomes: [
      "Complete digital audit trail for every machine",
      "Exportable compliance reports in PDF and CSV",
      "Operator ID and hours worked per operator",
      "Integration with site safety management systems",
    ],
    image: CONSTRUCTION,
  },
  {
    id: "operator",
    icon: <Users size={22} />,
    title: "Operator Behaviour Monitoring",
    outcome: "Reduce machine abuse",
    industry: "Mining / Construction / Forklifts",
    problem: "Machine abuse — harsh acceleration, over-revving, excessive loading — is one of the leading causes of premature component failure. Without operator-level data, it's impossible to identify which operators are causing the most wear.",
    solution: "Pacific Fleet Systems tracks operator behaviour metrics including harsh events, over-speed, excessive idle, and out-of-hours use. Reports are broken down by operator name (via key fob or PIN identification). Data is used in performance reviews and training programs.",
    outcomes: [
      "Named operator behaviour reports",
      "Harsh event detection and alerting",
      "Out-of-hours and unauthorised use detection",
      "Measurable improvement in machine care over time",
    ],
    image: MINING_REAL,
  },
  {
    id: "roi-reporting",
    icon: <TrendingDown size={22} />,
    title: "Fleet Cost Analytics",
    outcome: "Justify every investment",
    industry: "All Industries",
    problem: "Fleet managers struggle to justify capital expenditure on new machines or justify retiring old ones without hard data. Decisions are made on gut feel rather than cost-per-hour analysis.",
    solution: "Pacific Fleet Systems generates monthly cost-per-hour reports for every machine, combining fuel consumption, maintenance events, and utilisation data. Underperforming machines are identified automatically. The data supports confident hire-in, hire-out, and capital investment decisions.",
    outcomes: [
      "Cost-per-hour analysis for every machine",
      "Identify highest and lowest performing assets",
      "Data-backed decisions on fleet investment",
      "Monthly executive summary reports",
    ],
    image: CONSTRUCTION,
  },
];

export default function UseCases() {
  return (
    <div style={{ background: "var(--pfs-navy)", minHeight: "100vh", paddingBottom: "52px" }}>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src={MINING_REAL} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, var(--pfs-navy) 0%, transparent 40%, var(--pfs-navy) 100%)" }} />
        </div>
        <div className="container relative z-10 text-center max-w-3xl mx-auto">
          <div className="pfs-label mb-5 justify-center">Use Cases</div>
          <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 800, lineHeight: 1.05, marginBottom: "1.25rem" }}>
            Real problems.<br />
            <span style={{ color: "var(--pfs-orange)" }}>Measurable outcomes.</span>
          </h1>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "1.05rem", lineHeight: 1.7, color: "#C0CDD8" }}>
            Every use case below is based on real operational challenges faced by mining, construction, and plant hire operators across Australia and New Zealand.
          </p>
        </div>
      </section>

      {/* Use case grid overview */}
      <section className="pfs-section-sm" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {useCases.map((uc) => (
              <a
                key={uc.id}
                href={`#${uc.id}`}
                className="pfs-card p-5 flex gap-4 hover:border-white/20 transition-all group"
              >
                <div className="flex-shrink-0 w-9 h-9 rounded-sm flex items-center justify-center" style={{ background: "rgba(232,160,32,0.1)", color: "var(--pfs-orange)" }}>
                  {uc.icon}
                </div>
                <div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1rem", fontWeight: 700, marginBottom: "0.25rem" }}>{uc.title}</h3>
                  <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.75rem", color: "var(--pfs-silver)" }}>{uc.outcome}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed use cases */}
      <section className="pfs-section">
        <div className="container max-w-5xl">
          <div className="space-y-20">
            {useCases.map((uc, i) => (
              <div key={uc.id} id={uc.id} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className={i % 2 === 1 ? "order-1 lg:order-2" : ""}>
                  <div className="pfs-label mb-4">{uc.industry}</div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0" style={{ background: "rgba(232,160,32,0.12)", color: "var(--pfs-orange)" }}>
                      {uc.icon}
                    </div>
                    <span className="inline-block px-3 py-1 text-xs font-semibold rounded-sm" style={{ background: "rgba(255,255,255,0.06)", color: "var(--pfs-silver)", fontFamily: "'Barlow', sans-serif" }}>
                      {uc.outcome}
                    </span>
                  </div>
                  <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 700, marginBottom: "1rem" }}>
                    {uc.title}
                  </h2>
                  <div className="mb-4">
                    <h4 style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#C0CDD8", marginBottom: "0.5rem" }}>The Problem</h4>
                    <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.9rem", lineHeight: 1.7, color: "rgba(245,242,236,0.75)" }}>{uc.problem}</p>
                  </div>
                  <div className="mb-5">
                    <h4 style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#C0CDD8", marginBottom: "0.5rem" }}>How PFS Solves It</h4>
                    <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.9rem", lineHeight: 1.7, color: "rgba(245,242,236,0.75)" }}>{uc.solution}</p>
                  </div>
                  <div className="space-y-2">
                    {uc.outcomes.map((o) => (
                      <div key={o} className="flex items-start gap-2.5">
                        <ArrowRight size={13} style={{ color: "var(--pfs-orange)", flexShrink: 0, marginTop: "4px" }} />
                        <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.85rem", color: "#D8E2EC" }}>{o}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={i % 2 === 1 ? "order-2 lg:order-1" : ""}>
                  <img
                    src={uc.image}
                    alt={uc.title}
                    className="w-full rounded-sm"
                    style={{ height: "320px", objectFit: "cover", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pfs-section-sm" style={{ background: "var(--pfs-navy-mid)" }}>
        <div className="container text-center max-w-2xl mx-auto">
          <div className="pfs-label mb-4 justify-center">Ready to Get Started?</div>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, marginBottom: "1rem" }}>
            Which use case fits your operation?
          </h2>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", lineHeight: 1.7, color: "#C0CDD8", marginBottom: "2rem" }}>
            Tell us your biggest fleet challenge and we'll show you exactly how Pacific Fleet Systems solves it — with a custom demo and a fixed-price quote.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/quote" className="btn-primary inline-flex">
              Discuss My Use Case <ArrowRight size={15} />
            </Link>
            <Link href="/calculator" className="btn-primary btn-secondary inline-flex">
              Calculate My ROI
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <StickyBar />
    </div>
  );
}
