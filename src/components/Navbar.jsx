
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Logo from "./Logo";
import "./Navbar.css";

// Contact Details
const PHONES = ["9214587015", "7568305648"];
const WHATSAPP_NUMBER = "919214587015";
const WHATSAPP_MESSAGE =
  "Hello Dev Paints, mujhe painting ki quote chahiye.";

// Services Dropdown
const SERVICES = [
  "Interior Painting",
  "Exterior Painting",
  "Waterproofing",
  "Texture Design",
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeAll = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  // Close menu with Escape key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeAll();

    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

  return (
    <header className="navbar">
      <div className="navbar-inner">

        {/* Logo */}
        <Link
          to="/"
          className="brand"
          onClick={closeAll}
          aria-label="Dev Paints home"
        >
          <Logo />
        </Link>

        {/* Mobile Menu Button */}
        <button
          className={`menu-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
        >
          <span />
          <span />
          <span />
        </button>

        {/* Navigation */}
        <nav
          id="nav-menu"
          className={`nav-menu ${menuOpen ? "open" : ""}`}
        >
          <ul className="nav-links">

            {/* Home */}
            <li>
              <Link to="/" onClick={closeAll}>
                <span className="icon" aria-hidden="true"></span>
                HOME
              </Link>
            </li>

            {/* Services Dropdown */}
            <li className={`has-dropdown ${servicesOpen ? "open" : ""}`}>

              <button
                className="dropdown-toggle"
                onClick={() => setServicesOpen((v) => !v)}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
              >
                <span className="icon" aria-hidden="true"></span>
                SERVICES
                <span className="caret" aria-hidden="true">▾</span>
              </button>

              <ul className="dropdown">

                {/* Main Services Page */}
                <li>
                  <Link to="/services" onClick={closeAll}>
                    All Services
                  </Link>
                </li>

                {SERVICES.map((name) => (
                  <li key={name}>
                    <Link to="/services" onClick={closeAll}>
                      {name}
                    </Link>
                  </li>
                ))}

              </ul>
            </li>

            {/* Gallery */}
            <li>
              <Link to="/gallery" onClick={closeAll}>
                <span className="icon" aria-hidden="true"></span>
                GALLERY
              </Link>
            </li>

            {/* About */}
            <li>
              <Link to="/about" onClick={closeAll}>
                <span className="icon" aria-hidden="true"></span>
                ABOUT US
              </Link>
            </li>

            {/* Contact */}
            <li>
              <Link to="/contact" onClick={closeAll}>
                {/* <span className="icon" aria-hidden="true">📞</span> */}
                <span className="icon" aria-hidden="true"></span>
                CONTACT
              </Link>
            </li>

          </ul>

          {/* Contact Information */}
          <div className="nav-contact">

            <div className="phones">
              {PHONES.map((p) => (
                <a key={p} href={`tel:+91${p}`}>
                  <span aria-hidden="true">📞</span> {p}
                </a>
              ))}
            </div>

            {/* WhatsApp */}
            <a
              className="whatsapp-btn"
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />

                <path
                  d="M9 8.5c0 3.5 2.5 6 6 6l1.2-1.4-2-1-.9.7a4 4 0 0 1-1.8-1.8l.7-.9-1-2z"
                  fill="currentColor"
                />
              </svg>

              WhatsApp
            </a>

          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
