// this is upgraded with chatgpt


import React from "react";
import MicroSlatsBackground from "./MicroSlatsBackground";
import "./MicroSlatsHero.css";

// ========================================
// CUSTOMIZE YOUR BUSINESS DETAILS HERE
// ========================================

const WHATSAPP_NUMBER = "919214587015";

const WHATSAPP_MESSAGE =
  "Hello Dev Paints, mujhe free inspection chahiye. Please contact karein.";

// Hero content
const TRUST = [
  { icon: "✅", text: "Free Site Visit" },
  { icon: "📋", text: "5-Year Guarantee" },
  { icon: "⚡", text: "Same Day Response" },
  { icon: "💰", text: "No Hidden Charges" },
];

const STATS = [
  { value: "700+", label: "PROJECTS" },
  { value: "5 YR", label: "GUARANTEE" },
  { value: "10+", label: "YEARS EXP" },
  { value: "100%", label: "SATISFACTION" },
];

const BUBBLES = [
  "glow",
  "yellow",
  "orange",
  "blue",
  "green",
  "purple",
];

function MicroSlats() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

  return (
    <section id="home" className="micro-hero">

      {/* =================================
          ANIMATED MICRO SLATS BACKGROUND
      ================================= */}

      <div className="micro-hero-background" aria-hidden="true">

        <MicroSlatsBackground
          preset="tide"
          color="#D5B000"
          glintColor="#FFF5B8"
          backgroundColor="#FFFDF0"
          slatWidth={9}
          slatHeight={22}
          gap={3}
          roundness={0.7}
          speed={0.45}
          glint={0.55}
          contrast={1.2}
          perspective={0.45}
          interactive={true}
          cursorStrength={0.7}
          cursorSize={35}
          swirl={0.25}
          trail={1.2}
          lean={0.25}
          intro={true}
          introDuration={1.8}
        />

      </div>

      {/* =================================
          FLOATING DECORATIVE BUBBLES
      ================================= */}

      <div className="micro-hero-bubbles" aria-hidden="true">

        {BUBBLES.map((name) => (
          <span
            key={name}
            className={`micro-bubble micro-bubble-${name}`}
          />
        ))}

      </div>

      {/* =================================
          HERO CONTENT
      ================================= */}

      <div className="micro-hero-container">

        <div className="micro-hero-content">

          {/* Badge */}

          <span className="micro-hero-badge">

            <span className="micro-badge-dot" />

            Jaipur ki #1 Painting Service

          </span>

          {/* Main Heading */}

          <h1 className="micro-hero-title">

            <span className="micro-title-dark">
              NAYE RANG SE
            </span>

            <span className="micro-title-gold">
              NAYA GHAR
            </span>

          </h1>

          {/* Description */}

          <p className="micro-hero-description">

            Jaipur mein{" "}
            <strong>700+ satisfied families</strong> ka bharosa —
            Interior, Exterior, Waterproofing, Texture aur Wall Putty.{" "}

            <strong>
              Asian Paints certified. 5-year guarantee.
            </strong>

          </p>

          {/* CTA Buttons */}

          <div className="micro-hero-buttons">

            <a
              className="micro-btn micro-btn-primary"
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
            >

              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />

                <path
                  d="M9 8.5c0 3.5 2.5 6 6 6l1.2-1.4-2-1-.9.7a4 4 0 0 1-1.8-1.8l.7-.9-1-2z"
                  fill="currentColor"
                />

              </svg>

              Free Inspection Lo

              <span className="micro-btn-arrow">↗</span>

            </a>

            <a
              className="micro-btn micro-btn-outline"
              href="#services"
            >

              <span aria-hidden="true">🎨</span>

              Services Dekho

            </a>

          </div>

          {/* Trust Indicators */}

          <ul className="micro-trust-list">

            {TRUST.map((item) => (

              <li key={item.text}>

                <span aria-hidden="true">
                  {item.icon}
                </span>

                {item.text}

              </li>

            ))}

          </ul>

          {/* Business Statistics */}

          <div className="micro-hero-stats">

            {STATS.map((stat) => (

              <div
                className="micro-stat"
                key={stat.label}
              >

                <strong>{stat.value}</strong>

                <span>{stat.label}</span>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default MicroSlats;
