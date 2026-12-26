
import { useEffect, useRef, useState } from "react";
import serviceAreas from "./serviceAreaData";
import "./ServiceAreas.css";

export default function ServiceAreas() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedArea, setSelectedArea] = useState(null);

  // Reveal section on first scroll
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Toggle area popup
  const handleAreaClick = (area) => {
    setSelectedArea((current) =>
      current === area ? null : area
    );
  };

  return (
    <section
      ref={sectionRef}
      className={`service-areas ${isVisible ? "is-visible" : ""}`}
    >
      <div className="service-areas-container">

        <div className="service-areas-heading">
          <span className="service-eyebrow">
            SERVICE AREAS
          </span>

          <h2>Jaipur Mein Kahan Kaam Karte Hain</h2>

          <p>
            Jaipur ke sabhi major areas mein available —
            apna area check karo
          </p>
        </div>

        <div className="service-areas-list">
          {serviceAreas.map((area, index) => (
            <div
              className="service-area-wrapper"
              key={area}
              style={{ "--item-index": index }}
            >
              <button
                type="button"
                className={`service-area-button ${
                  selectedArea === area ? "active" : ""
                }`}
                onClick={() => handleAreaClick(area)}
                aria-expanded={selectedArea === area}
              >
                {area}
              </button>

              {selectedArea === area && (
                <div className="service-area-popup">
                  <span className="popup-indicator" />

                  <strong>{area}</strong>

                  <p>
                    Need painting or waterproofing services
                    in {area}?
                  </p>

                  <span className="popup-footer">
                    Contact us for service details.
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
