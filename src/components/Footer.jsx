
import "./Footer.css";

const services = [
  { label: "Interior Painting", href: "#services" },
  { label: "Exterior Painting", href: "#services" },
  { label: "Waterproofing", href: "#services" },
  { label: "Texture Work", href: "#services" },
  { label: "Wall Putty", href: "#services" },
];

const company = [
  { label: "About Us", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
  { label: "Blog", href: "#blog" },
];

const contactDetails = [
  {
    icon: "☎",
    label: "9214587015",
    href: "tel:+919214587015",
  },
  {
    icon: "☎",
    label: "7568305664",
    href: "tel:+917568305664",
  },
  {
    icon: "◉",
    label: "WhatsApp",
    href: "https://wa.me/919214587015",
    external: true,
  },
  {
    icon: "✉",
    label: "thedevpaints@gmail.com",
    href: "mailto:thedevpaints@gmail.com",
  },
];

function FooterLinks({ title, links }) {
  return (
    <div className="footer-column">
      <h3 className="footer-column-title">{title}</h3>

      <ul className="footer-link-list">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="site-footer" id="footer">

      <div className="footer-container">

        {/* MAIN FOOTER */}

        <div className="footer-main">

          {/* BRAND */}

          <div className="footer-brand">

            <a href="#home" className="footer-logo">

              <span className="footer-logo-icon">
                <svg
                  viewBox="0 0 40 40"
                  width="29"
                  height="29"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 8h16v5H12z"
                    fill="currentColor"
                  />
                  <path
                    d="M15 13h10v12H15z"
                    fill="currentColor"
                  />
                  <path
                    d="M18 25h4v8h-4z"
                    fill="currentColor"
                  />
                  <path
                    d="M16 17h8"
                    stroke="#24241B"
                    strokeWidth="1.5"
                  />
                </svg>
              </span>

              <span className="footer-logo-text">
                <strong>DEV</strong>
                <strong>PAINTS</strong>
              </span>

            </a>

            <p className="footer-description">
              Jaipur ki most trusted painting aur
              waterproofing company. Quality,
              transparency aur guarantee —
              yahi hamaara commitment.
            </p>

            <span className="footer-location">
              <span>⌖</span> Jaipur, Rajasthan
            </span>

          </div>

          {/* SERVICES */}

          <FooterLinks
            title="SERVICES"
            links={services}
          />

          {/* COMPANY */}

          <FooterLinks
            title="COMPANY"
            links={company}
          />

          {/* CONTACT */}

          <div className="footer-column footer-contact">

            <h3 className="footer-column-title">
              CONTACT
            </h3>

            <ul className="footer-link-list">

              {contactDetails.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={
                      item.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    <span className="footer-contact-icon">
                      {item.icon}
                    </span>

                    <span>{item.label}</span>
                  </a>
                </li>
              ))}

            </ul>

          </div>

        </div>

        {/* BOTTOM FOOTER */}

        <div className="footer-bottom">

          <p className="footer-copyright">
            © {currentYear}{" "}
            <strong>Dev Paints</strong>.
            Jaipur, Rajasthan · All Rights Reserved
          </p>

          <div className="footer-bottom-right">

            <a href="#privacy">
              Privacy Policy
            </a>

            <span className="footer-separator">·</span>

            <a href="#sitemap">
              Sitemap
            </a>

            <button
              type="button"
              className="footer-back-top"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
            >
              ↑
            </button>

          </div>

        </div>

      </div>

    </footer>
  );
}
