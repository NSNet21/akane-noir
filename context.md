# Red Theme Context

This directory is for the future `Akane Noir` VS Code color theme extension.

## Boundary

This subfolder is one standalone VS Code theme extension context.

The workspace root is a shared coordination space with its own `CONTEXT.md`, but it is not a git repository, package, extension, or shared publish unit.

This subfolder will become its own GitHub repository with its own package, README, releases, tags, and Marketplace publishing lifecycle.

Root `CONTEXT.md` owns workspace-level agreements. This file owns Akane Noir-specific palette, token, asset, and README decisions.

## Identity

| Field | Draft value |
| --- | --- |
| Working folder | `red-theme` |
| Package name | `akane-noir` |
| Marketplace publisher | `nsnet` |
| Extension id | `nsnet.akane-noir` |
| Planned GitHub repo | `https://github.com/NSNet21/akane-noir` |
| GitHub repo description | `A calm gray-dark VS Code theme with warm akane accents by Akame.` |
| Display name | `Akane Noir` |
| Theme label | `Akane Noir` |
| Japanese tagline | `茜ノワール` |
| Author/brand | `Akame` |
| License | `MIT` |
| Version seed | `0.1.0` |
| VS Code theme type | `vs-dark` |
| VS Code engine baseline | `^1.85.0` |
| First release variant | Gray-dark only |
| First release extension scope | Theme-only |

The working folder does not need to be renamed immediately. Final package, repository, Marketplace, and theme file names should use `akane-noir`.

Use kebab-case for technical identities such as package name, repository name, theme file name, and Marketplace extension id. Use `Akane Noir` and `茜ノワール` for display/branding surfaces.

Use `Akame` in package author metadata and README/Marketplace copy, but keep the theme label as `Akane Noir`.

## Files In This Directory

| File | Purpose |
| --- | --- |
| `context.md` | Short operational context for this subdir. |
| `theme-metadata.md` | Detailed human-readable metadata/config brief. |
| `theme-config.seed.json` | Structured seed data for future `package.json` and theme JSON generation. |
| `package.json` | VS Code extension manifest for the local prototype. |
| `themes/akane-noir-color-theme.json` | Current Akane Noir color theme JSON. |
| `scripts/validate-theme.mjs` | Local validation script for manifest/theme structure. |
| `samples/` | Visual inspection files across languages and config formats. |
| `assets/icon.png` | Current Marketplace/package icon. |
| `screen-shot/` | README/Marketplace preview screenshots. |

## Planned Extension Shape

```text
red-theme/
  package.json
  README.md
  CHANGELOG.md
  LICENSE
  .vscodeignore
  assets/
    icon.png
    preview.png
  themes/
    akane-noir-color-theme.json
  context.md
  theme-metadata.md
  theme-config.seed.json
```

## Current Direction

Gray-dark editor theme with muted surfaces and akane/crimson accenting. The base uses blue-gray/noir surfaces rather than pure black. Akane red is reserved for focus, active accents, important syntax roles, and selected UI emphasis.

The original screenshot is inspiration only. Akane Noir should become its own Akame-branded theme, not a copy of the screenshot theme.

The first usable prototype is now visually tuned across core VS Code surfaces. Treat the current palette as frozen for first-pass baseline work. If a new VS Code surface looks out of place during real usage, patch that surface specifically instead of adding broad color coverage speculatively.

## Concept Tagline

Draft only, not final marketing copy:

```text
A calm gray-dark theme with warm akane accents, built for readable long coding sessions with a quiet noir mood.
```

This can be rewritten later after the final palette and preview are ready.

## Syntax Direction

Current baseline:

| Syntax role | Direction |
| --- | --- |
| Comments | Muted gray, italic. |
| Keywords | Strong akane red. |
| Strings | Bright readable green. |
| Functions/methods | Clear cyan/blue. |
| Variables/properties | Akane red and red-pink. |
| Numbers/constants | Amber/yellow. |
| Errors/invalid | Akane/crimson red. |

Keep syntax colorful enough to scan quickly, but avoid high saturation neon as the default Akane Noir personality.

Enable `semanticHighlighting: true` in the theme JSON and include `semanticTokenColors` so TypeScript and other modern language servers can color symbols more accurately.

Include baseline integrated terminal colors in the first release. Tune them after local testing if they feel too loud or low contrast.

Include baseline Git and diff colors in the first release. Keep diff backgrounds subtle enough that code remains readable.

## Validation

Run local validation from this directory:

```bash
npm test
```

The validator checks:

- `package.json` contributes the expected theme.
- Theme name, type, and semantic highlighting are correct.
- Required workbench color keys are present.
- Known unsupported color keys do not reappear.
- Color values are valid hex colors.
- Token color rules have scopes/settings and do not use unsupported token backgrounds.

This validation is not a visual replacement. Use it as a regression guard, then inspect the theme in VS Code by eye.

## Preview Direction

Use a realistic VS Code editor screenshot or editor-style mockup as the primary Marketplace/README preview.

Include light branding only:

| Element | Value |
| --- | --- |
| Display name | `Akane Noir` |
| Tagline | `茜ノワール` |
| Credit | `by Akame` |

Use a JavaScript or TypeScript code sample that can also be reused for the other theme previews.

Use TypeScript as the baseline preview/sample language.

## Icon Direction

Icon concept has been generated and added to `assets/icon.png`.

Current icon direction:

| Element | Direction |
| --- | --- |
| Shape | Minimal square Marketplace icon. |
| Symbol | Akane/crimson eye and aperture mark with a brush-ring feel. |
| Mood | Quiet noir, Japanese-inspired, modern developer tool. |
| Background | Gray-dark, subtly tinted, not pure black. |
| Text | No text in the icon. |

Key seed colors:

| Role | Draft color |
| --- | --- |
| Editor background | `#30364d` |
| Activity/sidebar surface | `#23283a` |
| Foreground | `#d9e1ff` |
| Muted foreground | `#8f9bb8` |
| Akane/crimson accent | `#ff304d` |
| Blue accent | `#1fa2ff` |
| Green string accent | `#8cff6a` |
| Purple keyword accent | `#d76dff` |

## Next Work

1. Keep using the theme locally and patch only visibly broken surfaces.
2. Install and inspect the packaged `.vsix` after icon/preview changes.
3. Initialize git inside `red-theme/` only when ready to start the standalone repository.
4. Add the real GitHub repository URL to `package.json` after repo creation.
5. Package again without temporary README base URL flags after GitHub metadata is real.
6. Do not publish until the package has been inspected locally after the final repo metadata pass.
