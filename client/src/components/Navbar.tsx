/**
 * PFS Navbar — Industrial Dark design
 * Dark navy bg, white nav links, orange CTA buttons
 * Sticky top, mobile hamburger menu
 */
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Monitor } from "lucide-react";

const LOGO_URL = "https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663404202061/extlxwNdmEWibkom.png?Expires=1804203971&Signature=bevR4Lm54Zk6PNaeL~AlwOJjw6pFjopw00~2CwbsUb-aie7hDpsz10Itms0kpCSKshdxve~vEb3TfawwaDokbn4PeZcysicTZF7OzBLfTWmwy7DqPsz0pYSTnaBVCX2cT2c4ikJTESOmSplQFPmwb12E6Xc4jK6CGZtajdwuoOoCc41DzHmeyPi2GryH-Z6yAES59XKwE3BRczR9FmyT8EmRygbPk5vETkcGTTMHs~ZoA~XvsB9sws3gh64zGQ~BjVvGsOtx6uzbx4mC3TqmvhK9o~ItHg3X-nURwiQ4NkVtIEy25i8rI8lBSpZ7fHL5MysVObNHo~TUiXzAbfQ3fA__&Key-Pair-Id=K2HSFNDJXOU9YS";

const solutionsLinks = [
  { label: "Mining & Quarrying", href: "/industries#mining" },
  { label: "Construction & Civil", href: "/industries#construction" },
  { label: "Plant Hire & Rental", href: "/industries#plant-hire" },
  { label: "Forklifts & Warehousing", href: "/industries#forklifts" },
  { label: "Commercial Vehicles", href: "/industries#commercial" },
  { label: "Use Cases", href: "/use-cases" },
];

