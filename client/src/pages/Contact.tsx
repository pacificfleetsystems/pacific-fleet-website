import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import { Phone, Mail, MapPin, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ background: "var(--pfs-navy)", minHeight: "100vh", paddingBottom: "52px" }}>
      <Navbar />

      {/* Hero */}
      <section style={{ paddingTop: "9rem", paddingBottom: "3rem", background: "var(--pfs-navy-mid)" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto" }}>
          <div className="pfs-label" style={{ justifyContent: "center", marginBottom: "1.25rem" }}>Get in Touch</div>
          <h1 className="pfs-h2" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "1rem" }}>
            Talk to the team.<br />
            <span className="pfs-orange-text">Same-day response.</span>
          </h1>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "1rem", lineHeight: 1.7, color: "rgba(245,242,236,0.75)" }}>
            Based in Australia and New Zealand. We respond to all enquiries the same business day.
          </p>
        </div>
      </section>

      <section className="pfs-section" style={{ background: "var(--pfs-navy)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "4rem", alignItems: "start" }} className="lg:grid-cols-2 grid-cols-1">
            {/* Contact info */}
            <div>
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.5rem", fontWeight: 700, marginBottom: "2rem" }}>Contact Details</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginBottom: "2.5rem" }}>
                <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "2px", background: "rgba(232,80,26,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--pfs-orange)", flexShrink: 0 }}>
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="pfs-label-text">Phone</p>
                    <a href="tel:+6422317968" style={{ fontFamily: "'Barlow', sans-serif", fontSize: "1rem", color: "var(--pfs-white)", textDecoration: "none", fontWeight: 600 }}>+64 22 317 9684</a>
                    <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.78rem", color: "rgba(168,184,200,0.6)", marginTop: "0.2rem" }}>Mon–Fri, 8am–6pm AEST / NZST</p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "2px", background: "rgba(232,80,26,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--pfs-orange)", flexShrink: 0 }}>
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="pfs-label-text">Email</p>
                    <a href="mailto:contact@pacificfleetsystems.com" style={{ fontFamily: "'Barlow', sans-serif", fontSize: "1rem", color: "var(--pfs-white)", textDecoration: "none", fontWeight: 600 }}>contact@pacificfleetsystems.com</a>
                    <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.78rem", color: "rgba(168,184,200,0.6)", marginTop: "0.2rem" }}>We respond same business day</p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "2px", background: "rgba(232,80,26,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--pfs-orange)", flexShrink: 0 }}>
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="pfs-label-text">Locations</p>
                    <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.9rem", color: "var(--pfs-white)", fontWeight: 600 }}>Queensland & Western Australia</p>
                    <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.9rem", color: "var(--pfs-white)", fontWeight: 600 }}>New Zealand</p>
                    <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.78rem", color: "rgba(168,184,200,0.6)", marginTop: "0.2rem" }}>USA (expanding)</p>
                  </div>
                </div>
              </div>

              <div className="pfs-card" style={{ padding: "1.5rem" }}>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--pfs-silver)", marginBottom: "0.75rem" }}>Client Portal</p>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.85rem", color: "rgba(245,242,236,0.7)", marginBottom: "1rem", lineHeight: 1.6 }}>
                  Existing clients can access the fleet management platform via the portal.
                </p>
                <a
                  href="https://portal.pacificfleetsystems.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary btn-secondary"
                  style={{ fontSize: "0.75rem", display: "inline-flex" }}
                >
                  Access Portal →
                </a>
              </div>
            </div>

            {/* Form */}
            <div>
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.5rem", fontWeight: 700, marginBottom: "2rem" }}>Send a Message</h2>
              {submitted ? (
                <div className="pfs-card" style={{ padding: "3rem", textAlign: "center" }}>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "3rem", fontWeight: 800, color: "var(--pfs-orange)", marginBottom: "1rem" }}>✓</div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.75rem" }}>Message Sent</h3>
                  <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.9rem", color: "rgba(245,242,236,0.7)" }}>
                    Thanks for getting in touch. We'll respond to {form.email} within one business day.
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
                      <label className="pfs-label-text">Company</label>
                      <input className="pfs-input" type="text" placeholder="Acme Mining Pty Ltd" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                      <label className="pfs-label-text">Email Address *</label>
                      <input className="pfs-input" type="email" placeholder="john@company.com.au" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    </div>
                    <div>
                      <label className="pfs-label-text">Phone Number</label>
                      <input className="pfs-input" type="tel" placeholder="+61 4XX XXX XXX" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="pfs-label-text">Message *</label>
                    <textarea className="pfs-input" rows={5} placeholder="Tell us about your fleet and what you're looking to achieve..." required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ resize: "vertical" }} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ alignSelf: "flex-start" }}>
                    <Send size={14} /> Send Message
                  </button>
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
