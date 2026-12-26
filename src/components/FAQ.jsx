
import { useState } from "react";
import "./FAQ.css";

const faqData = [
  {
    question: "JAIPUR MEIN PAINTING KA RATE KYA HAI?",
    answer:
      "Interior ₹8/sqft se, exterior ₹12/sqft se, texture ₹25/sqft se. Exact quote free inspection mein milega. Call: 9214587015",
  },
  {
    question: "FREE INSPECTION KAISE MILEGI?",
    answer:
      "WhatsApp ya call karo — team Jaipur mein aayegi, site dekhegi aur written estimate degi. Bilkul free, koi pressure nahi.",
  },
  {
    question: "5 SAAL GUARANTEE MEIN KYA COVER HOTA HAI?",
    answer:
      "Treated area se dobara problem aaye toh free repair. Sab written document mein pehle se clearly likha hota hai.",
  },
  {
    question: "KITNE DIN MEIN KAAM COMPLETE HOGA?",
    answer:
      "2BHK interior 4-5 din, exterior 3-4 din, waterproofing 1-3 din Exact timeline site inspection mein bata dete hain.",
  },
  {
    question: "KAUNSE BRANDS USE KARTE HAIN?",
    answer:
      "Sirf Asian Paints, Berger, Nerolac, Dr. Fixit, Pidilite, Fosroc — koi local ya duplicate product nahi.",
  },
  {
    question: "KYA RAJASTHAN KE DOOSRE CITIES MEIN BHI SERVICE HAI?",
    answer:
      "Abhi primary service Jaipur aur surrounding areas mein hai. Doosre cities ke liye call karein: 9214587015.",
  },
];

const WHATSAPP_NUMBER = "919214587015";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello! I want to enquire about your painting and waterproofing services."
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="faq-section">
      <div className="faq-container">

        {/* LEFT CONTENT */}

        <div className="faq-left">

          <span className="faq-eyebrow">FAQS</span>

          <h2>
            Jo Log Poochte
            <br />
            Hain
          </h2>

          <p className="faq-subtitle">
            Honest jawab — koi bhi sawaal ho seedha poochho.
          </p>

          <button
            className="faq-whatsapp-btn"
            onClick={openWhatsApp}
            type="button"
          >
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.09.55 4.13 1.6 5.93L.12 24l6.34-1.66a11.87 11.87 0 0 0 5.64 1.43h.01c6.55 0 11.88-5.33 11.88-11.88a11.8 11.8 0 0 0-3.47-8.41ZM12.1 21.75a9.9 9.9 0 0 1-5.05-1.39l-.36-.21-3.76.99 1-3.67-.23-.38a9.87 9.87 0 0 1-1.52-5.21c0-5.47 4.45-9.92 9.93-9.92a9.85 9.85 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.93 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.23-.65.08-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.49s1.08 2.89 1.23 3.09c.15.2 2.12 3.24 5.14 4.55.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" />
            </svg>

            Seedha Poochho
          </button>

        </div>

        {/* RIGHT FAQ ACCORDION */}

        <div className="faq-right">

          {faqData.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                className={`faq-item ${isOpen ? "faq-active" : ""}`}
                key={faq.question}
              >

                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>

                  <span className="faq-toggle-icon">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <div
                  className={`faq-answer-wrapper ${
                    isOpen ? "answer-open" : ""
                  }`}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
