/**
 * PFS Sticky Bottom Bar
 * Orange "BOOK DEMO" left, dark "CALL US" right
 */
import { Link } from "wouter";
import { Monitor, Phone } from "lucide-react";

export default function StickyBar() {
  return (
    <div style={{
      position: "fixed",
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 999,
      display: "flex",
      height: "52px",
    }}>
      <Link
        href="/quote"
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem",
          background: "var(--pfs-orange)",
          color: "#fff",
          fontFamily: "'Barlow', sans-serif",
          fontSize: "0.78rem",
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          textDecoration: "none",
          transition: "background 0.15s",
        }}
        onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.background = "var(--pfs-orange-hover)"}
        onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.background = "var(--pfs-orange)"}
      >
        <Monitor size={14} /> BOOK DEMO
      </Link>
      <a
        href="tel:+6422317968"
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem",
          background: "#0F2236",
          color: "rgba(245,242,236,0.85)",
          fontFamily: "'Barlow', sans-serif",
          fontSize: "0.78rem",
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          textDecoration: "none",
          borderLeft: "1px solid rgba(255,255,255,0.08)",
          transition: "background 0.15s",
        }}
        onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.background = "#162D42"}
        onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.background = "#0F2236"}
      >
        <Phone size={14} /> CALL US
      </a>
    </div>
  );
}
