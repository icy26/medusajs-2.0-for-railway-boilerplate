"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const Hero = () => {
  /* Colors */
  const colors = {
    reviveBeige: "#D1CCBB",
    reviveBeigeHover: "#BFB69F",
    reviveBg: "#000000",
    textWhite: "#FFFFFF",
    placeholderBg: "#1A1A1A",
  };

  /* Shared Styles */
  const buttonStyle: React.CSSProperties = {
    backgroundColor: colors.reviveBeige,
    color: colors.reviveBg,
    padding: "0.5rem 1.25rem",
    borderRadius: "0.5rem",
    textDecoration: "none",
    fontWeight: "bold",
    display: "inline-block",
    transition: "background-color 0.3s ease",
    cursor: "pointer",
    width: "auto",
    textAlign: "center",
    alignSelf: "center",
  };

  const sectionBase: React.CSSProperties = {
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    scrollSnapAlign: "start",
    backgroundColor: colors.reviveBg,
    color: colors.textWhite,
  };

  const textContainerBase: React.CSSProperties = {
    flex: 1,
    maxWidth: "600px",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  };

  const imageBase: React.CSSProperties = {
    flex: 1,
    width: "100%",
    maxWidth: "700px",
    backgroundColor: colors.placeholderBg,
    borderRadius: "1rem",
  };

  /* Mobile layout */
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* Hover handler */
  const handleHover = (e: React.MouseEvent<HTMLAnchorElement>, hover: boolean) => {
    e.currentTarget.style.backgroundColor = hover ? colors.reviveBeigeHover : colors.reviveBeige;
  };

  return (
    <div style={{ height: "100vh", overflowY: "scroll", scrollSnapType: "y mandatory" }}>
      {/* Hero Section */}
      <section style={{ ...sectionBase, color: colors.reviveBeige }}>
        <h1 style={{ fontSize: "3rem", fontWeight: "bold" }}>Welcome to Revive</h1>
      </section>

      {/* Comfort+ */}
      <section style={{ ...sectionBase, flexDirection: isMobile ? "column" : "row", gap: "2rem", padding: "2.5rem" }}>
        <div style={textContainerBase}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: "bold", color: colors.reviveBeige }}>Introducing Comfort+</h2>
          <p style={{ fontSize: "1.125rem", color: colors.textWhite }}>Designed for ultimate support and comfort. Discover the range now.</p>
          <Link href="/products/comfort" style={buttonStyle} onMouseOver={(e) => handleHover(e, true)} onMouseOut={(e) => handleHover(e, false)}>Shop Comfort+ Range</Link>
        </div>
        <div style={{ ...imageBase, height: isMobile ? "20rem" : "28rem" }} />
      </section>

      {/* Ergo+ */}
      <section style={{ ...sectionBase, flexDirection: isMobile ? "column" : "row-reverse", gap: "2rem", padding: "2.5rem" }}>
        <div style={textContainerBase}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: "bold", color: colors.reviveBeige }}>Introducing Ergo+</h2>
          <p style={{ fontSize: "1.125rem", color: colors.textWhite }}>Engineered for posture and performance. Elevate your daily comfort.</p>
          <Link href="/products/ergo" style={buttonStyle} onMouseOver={(e) => handleHover(e, true)} onMouseOut={(e) => handleHover(e, false)}>Shop Ergo+ Range</Link>
        </div>
        <div style={{ ...imageBase, height: isMobile ? "20rem" : "28rem" }} />
      </section>

      {/* Custom Orders */}
      <section style={{ ...sectionBase, flexDirection: "column", padding: "2.5rem", textAlign: "center", color: colors.reviveBeige }}>
        <h2 style={{ fontSize: "2.5rem", fontWeight: "bold", marginBottom: "1rem" }}>1 of 1 Tailored Designs</h2>
        <p style={{ fontSize: "1.125rem", marginBottom: "1.5rem", maxWidth: "600px", color: colors.textWhite }}>Work with us to create a custom order that’s unique to your needs and style.</p>
        <Link href="/contact" style={buttonStyle} onMouseOver={(e) => handleHover(e, true)} onMouseOut={(e) => handleHover(e, false)}>Get in Touch</Link>
      </section>
    </div>
  );
};

export default Hero;
