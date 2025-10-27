"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const categories = [
  {
    id: "comfort",
    title: "Comfort+",
    description: "Pillows crafted for unmatched softness and relaxation.",
    image: "/images/comfort.jpg",
    link: "/products/comfort",
  },
  {
    id: "ergo",
    title: "Ergo+",
    description: "Designed with ergonomics in mind for posture and support.",
    image: "/images/ergo.jpg",
    link: "/products/ergo",
  },
  {
    id: "tailor",
    title: "Tailor Made",
    description: "Custom-fit pillows, made just for you.",
    image: "/images/tailor.jpg",
    link: null, // Coming soon
  },
];

export default function StorePage() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize(); // initial
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const colors = {
    overlay: "rgba(0,0,0,0.35)",
    overlayHover: "rgba(0,0,0,0.5)",
    buttonBg: "#D1CCBB",
    buttonHover: "#BFB69F",
    text: "#FFFFFF",
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: colors.buttonBg,
    color: "#000",
    padding: "0.5rem 1.25rem",
    borderRadius: "0.5rem",
    fontWeight: "bold",
    cursor: "pointer",
    textAlign: "center",
    display: "inline-block",
    transition: "background-color 0.3s",
  };

  const handleMouseOver = (e: React.MouseEvent<HTMLSpanElement>) => {
    (e.currentTarget as HTMLSpanElement).style.backgroundColor = colors.buttonHover;
  };
  const handleMouseOut = (e: React.MouseEvent<HTMLSpanElement>) => {
    (e.currentTarget as HTMLSpanElement).style.backgroundColor = colors.buttonBg;
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
        gap: "1.5rem",
        padding: "1rem",
        backgroundColor: "#000000",
      }}
    >
      {categories.map((cat) =>
        cat.link ? (
          <Link
            key={cat.id}
            href={cat.link}
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: "1rem",
              overflow: "hidden",
              height: isMobile ? "60vh" : "calc(100vh - 6rem)",
              cursor: "pointer",
              backgroundImage: `url(${cat.image})`,
              backgroundColor: "#1F1F1F",
              backgroundSize: "cover",
              backgroundPosition: "center",
              transition: "transform 0.3s",
            }}
            className="store-card"
          >
            {/* Overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: colors.overlay,
                transition: "background-color 0.3s",
              }}
              className="store-overlay"
            />

            {/* Text + Button */}
            <div
              style={{
                position: "relative",
                zIndex: 10,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                color: colors.text,
                gap: "0.5rem",
                padding: "1rem",
              }}
            >
              <h2 style={{ fontSize: "2rem", fontWeight: "bold" }}>{cat.title}</h2>
              <p>{cat.description}</p>
              <span
                style={buttonStyle}
                onMouseOver={handleMouseOver}
                onMouseOut={handleMouseOut}
              >
                Shop {cat.title}
              </span>
            </div>
          </Link>
        ) : (
          <div
            key={cat.id}
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: "1rem",
              overflow: "hidden",
              height: isMobile ? "60vh" : "calc(100vh - 6rem)",
              backgroundImage: `url(${cat.image})`,
              backgroundColor: "#1F1F1F",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            className="store-card"
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.6)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: colors.text,
                fontWeight: "bold",
                fontSize: "1.5rem",
              }}
            >
              Coming Soon
            </div>

            <div
              style={{
                position: "relative",
                zIndex: 10,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                color: colors.text,
                gap: "0.5rem",
                padding: "1rem",
              }}
            >
              <h2 style={{ fontSize: "2rem", fontWeight: "bold" }}>{cat.title}</h2>
              <p>{cat.description}</p>
            </div>
          </div>
        )
      )}

      <style>{`
        .store-card:hover {
          transform: scale(1.03);
        }
        .store-overlay:hover {
          background-color: ${colors.overlayHover};
        }
      `}</style>
    </div>
  );
}
