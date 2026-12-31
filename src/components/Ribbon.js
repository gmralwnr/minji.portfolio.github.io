import React from "react";

// Each half of the track must be wider than the screen for a seamless loop.
const MIN_ITEMS = 16;

function Ribbon({ items, className }) {
  if (!items || items.length === 0) return null;
  const copies = Math.ceil(MIN_ITEMS / items.length) * 2;

  return (
    <div className={`ribbon ${className}`}>
      <div className="ribbon-track">
        {Array.from({ length: copies }, (_, copy) => (
          <ul key={copy} aria-hidden={copy > 0 ? "true" : undefined}>
            {items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default Ribbon;
