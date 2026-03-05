import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import { CheckCircle2, Monitor } from "lucide-react";

export default function Quote() {
  const [form, setForm] = useState({
    name: "", company: "", email: "", phone: "", country: "Australia",
    assetCount: "", assetTypes: "", industry: "", message: "", requestType: "demo",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const includes = [
    "15-minute live platform walkthrough",
    "Custom ROI estimate for your fleet",
    "Fixed monthly quote within 24 hours",
    "No obligation — no sales pressure",
  ];

  return (
    <div style={{ background: "var(--pfs-navy)", minHeight: "100vh", paddingBottom: "52px" }}>
      <Navbar />

      <section style={{ paddingTop: "9rem", paddingBottom: "3rem", background: "var(--pfs-navy-mid)" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto" }}>
          <div className="pfs-label" style={{ justifyContent: "center", marginBottom: "1.25rem" }}>Book a Demo / Get a Quote</div>
          <h1 className="pfs-h2" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "1rem" }}>
            See your fleet in<br />
            <span className="pfs-orange-text">one dashboard.</span>
          </h1>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "1rem", lineHeight: 1.7, color: "rgba(245,242,236,0.75)" }}>
            Fill in the form and we'll be in touch within one business day to arrange a demo or send you a quote.
          </p>
        </div>
      </section>

      <section className="pfs-section" style={{ background: "var(--pfs-navy)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "4rem", alignItems: "start" }} className="lg:grid-cols-2 grid-cols-1">
            {/* What you get */}
            <div>
              <div style={{ display: "flex", gap: "0.75rem", marginBottom: "2rem" }}>
                {(["demo", "quote"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setForm({ ...form, requestType: t })}
                    style={{
                      flex: 1,
                      padding: "0.75rem",
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: "0.82rem",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      border: form.requestType === t ? "1.5px solid var(--pfs-orange)" : "1.5px solid rgba(255,255,255,0.15)",
                      background: form.requestType === t ? "rgba(232,80,26,0.1)" : "transparent",
                      color: form.requestType === t ? "var(--pfs-orange)" : "rgba(245,242,236,0.65)",
                      borderRadius: "2px",
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                  >
                    {t === "demo" ? "Book a Demo" : "Get a Quote"}
                  </button>
                ))}
              </div>

              <div className="pfs-card" style={{ padding: "2rem", marginBottom: "1.5rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
                  <Monitor size={20} style={{ color: "var(--pfs-orange)" }} />
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.2rem", fontWeight: 700 }}>
                    {form.requestType === "demo" ? "What's included in the demo" : "What happens after you submit"}
                  </h3>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {includes.map((item) => (
                    <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem" }}>
                      <CheckCircle2 size={14} style={{ color: "var(--pfs-orange)", flexShrink: 0, marginTop: "2px" }} />
                      <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.875rem", color: "rgba(245,242,236,0.8)" }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pfs-card" style={{ padding: "1.5rem" }}>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--pfs-silver)", marginBottom: "0.5rem" }}>Prefer to call?</p>
                <a href="tel:+6422317968" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--pfs-white)", textDecoration: "none" }}>+64 22 317 9684</a>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.78rem", color: "rgba(168,184,200,0.6)", marginTop: "0.25rem" }}>Mon–Fri, 8am–6pm AEST / NZST</p>
              </div>
            </div>

            {/* Form */}
            <div>
              {submitted ? (
                <div className="pfs-card" style={{ padding: "3rem", textAlign: "center" }}>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "3rem", fontWeight: 800, color: "var(--pfs-orange)", marginBottom: "1rem" }}>✓</div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.75rem" }}>
                    {form.requestType === "demo" ? "Demo Request Received" : "Quote Request Received"}
                  </h3>
                  <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.9rem", color: "rgba(245,242,236,0.7)", lineHeight: 1.7 }}>
                    Thanks {form.name}. We'll be in touch at {form.email} within one business day to{" "}
                    {form.requestType === "demo" ? "arrange your demo call." : "send your quote."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                      <label className="pfs-label-text">Full Name *</label>
                      <input className="pfs-input" type="text" placeholder="John Smith" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    </div>
                    <div>
                      <label className="pfs-label-text">Company Name *</label>
                      <input className="pfs-input" type="text" placeholder="Acme Mining Pty Ltd" required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                      <label className="pfs-label-text">Email Address *</label>
                      <input className="pfs-input" type="email" placeholder="john@company.com.au" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    </div>
                    <div>
                      <label className="pfs-label-text">Phone Number *</label>
                      <input className="pfs-input" type="tel" placeholder="+61 4XX XXX XXX" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                      <label className="pfs-label-text">Country *</label>
                      <select className="pfs-input" required value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}>
                        <option>Australia</option>
                        <option>New Zealand</option>
                        <option>USA</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="pfs-label-text">Number of Assets *</label>
                      <input className="pfs-input" type="number" placeholder="e.g. 15" min={1} required value={form.assetCount} onChange={(e) => setForm({ ...form, assetCount: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="pfs-label-text">Industry / Asset Types</label>
                    <input className="pfs-input" type="text" placeholder="e.g. Mining — Cat 793 haul trucks, Komatsu excavators" value={form.assetTypes} onChange={(e) => setForm({ ...form, assetTypes: e.target.value })} />
                  </div>
                  <div>
                    <label className="pfs-label-text">Tell us about your operation</label>
                    <textarea className="pfs-input" rows={4} placeholder="What are you trying to achieve? What's your biggest challenge right now?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ resize: "vertical" }} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ alignSelf: "flex-start" }}>
                    <Monitor size={14} /> {form.requestType === "demo" ? "Book My Demo" : "Request My Quote"}
                  </button>
                  <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.72rem", color: "rgba(168,184,200,0.5)" }}>
                    We'll respond within one business day. No spam, no pressure.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <StickyBar />
    </div>
  );
}
