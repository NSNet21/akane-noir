import React, { useMemo, useState } from "react";

// cspell:disable
const swatches = [
  { label: "Surface", value: "#30364d" },
  { label: "Akane", value: "#ff304d" },
  { label: "Muted", value: "#9b8790" },
];

export function ThemePreviewCard({ title = "Akane Noir" }) {
  const [active, setActive] = useState("Akane");
  const activeSwatch = useMemo(
    () => swatches.find((swatch) => swatch.label === active),
    [active],
  );

  return (
    <section className="theme-card" data-theme="akane-noir">
      <header>
        <span className="eyebrow">茜ノワール</span>
        <h1>{title}</h1>
      </header>

      <ul aria-label="Theme swatches">
        {swatches.map((swatch) => (
          <li key={swatch.label}>
            <button
              type="button"
              style={{ "--swatch": swatch.value }}
              aria-pressed={active === swatch.label}
              onClick={() => setActive(swatch.label)}
            >
              {swatch.label}
            </button>
          </li>
        ))}
      </ul>

      <p>Current accent: {activeSwatch?.value ?? "none"}</p>
    </section>
  );
}
// cspell:enable
