import React, { type ReactNode, useState } from "react";

type ThemeRole = "surface" | "accent" | "text";

interface Swatch {
  role: ThemeRole;
  label: string;
  value: `#${string}`;
}

const swatches: Swatch[] = [
  { role: "surface", label: "Editor", value: "#30364d" },
  { role: "accent", label: "Akane", value: "#ff304d" },
  { role: "text", label: "Foreground", value: "#ead9df" }
];

function Badge({ children }: { children: ReactNode }) {
  return <span className="badge">{children}</span>;
}

export default function AkaneNoirPanel() {
  const [selected, setSelected] = useState<Swatch>(swatches[1]);

  return (
    <main className="preview-shell">
      <Badge>茜ノワール</Badge>
      <h1>Akane Noir</h1>

      <div className="swatch-grid">
        {swatches.map((swatch) => (
          <button
            key={swatch.role}
            type="button"
            className={selected.role === swatch.role ? "is-active" : ""}
            onClick={() => setSelected(swatch)}
          >
            <span>{swatch.label}</span>
            <code>{swatch.value}</code>
          </button>
        ))}
      </div>

      <p>{`Selected ${selected.label}: ${selected.value}`}</p>
    </main>
  );
}
