type ThemeMood = "calm" | "focused" | "noir";

interface PaletteToken {
  name: string;
  hex: string;
  role: "surface" | "accent" | "syntax";
}

const akanePalette: PaletteToken[] = [
  { name: "editor", hex: "#30364d", role: "surface" },
  { name: "akane", hex: "#ff304d", role: "accent" },
  { name: "signal", hex: "#66ccff", role: "syntax" }
];

export function renderThemeLabel(mood: ThemeMood = "noir"): string {
  const accent = akanePalette.find((token) => token.role === "accent");

  if (!accent) {
    throw new Error("Missing akane accent token");
  }

  return `Akane Noir keeps ${mood} focus with ${accent.hex}`;
}

console.log(renderThemeLabel());
