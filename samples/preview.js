const palette = {
  surface: "#30364d",
  accent: "#ff304d",
  muted: "#9b8790",
  text: "#ead9df"
};

function createThemeMessage(name = "Akane Noir") {
  const enabled = Boolean(name && palette.accent);
  return enabled ? `${name} is ready with ${palette.accent}` : "Theme disabled";
}

console.log(createThemeMessage());

export class ThemeStore {
  constructor(initialPalette = palette) {
    this.palette = initialPalette;
  }

  get accentLabel() {
    return `Focused icon color: ${this.palette.accent}`;
  }
}
