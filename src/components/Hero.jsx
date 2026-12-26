import "./Hero.css";

// ✏️ अपनी details यहाँ बदलें
const WHATSAPP_NUMBER = "919214587015"; // country code (91) के साथ, बिना + के
const WHATSAPP_MESSAGE =
  "Hello Dev Paints, mujhe free inspection chahiye. Please contact karein.";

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

// हर bubble का एक class है जो Hero.css में उसका रंग, साइज़ और जगह तय करता है
const BUBBLES = ["glow", "yellow", "orange", "blue", "green", "purple"];

function Hero() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <span className="hero-badge">
          <span className="badge-dot" aria-hidden="true" />
          Jaipur ki #1 Painting Service
        </span>

        <h1 className="hero-title">
          <span className="line-dark">NAYE RANG SE</span>
          <span className="line-gold">NAYA GHAR</span>
        </h1>

        <p className="hero-text">
          Jaipur mein <strong>700+ satisfied families</strong> ka bharosa —
          Interior, Exterior, Waterproofing, Texture aur Wall Putty.{" "}
          <strong>Asian Paints certified. 5-year guarantee.</strong>
        </p>

        <div className="hero-buttons">
          <a
            className="btn btn-primary"
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
          </a>

          <a className="btn btn-outline" href="#services">
            <span aria-hidden="true">🎨</span> Services Dekho
          </a>
        </div>

        <ul className="trust-list">
          {TRUST.map((t) => (
            <li key={t.text}>
              <span aria-hidden="true">{t.icon}</span> {t.text}
            </li>
          ))}
        </ul>

        <div className="stats">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* दाईं तरफ़ ऊपर-नीचे तैरते bubbles (सिर्फ़ सजावट) */}
      <div className="bubbles" aria-hidden="true">
        {BUBBLES.map((name) => (
          <span key={name} className={`bubble bubble-${name}`} />
        ))}
      </div>
    </section>
  );
}

export default Hero;
