
import React, { useEffect, useRef } from "react";
import {
  trustStats,
  trustGuarantee,
  trustFeatures,
} from "../data/trustData";

import "./Trust.css";

const Trust = ({
  onStatClick,
  onGuaranteeClick,
  onFeatureClick,
  onTrustCardClick,
}) => {
  const sectionRef = useRef(null);

  // Reveal elements only on their first scroll appearance
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const revealElements =
      section.querySelectorAll(".trust-reveal");

    // Fallback for browsers without IntersectionObserver
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => {
        element.classList.add("trust-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("trust-visible");

            // Reveal only once
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Keyboard support for clickable yellow panel
  const handlePanelKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();

      onTrustCardClick?.({
        id: "trust-record",
        type: "trust-panel",
      });
    }
  };

  const handleStatClick = (stat) => {
    onStatClick?.(stat);

    onTrustCardClick?.({
      ...stat,
      type: "stat",
    });
  };

  const handleGuaranteeClick = () => {
    onGuaranteeClick?.(trustGuarantee);

    onTrustCardClick?.({
      ...trustGuarantee,
      type: "guarantee",
    });
  };

  const handleFeatureClick = (feature) => {
    onFeatureClick?.(feature);

    onTrustCardClick?.({
      ...feature,
      type: "feature",
    });
  };

  return (
    <section
      className="trust-section"
      id="why-us"
      ref={sectionRef}
    >
      <div className="trust-container">

        {/* LEFT SIDE */}
        <div
          className="trust-yellow-panel trust-reveal"
          role="button"
          tabIndex={0}
          onClick={() =>
            onTrustCardClick?.({
              id: "trust-record",
              type: "trust-panel",
            })
          }
          onKeyDown={handlePanelKeyDown}
          aria-label="View The Dev Paints trust record"
        >

          <h3 className="trust-panel-heading">
            Jaipur Mein Hamaara Track Record
          </h3>

          {/* Statistics */}
          <div className="trust-stats-grid">

            {trustStats.map((stat, index) => (

              <button
                key={stat.id}
                type="button"
                className="trust-stat-box trust-reveal"
                style={{
                  "--reveal-delay": `${index * 100}ms`,
                }}
                onClick={(event) => {
                  event.stopPropagation();
                  handleStatClick(stat);
                }}
              >
                <strong>{stat.number}</strong>

                <span>{stat.label}</span>

              </button>

            ))}

          </div>

          {/* Guarantee Box */}
          <button
            type="button"
            className="trust-guarantee-box trust-reveal"
            onClick={(event) => {
              event.stopPropagation();
              handleGuaranteeClick();
            }}
          >

            <span className="guarantee-number">
              {trustGuarantee.number}
            </span>

            <div className="guarantee-content">

              <h4>{trustGuarantee.title}</h4>

              <p>{trustGuarantee.description}</p>

            </div>

          </button>

        </div>

        {/* RIGHT SIDE */}
        <div className="trust-right-content">

          <div className="trust-heading trust-reveal">

            <span className="trust-eyebrow">
              WHY DEV PAINTS
            </span>

            <h2>
              700+ Families Ne Kyun
              <br className="trust-desktop-break" />
              Chuna Humein?
            </h2>

          </div>

          {/* Trust Features */}
          <div className="trust-features-list">

            {trustFeatures.map((feature, index) => (

              <button
                type="button"
                key={feature.id}
                className="trust-feature-card trust-reveal"
                style={{
                  "--reveal-delay": `${index * 120}ms`,
                }}
                onClick={() => handleFeatureClick(feature)}
              >

                <span className="trust-feature-icon">
                  {feature.icon}
                </span>

                <span className="trust-feature-content">

                  <strong>{feature.title}</strong>

                  <span>{feature.description}</span>

                </span>

                <span className="trust-feature-arrow">
                  ↗
                </span>

              </button>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Trust;
