
import React, { useRef, useState } from "react";
import "./BrandLogoStrip.css";

const DEFAULT_LOGOS = [
  { id: "asian", name: "Asian Paints", src: "/logos/asian-paints.svg" },
  { id: "berger", name: "Berger Paints", src: "/logos/berger-paints.svg" },
  { id: "nerolac", name: "Nerolac", src: "/logos/nerolac.svg" },
  { id: "drfixit", name: "Dr. Fixit", src: "/logos/dr-fixit.svg" },
  { id: "pidilite", name: "Pidilite", src: "/logos/pidilite.svg" },
  { id: "dulux", name: "Dulux", src: "/logos/dulux.svg" },
  { id: "jsw", name: "JSW Paints", src: "/logos/jsw-paints.svg" },
];

function BrandLogoStrip({
  logos = DEFAULT_LOGOS,
  speed = 45,
  height = 100,
  logoHeight = 43,
  gap = 75,
  background = "#ffffff",
  pauseOnHover = true,
}) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const groupRef = useRef(null);

  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);

  const drag = useRef({
    active: false,
    lastX: 0,
  });

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    drag.current.active = true;
    drag.current.lastX = event.clientX;

    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    setPaused(true);
  };

  const handlePointerMove = (event) => {
    if (!drag.current.active) return;

    const groupWidth = groupRef.current?.offsetWidth;
    if (!groupWidth || !trackRef.current) return;

    const delta = event.clientX - drag.current.lastX;
    drag.current.lastX = event.clientX;

    const current = Number(
      trackRef.current.dataset.offset || 0
    );

    const next = ((current - delta) % groupWidth + groupWidth) % groupWidth;

    trackRef.current.dataset.offset = next;
    trackRef.current.style.transform = `translate3d(${-next}px,0,0)`;
  };

  const handlePointerUp = () => {
    drag.current.active = false;
    setDragging(false);
    setPaused(false);
  };

  const renderGroup = (copy = false) => (
    <div
      className="brand-logo-group"
      ref={!copy ? groupRef : null}
      aria-hidden={copy}
      key={copy ? "copy" : "original"}
    >
      {logos.map((logo) => (
        <div className="brand-logo-item" key={logo.id}>
          <img
            src={logo.src}
            alt={copy ? "" : logo.name}
            draggable="false"
          />
        </div>
      ))}
    </div>
  );

  return (
    <section
      className="brand-strip"
      style={{
        "--strip-height": `${height}px`,
        "--logo-height": `${logoHeight}px`,
        "--logo-gap": `${gap}px`,
        "--strip-background": background,
        "--loop-duration": `${Math.max(8, 1000 / Math.max(speed, 1))}s`,
      }}
    >
      <div
        ref={viewportRef}
        className={`brand-strip-viewport ${dragging ? "is-dragging" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => pauseOnHover && setPaused(true)}
        onMouseLeave={() => {
          if (!drag.current.active) setPaused(false);
        }}
      >
        <div
          className={`brand-strip-track ${paused ? "is-paused" : ""}`}
          ref={trackRef}
        >
          {renderGroup(false)}
          {renderGroup(true)}
        </div>
      </div>
    </section>
  );
}

export default BrandLogoStrip;