const pricingLinks = [
  { label: "Subscription Pricing", href: "/pricing" },
  { label: "ROI Calculator", href: "/calculator" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSolutionsOpen(false);
    setPricingOpen(false);
  }, [location]);

  const navLinkStyle: React.CSSProperties = {
    fontFamily: "'Barlow', sans-serif",
    fontSize: "0.82rem",
    fontWeight: 600,
    letterSpacing: "0.04em",
    color: "rgba(245,242,236,0.85)",
    textDecoration: "none",
    padding: "0.25rem 0",
    transition: "color 0.15s",
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          background: scrolled ? "rgba(13,27,42,0.97)" : "rgba(13,27,42,0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          transition: "background 0.2s",
        }}
      >
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", height: "64px", gap: "0" }}>
            {/* Logo */}
            <Link href="/" style={{ display: "flex", alignItems: "center", marginRight: "auto", flexShrink: 0 }}>
              <img
                src={LOGO_URL}
                alt="Pacific Fleet Systems"
                style={{ height: "36px", width: "auto" }}
              />
            </Link>

            {/* Desktop Nav */}
            <div style={{ display: "flex", alignItems: "center", gap: "1.75rem" }} className="hidden lg:flex">
              {/* Solutions dropdown */}
              <div
                style={{ position: "relative" }}
                onMouseEnter={() => setSolutionsOpen(true)}
                onMouseLeave={() => setSolutionsOpen(false)}
              >
                <button
                  style={{ ...navLinkStyle, background: "none", border: "none", display: "flex", alignItems: "center", gap: "4px" }}
                  onClick={() => setSolutionsOpen(!solutionsOpen)}
                >
                  Solutions <ChevronDown size={13} style={{ opacity: 0.7 }} />
                </button>
                {solutionsOpen && (
                  <div style={{
                    position: "absolute",
                    top: "100%",
                    left: "50%",
                    transform: "translateX(-50%)",
                    marginTop: "0.5rem",
                    background: "#0F2236",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "2px",
                    minWidth: "220px",
                    boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
                    padding: "0.5rem 0",
                  }}>
                    {solutionsLinks.map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        style={{
                          display: "block",
                          padding: "0.6rem 1.25rem",
                          fontFamily: "'Barlow', sans-serif",
                          fontSize: "0.82rem",
                          fontWeight: 500,
                          color: "rgba(245,242,236,0.85)",
                          textDecoration: "none",
                          transition: "color 0.15s, background 0.15s",
                        }}
                        onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "var(--pfs-orange)"; (e.target as HTMLElement).style.background = "rgba(255,255,255,0.04)"; }}
                        onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "rgba(245,242,236,0.85)"; (e.target as HTMLElement).style.background = "transparent"; }}
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/industries" style={navLinkStyle}
                onMouseEnter={(e) => (e.target as HTMLElement).style.color = "#fff"}
                onMouseLeave={(e) => (e.target as HTMLElement).style.color = "rgba(245,242,236,0.85)"}
              >Industries</Link>

              {/* Pricing dropdown */}
              <div
                style={{ position: "relative" }}
                onMouseEnter={() => setPricingOpen(true)}
                onMouseLeave={() => setPricingOpen(false)}
              >
                <button
                  style={{ ...navLinkStyle, background: "none", border: "none", display: "flex", alignItems: "center", gap: "4px" }}
                  onClick={() => setPricingOpen(!pricingOpen)}
                >
                  Pricing <ChevronDown size={13} style={{ opacity: 0.7 }} />
                </button>
                {pricingOpen && (
                  <div style={{
                    position: "absolute",
                    top: "100%",
                    left: "50%",
                    transform: "translateX(-50%)",
                    marginTop: "0.5rem",
                    background: "#0F2236",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "2px",
                    minWidth: "200px",
                    boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
                    padding: "0.5rem 0",
                  }}>
                    {pricingLinks.map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        style={{
                          display: "block",
                          padding: "0.6rem 1.25rem",
                          fontFamily: "'Barlow', sans-serif",
                          fontSize: "0.82rem",
                          fontWeight: 500,
                          color: "rgba(245,242,236,0.85)",
                          textDecoration: "none",
                          transition: "color 0.15s, background 0.15s",
                        }}
                        onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "var(--pfs-orange)"; (e.target as HTMLElement).style.background = "rgba(255,255,255,0.04)"; }}
                        onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "rgba(245,242,236,0.85)"; (e.target as HTMLElement).style.background = "transparent"; }}
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/about" style={navLinkStyle}
                onMouseEnter={(e) => (e.target as HTMLElement).style.color = "#fff"}
                onMouseLeave={(e) => (e.target as HTMLElement).style.color = "rgba(245,242,236,0.85)"}
              >About</Link>

              <Link href="/contact" style={navLinkStyle}
                onMouseEnter={(e) => (e.target as HTMLElement).style.color = "#fff"}
                onMouseLeave={(e) => (e.target as HTMLElement).style.color = "rgba(245,242,236,0.85)"}
              >Contact</Link>
            </div>

            {/* Desktop CTAs */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginLeft: "1.75rem" }} className="hidden lg:flex">
              <a
                href="https://portal.pacificfleetsystems.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  color: "rgba(245,242,236,0.75)",
                  textDecoration: "none",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "2px",
                  padding: "0.45rem 0.9rem",
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => { const el = e.currentTarget; el.style.color = "#fff"; el.style.borderColor = "rgba(255,255,255,0.4)"; }}
                onMouseLeave={(e) => { const el = e.currentTarget; el.style.color = "rgba(245,242,236,0.75)"; el.style.borderColor = "rgba(255,255,255,0.2)"; }}
              >
                <Monitor size={13} /> PORTAL LOGIN
              </a>
              <Link href="/quote" className="btn-primary" style={{ fontSize: "0.78rem", padding: "0.5rem 1.1rem" }}>
                BOOK A DEMO
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{ background: "none", border: "none", color: "var(--pfs-white)", padding: "0.5rem", marginLeft: "0.5rem" }}
              className="lg:hidden"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div style={{
            background: "#0D1B2A",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            padding: "1.5rem 1.25rem 2rem",
            maxHeight: "calc(100vh - 64px)",
            overflowY: "auto",
          }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {[
                { label: "Home", href: "/" },
                { label: "Industries", href: "/industries" },
                { label: "Mining & Quarrying", href: "/industries#mining", sub: true },
                { label: "Construction & Civil", href: "/industries#construction", sub: true },
                { label: "Plant Hire & Rental", href: "/industries#plant-hire", sub: true },
                { label: "Forklifts & Warehousing", href: "/industries#forklifts", sub: true },
                { label: "Commercial Vehicles", href: "/industries#commercial", sub: true },
                { label: "Use Cases", href: "/use-cases" },
                { label: "Technology", href: "/technology" },
                { label: "Pricing", href: "/pricing" },
                { label: "ROI Calculator", href: "/calculator" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    display: "block",
                    padding: item.sub ? "0.55rem 1.25rem" : "0.75rem 0",
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: item.sub ? "0.82rem" : "0.95rem",
                    fontWeight: item.sub ? 400 : 600,
                    color: item.sub ? "rgba(168,184,200,0.8)" : "var(--pfs-white)",
                    textDecoration: "none",
                    borderBottom: item.sub ? "none" : "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "1.5rem" }}>
                <Link href="/quote" className="btn-primary" style={{ justifyContent: "center" }}>
                  BOOK A DEMO
                </Link>
                <Link href="/quote" className="btn-primary btn-secondary" style={{ justifyContent: "center" }}>
                  GET A QUOTE
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
