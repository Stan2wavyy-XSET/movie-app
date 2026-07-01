"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/favorites", label: "Favorites" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: "#0a1628",
        borderBottom: "1px solid #152844",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "64px",
        }}
      >
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none" }}>
          <span
            style={{
              color: "#f5c518",
              fontWeight: 900,
              fontSize: "24px",
              letterSpacing: "0.15em",
            }}
          >
            MOVIE
          </span>
          <span
            style={{
              backgroundColor: "#00c896",
              color: "#050d1f",
              fontWeight: 900,
              fontSize: "24px",
              padding: "2px 8px",
              borderRadius: "4px",
              letterSpacing: "0.15em",
            }}
          >
            NARE
          </span>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.05em",
                textDecoration: "none",
                color: pathname === link.href ? "#00c896" : "#d1d5db",
                borderBottom: pathname === link.href ? "2px solid #00c896" : "none",
                paddingBottom: pathname === link.href ? "2px" : "0",
                transition: "color 0.2s",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}