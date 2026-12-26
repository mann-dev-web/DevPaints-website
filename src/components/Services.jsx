
import React, { useState } from "react";
import { brands, services } from "../data/servicesData";
import "./Services.css";

const Services = ({
  onBrandClick,
  onServiceClick,
  onAllServicesClick,
}) => {
  const [selectedBrands, setSelectedBrands] = useState(
    brands.filter((brand) => brand.active).map((brand) => brand.id)
  );

  const [showAll, setShowAll] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const handleBrandClick = (brand) => {
    setSelectedBrands((previous) =>
      previous.includes(brand.id)
        ? previous.filter((id) => id !== brand.id)
        : [...previous, brand.id]
    );

    // Future custom functionality
    onBrandClick?.(brand);
  };

  const handleShowAll = () => {
    setShowAll((previous) => !previous);

    // Future custom functionality
    onAllServicesClick?.();
  };

  const handleServiceClick = (service) => {
    setSelectedService(service);

    // Future custom functionality
    onServiceClick?.(service);
  };

  const closePopup = () => {
    setSelectedService(null);
  };

  const visibleServices = showAll
    ? services
    : services.slice(0, 3);

  return (
    <section className="services-section" id="services">

      {/* Authorized Brands */}
      <div className="brands-bar">
        <div className="brands-inner">

          <span className="brands-label">
            AUTHORIZED BRANDS
          </span>

          <div className="brands-list">
            {brands.map((brand) => (
              <button
                key={brand.id}
                type="button"
                className={`brand-pill ${
                  selectedBrands.includes(brand.id)
                    ? "brand-active"
                    : ""
                }`}
                onClick={() => handleBrandClick(brand)}
                aria-pressed={selectedBrands.includes(brand.id)}
              >
                {brand.name}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Services Header */}
      <div className="services-container">

        <div className="services-header">

          <div className="services-heading">
            <span className="services-eyebrow">
              OUR SERVICES
            </span>

            <h2>
              Hamaari 6 Core Services
            </h2>

            <p>
              Ghar se office tak — har jagah ka painting kaam.
              Quality guaranteed.
            </p>
          </div>

          <div className="all-services-wrapper">

            <button
              className="all-services-btn"
              type="button"
              onClick={handleShowAll}
              aria-expanded={showAll}
            >
              {showAll ? "Kam Services" : "Sabhi Services"}
              <span>{showAll ? "↑" : "→"}</span>
            </button>

            <span className="services-tooltip">
              {showAll
                ? "Show fewer services"
                : "Explore all our services"}
            </span>

          </div>

        </div>

        {/* Service Cards */}
        <div className="services-grid">

          {visibleServices.map((service) => (

            <button
              key={service.id}
              type="button"
              className="service-card"
              onClick={() => handleServiceClick(service)}
              aria-label={`View ${service.title} details`}
            >

              {/* Image */}
              <div
                className={`service-image service-${service.color}`}
              >

                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                />

                {service.badge && (
                  <span className="service-badge">
                    {service.badge}
                  </span>
                )}

                <span className="service-image-overlay">
                  View Details ↗
                </span>

              </div>

              {/* Content */}
              <div className="service-content">

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="service-bottom">

                  <div>
                    <span className="starting-label">
                      Starting from
                    </span>

                    <strong className="service-price">
                      {service.price}
                    </strong>
                  </div>

                  <span className="service-arrow">
                    →
                  </span>

                </div>

              </div>

            </button>

          ))}

        </div>

      </div>

      {/* Service Details Popup */}
      {selectedService && (

        <div
          className="service-modal-backdrop"
          onClick={closePopup}
        >

          <div
            className="service-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={closePopup}
              aria-label="Close popup"
            >
              ×
            </button>

            <img
              src={selectedService.image}
              alt={selectedService.imageAlt}
              className="modal-image"
            />

            <div className="modal-content">

              <span className="services-eyebrow">
                THE DEV PAINTS
              </span>

              <h2 id="service-modal-title">
                {selectedService.title}
              </h2>

              <p>{selectedService.details}</p>

              <strong className="modal-price">
                Starting from {selectedService.price}
              </strong>

              <a
                href="#contact"
                className="modal-contact-btn"
                onClick={closePopup}
              >
                Get a Free Quote ↗
              </a>

            </div>

          </div>

        </div>

      )}

    </section>
  );
};

export default Services;
