/**
 * PFS Footer — Industrial Dark design
 * Dark navy, orange accents, 3-column layout
 */
import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";

const LOGO_URL = "https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663404202061/extlxwNdmEWibkom.png?Expires=1804203971&Signature=bevR4Lm54Zk6PNaeL~AlwOJjw6pFjopw00~2CwbsUb-aie7hDpsz10Itms0kpCSKshdxve~vEb3TfawwaDokbn4PeZcysicTZF7OzBLfTWmwy7DqPsz0pYSTnaBVCX2cT2c4ikJTESOmSplQFPmwb12E6Xc4jK6CGZtajdwuoOoCc41DzHmeyPi2GryH-Z6yAES59XKwE3BRczR9FmyT8EmRygbPk5vETkcGTTMHs~ZoA~XvsB9sws3gh64zGQ~BjVvGsOtx6uzbx4mC3TqmvhK9o~ItHg3X-nURwiQ4NkVtIEy25i8rI8lBSpZ7fHL5MysVObNHo~TUiXzAbfQ3fA__&Key-Pair-Id=K2HSFNDJXOU9YS";

export default function Footer() {
  const colHead: React.CSSProperties = {
    fontFamily: "'Barlow', sans-serif",
    fontSize: "0.7rem",
    fontWeight: 700,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "rgba(168,184,200,0.6)",
    marginBottom: "1rem",
  };
  const footLink: React.CSSProperties = {
    display: "block",
    fontFamily: "'Barlow', sans-serif",
    fontSize: "0.85rem",
    color: "rgba(245,242,236,0.65)",
    textDecoration: "none",
    marginBottom: "0.5rem",
    transition: "color 0.15s",
  };

  return (
    <footer style={{ background: "var(--pfs-navy)", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      {/* Main footer */}
      <div className="container pfs-section-sm">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "2.5rem" }}>
          {/* Brand */}
          <div style={{ gridColumn: "span 1" }}>
            <img src={LOGO_URL} alt="Pacific Fleet Systems" style={{ height: "32px", width: "auto", marginBottom: "1rem" }} />
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.82rem", lineHeight: 1.7, color: "rgba(168,184,200,0.7)", marginBottom: "1.25rem" }}>
              Enterprise-grade fleet telematics for heavy machinery, mining, and construction operations across Australia, New Zealand and the USA.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <a href="tel:+6422317968" style={{ ...footLink, display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: 0 }}>
                <Phone size={13} style={{ color: "var(--pfs-orange)", flexShrink: 0 }} />
                +64 22 317 9684
              </a>
              <a href="mailto:contact@pacificfleetsystems.com" style={{ ...footLink, display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: 0 }}>
                <Mail size={13} style={{ color: "var(--pfs-orange)", flexShrink: 0 }} />
                contact@pacificfleetsystems.com
              </a>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                <MapPin size={13} style={{ color: "var(--pfs-orange)", flexShrink: 0, marginTop: "2px" }} />
                <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.82rem", color: "rgba(168,184,200,0.7)" }}>QLD + WA, Australia, New Zealand & USA</span>
              </div>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <p style={colHead}>Solutions</p>
            {[
              { label: "Mining & Quarrying", href: "/industries#mining" },
              { label: "Construction & Civil", href: "/industries#construction" },
              { label: "Plant Hire & Rental", href: "/industries#plant-hire" },
              { label: "Forklifts & Warehousing", href: "/industries#forklifts" },
              { label: "Commercial Vehicles", href: "/industries#commercial" },
              { label: "Use Cases", href: "/use-cases" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                style={footLink}
                onMouseEnter={(e) => (e.target as HTMLElement).style.color = "var(--pfs-white)"}
                onMouseLeave={(e) => (e.target as HTMLElement).style.color = "rgba(245,242,236,0.65)"}
              >{l.label}</Link>
            ))}
          </div>

          {/* Company */}
          <div>
            <p style={colHead}>Company</p>
            {[
              { label: "About Us", href: "/about" },
              { label: "Technology", href: "/technology" },
              { label: "Pricing", href: "/pricing" },
              { label: "ROI Calculator", href: "/calculator" },
              { label: "Contact", href: "/contact" },
              { label: "Client Portal", href: "https://portal.pacificfleetsystems.com" },
            ].map((l) => (
              l.href.startsWith("http") ? (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" style={footLink}
                  onMouseEnter={(e) => (e.target as HTMLElement).style.color = "var(--pfs-white)"}
                  onMouseLeave={(e) => (e.target as HTMLElement).style.color = "rgba(245,242,236,0.65)"}
                >{l.label}</a>
              ) : (
                <Link key={l.href} href={l.href} style={footLink}
                  onMouseEnter={(e) => (e.target as HTMLElement).style.color = "var(--pfs-white)"}
                  onMouseLeave={(e) => (e.target as HTMLElement).style.color = "rgba(245,242,236,0.65)"}
                >{l.label}</Link>
              )
            ))}
          </div>

          {/* Get Started */}
          <div>
            <p style={colHead}>Get Started</p>
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.82rem", lineHeight: 1.6, color: "rgba(168,184,200,0.7)", marginBottom: "1rem" }}>
              Tell us about your fleet and we'll have a fixed monthly quote back to you within 24 hours.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <Link href="/quote" className="btn-primary" style={{ justifyContent: "center", fontSize: "0.75rem" }}>
                BOOK A DEMO
              </Link>
              <Link href="/quote" style={{ ...footLink, marginBottom: 0 }}
                onMouseEnter={(e) => (e.target as HTMLElement).style.color = "var(--pfs-orange)"}
                onMouseLeave={(e) => (e.target as HTMLElement).style.color = "rgba(245,242,236,0.65)"}
              >→ Request a Quote</Link>
              <Link href="/calculator" style={{ ...footLink, marginBottom: 0 }}
                onMouseEnter={(e) => (e.target as HTMLElement).style.color = "var(--pfs-orange)"}
                onMouseLeave={(e) => (e.target as HTMLElement).style.color = "rgba(245,242,236,0.65)"}
              >→ Try the ROI Calculator</Link>
            </div>
            <div style={{ marginTop: "1.25rem", padding: "0.75rem 1rem", background: "rgba(232,80,26,0.08)", border: "1px solid rgba(232,80,26,0.2)", borderRadius: "2px" }}>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--pfs-orange)", marginBottom: "0.25rem" }}>$0 Upfront Available</p>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.78rem", color: "rgba(168,184,200,0.8)", lineHeight: 1.5 }}>Finance hardware through our approved partner. Pay monthly — no capital outlay required.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "1.25rem 0" }}>
        <div className="container" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.78rem", color: "rgba(168,184,200,0.5)" }}>
            © 2026 Pacific Fleet Systems. All rights reserved. Minimum 24-month contracts apply.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {[{ label: "Privacy Policy", href: "/privacy" }, { label: "Terms of Service", href: "/terms" }].map((l) => (
              <Link key={l.href} href={l.href} style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.78rem", color: "rgba(168,184,200,0.5)", textDecoration: "none" }}
                onMouseEnter={(e) => (e.target as HTMLElement).style.color = "var(--pfs-white)"}
                onMouseLeave={(e) => (e.target as HTMLElement).style.color = "rgba(168,184,200,0.5)"}
              >{l.label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
