
import React, { useEffect, useRef, useState } from "react";
import { processSteps } from "../data/processData";
import "./Process.css";

const Process = ({
  onStepClick,
  onProcessComplete,
}) => {
  const [selectedStep, setSelectedStep] = useState(null);
  const sectionRef = useRef(null);

  // First-time scroll reveal
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const elements = section.querySelectorAll(".process-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("process-visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("process-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  // Escape key closes popup
  useEffect(() => {
    if (!selectedStep) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedStep(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedStep]);

  const handleStepClick = (step) => {
    setSelectedStep(step);
    onStepClick?.(step);
  };

  const closePopup = () => {
    setSelectedStep(null);
  };

  return (
    <section
      className="process-section"
      id="how-we-work"
      ref={sectionRef}
    >
      <div className="process-container">

        {/* Section Heading */}
        <div className="process-heading process-reveal">

          <span className="process-eyebrow">
            HOW WE WORK
          </span>

          <h2>
            Hamaara Simple 5-Step Process
          </h2>

          <p>
            Call se lekar final handover — koi confusion nahi,
            koi surprise nahi.
          </p>

        </div>

        {/* Process Timeline */}
        <div className="process-timeline">

          {/* Connecting Line */}
          <div className="process-line">
            <div className="process-line-fill" />
          </div>

          {processSteps.map((step, index) => (

            <div
              key={step.id}
              className="process-item process-reveal"
              style={{
                "--step-delay": `${index * 140}ms`,
              }}
            >

              {/* Clickable Icon */}
              <button
                type="button"
                className={`process-icon process-icon-${step.color}`}
                onClick={() => handleStepClick(step)}
                aria-label={`View details: ${step.title}`}
                aria-haspopup="dialog"
              >
                <span>{step.icon}</span>
              </button>

              {/* Step Content */}
              <button
                type="button"
                className="process-text"
                onClick={() => handleStepClick(step)}
              >

                <strong>{step.title}</strong>

                <span>{step.description}</span>

              </button>

            </div>

          ))}

        </div>

      </div>

      {/* Step Details Popup */}
      {selectedStep && (

        <div
          className="process-modal-backdrop"
          onClick={closePopup}
        >

          <div
            className="process-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="process-modal-title"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              className="process-modal-close"
              onClick={closePopup}
              aria-label="Close popup"
            >
              ×
            </button>

            <div className="process-modal-icon">
              {selectedStep.icon}
            </div>

            <span className="process-modal-eyebrow">
              STEP {selectedStep.id} OF 5
            </span>

            <h3 id="process-modal-title">
              {selectedStep.title}
            </h3>

            <p>{selectedStep.detail}</p>

            <button
              type="button"
              className="process-modal-button"
              onClick={() => {
                if (selectedStep.id === processSteps.length) {
                  onProcessComplete?.(selectedStep);
                }

                closePopup();
              }}
            >
              Got It <span>→</span>
            </button>

          </div>

        </div>

      )}

    </section>
  );
};

export default Process;
