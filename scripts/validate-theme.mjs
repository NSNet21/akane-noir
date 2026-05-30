import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const packagePath = path.join(root, "package.json");
const packageJson = readJson(packagePath);
const themeContribution = packageJson.contributes?.themes?.[0];

assert(themeContribution, "package.json must contribute one theme.");
assert(themeContribution.label === "Akane Noir", "Theme contribution label must be Akane Noir.");
assert(themeContribution.uiTheme === "vs-dark", "Theme contribution must use vs-dark.");

const themePath = path.join(root, themeContribution.path.replace(/^\.\//, ""));
const theme = readJson(themePath);

assert(theme.name === "Akane Noir", "Theme JSON name must be Akane Noir.");
assert(theme.type === "dark", "Theme JSON type must be dark.");
assert(theme.semanticHighlighting === true, "semanticHighlighting must be true.");
assert(theme.colors && typeof theme.colors === "object", "Theme must define workbench colors.");
assert(Array.isArray(theme.tokenColors), "Theme must define tokenColors.");
assert(theme.semanticTokenColors, "Theme must define semanticTokenColors.");

const requiredColors = [
  "activityBar.background",
  "activityBar.foreground",
  "activityBar.inactiveForeground",
  "sideBar.background",
  "sideBarSectionHeader.border",
  "editor.background",
  "editor.foreground",
  "editorCursor.foreground",
  "editorGroup.emptyBackground",
  "tab.activeBackground",
  "tab.hoverBorder",
  "quickInput.background",
  "quickInputList.focusForeground",
  "menu.background",
  "menu.selectionBackground",
  "panel.background",
  "panelTitle.activeBorder",
  "terminal.background",
  "terminal.foreground",
  "problemsErrorIcon.foreground",
  "textLink.foreground"
];

for (const key of requiredColors) {
  assert(key in theme.colors, `Missing required color: ${key}`);
}

const forbiddenColorPrefixes = [
  "auxiliaryBar.",
  "auxiliaryBarTitle.",
  "auxiliaryBarSectionHeader."
];

const forbiddenColorKeys = [
  "menu.mnemonicLabelForeground",
  "menu.mnemonicLabelBackground",
  "menu.scrollbarShadow"
];

for (const key of Object.keys(theme.colors)) {
  for (const prefix of forbiddenColorPrefixes) {
    assert(!key.startsWith(prefix), `Unsupported VS Code color key: ${key}`);
  }
  assert(!forbiddenColorKeys.includes(key), `Unsupported VS Code color key: ${key}`);
  assert(isHexColor(theme.colors[key]), `Invalid color value for ${key}: ${theme.colors[key]}`);
}

for (const rule of theme.tokenColors) {
  assert(rule.name, "Every token color rule must have a name.");
  assert(rule.scope, `Token color rule ${rule.name} must have a scope.`);
  assert(rule.settings, `Token color rule ${rule.name} must have settings.`);
  assert(!("background" in rule.settings), `Token color rule ${rule.name} must not use background.`);
  if (rule.settings.foreground) {
    assert(isHexColor(rule.settings.foreground), `Invalid token foreground in ${rule.name}.`);
  }
}

console.log("Akane Noir theme validation passed.");

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function isHexColor(value) {
  return typeof value === "string" && /^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/.test(value);
}
