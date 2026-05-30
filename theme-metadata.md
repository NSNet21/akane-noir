# Red Theme Metadata And Configuration Brief

This file is the source-of-truth draft for building and publishing the `Akane Noir` VS Code color theme extension.

## Naming

| Field | Draft value | Notes |
| --- | --- | --- |
| Working folder | `red-theme` | Local preparation folder only. |
| Extension package name | `akane-noir` | Marketplace-safe package id. Lowercase, hyphenated. |
| Display name | `Akane Noir` | Public Marketplace and theme picker name. |
| Theme label | `Akane Noir` | Name shown in VS Code theme picker. |
| Japanese tagline | `茜ノワール` | Branding line for README/Marketplace copy. |
| Theme uiTheme | `vs-dark` | Dark theme family. |
| Marketplace publisher | `nsnet` | Seen in the Marketplace publisher dashboard screenshot. |
| Author/brand | `Akame` | Public creator brand for this theme family. |
| Initial version | `0.1.0` | First Marketplace release version. |
| Category | `Themes` | Required Marketplace category for VS Code themes. |
| Extension kind | `ui` | Theme extensions run on the UI side. |

## What VS Code Calls This

The extension-level metadata is the VS Code extension manifest, stored in `package.json`.

The actual color theme is a VS Code color theme JSON file, usually stored under `themes/*.json`.

The key package contribution point is:

```json
{
  "contributes": {
    "themes": [
      {
        "label": "Akane Noir",
        "uiTheme": "vs-dark",
        "path": "./themes/akane-noir-color-theme.json"
      }
    ]
  }
}
```

Useful terms:

| Term | Meaning |
| --- | --- |
| Extension manifest | `package.json`; publisher, name, version, categories, contributes, repository, icon, gallery banner. |
| Theme contribution | The `contributes.themes[]` entry that registers the theme in VS Code. |
| Theme JSON | File containing `colors`, `tokenColors`, and optional semantic token settings. |
| Workbench colors | UI colors such as editor background, sidebar, tabs, activity bar, status bar. |
| TextMate token colors | Syntax highlighting rules under `tokenColors`. |
| Semantic token colors | Language-aware highlighting under `semanticTokenColors`. |

## Package Manifest Draft

```json
{
  "name": "akane-noir",
  "displayName": "Akane Noir",
  "description": "A dark akane/crimson-accented VS Code theme by Akame.",
  "version": "0.1.0",
  "publisher": "nsnet",
  "author": {
    "name": "Akame"
  },
  "license": "MIT",
  "engines": {
    "vscode": "^1.85.0"
  },
  "categories": [
    "Themes"
  ],
  "keywords": [
    "theme",
    "dark theme",
    "red theme",
    "akane",
    "noir",
    "vscode theme",
    "akame"
  ],
  "extensionKind": [
    "ui"
  ],
  "contributes": {
    "themes": [
      {
        "label": "Akane Noir",
        "uiTheme": "vs-dark",
        "path": "./themes/akane-noir-color-theme.json"
      }
    ]
  }
}
```

## Theme Visual Direction

The screenshot suggests a dark editor with muted blue-gray surfaces and sharp red accenting.

| Role | Draft color | Usage |
| --- | --- | --- |
| Base background | `#0b0b0f` | Page/editor shell background. |
| Editor background | `#30364d` | Main code editor surface from preview. |
| Sidebar/activity background | `#23283a` | Left rail and navigation background. |
| Tab active background | `#3a4058` | Active editor tab. |
| Tab inactive background | `#252b3f` | Inactive tab row. |
| Foreground | `#d9e1ff` | General UI/code text. |
| Muted foreground | `#8f9bb8` | Comments, secondary UI labels. |
| Red accent | `#ff304d` | Activity bar active border, errors, important syntax. |
| Blue accent | `#1fa2ff` | Functions, methods, links. |
| Cyan accent | `#00d5ff` | Variables and language support. |
| Green accent | `#8cff6a` | Strings, success states. |
| Yellow accent | `#ffd166` | Constants and warnings. |
| Purple accent | `#d76dff` | Keywords. |
| Orange accent | `#ff9f1c` | Numbers and special constants. |

These are draft capture colors, not final palette decisions. Replace them once the custom theme direction is locked.

## Workbench Color Targets

High-priority UI keys to define first:

```json
{
  "editor.background": "#30364d",
  "editor.foreground": "#d9e1ff",
  "editorLineNumber.foreground": "#8f9bb8",
  "editorCursor.foreground": "#ff304d",
  "editor.selectionBackground": "#4b5578",
  "editor.inactiveSelectionBackground": "#3f4663",
  "editor.lineHighlightBackground": "#363d56",
  "activityBar.background": "#23283a",
  "activityBar.foreground": "#ffffff",
  "activityBar.inactiveForeground": "#8f9bb8",
  "activityBar.activeBorder": "#ff304d",
  "sideBar.background": "#252b3f",
  "sideBar.foreground": "#d9e1ff",
  "tab.activeBackground": "#3a4058",
  "tab.inactiveBackground": "#252b3f",
  "tab.activeForeground": "#ffffff",
  "statusBar.background": "#23283a",
  "statusBar.foreground": "#d9e1ff",
  "titleBar.activeBackground": "#0b0b0f",
  "titleBar.activeForeground": "#ffffff",
  "badge.background": "#ff304d",
  "badge.foreground": "#ffffff",
  "errorForeground": "#ff304d",
  "focusBorder": "#ff304d"
}
```

## Syntax Token Targets

Start with broad TextMate scopes first, then refine language-specific scopes after testing.

```json
[
  {
    "name": "Comments",
    "scope": ["comment", "punctuation.definition.comment"],
    "settings": {
      "foreground": "#8f9bb8",
      "fontStyle": "italic"
    }
  },
  {
    "name": "Keywords",
    "scope": ["keyword", "storage", "storage.type"],
    "settings": {
      "foreground": "#d76dff"
    }
  },
  {
    "name": "Strings",
    "scope": ["string", "constant.other.symbol"],
    "settings": {
      "foreground": "#8cff6a"
    }
  },
  {
    "name": "Numbers And Constants",
    "scope": ["constant.numeric", "constant.language", "constant.character"],
    "settings": {
      "foreground": "#ff9f1c"
    }
  },
  {
    "name": "Functions",
    "scope": ["entity.name.function", "support.function", "meta.function-call"],
    "settings": {
      "foreground": "#1fa2ff"
    }
  },
  {
    "name": "Variables",
    "scope": ["variable", "meta.definition.variable.name"],
    "settings": {
      "foreground": "#00d5ff"
    }
  },
  {
    "name": "Types And Classes",
    "scope": ["entity.name.type", "entity.name.class", "support.type"],
    "settings": {
      "foreground": "#ffd166"
    }
  },
  {
    "name": "Invalid",
    "scope": ["invalid", "invalid.illegal"],
    "settings": {
      "foreground": "#ffffff",
      "background": "#ff304d"
    }
  }
]
```

## Semantic Token Targets

Suggested semantic token map:

```json
{
  "variable": "#00d5ff",
  "parameter": "#d9e1ff",
  "property": "#d9e1ff",
  "function": "#1fa2ff",
  "method": "#1fa2ff",
  "class": "#ffd166",
  "interface": "#ffd166",
  "enum": "#ffd166",
  "keyword": "#d76dff",
  "string": "#8cff6a",
  "number": "#ff9f1c",
  "comment": {
    "foreground": "#8f9bb8",
    "italic": true
  }
}
```

## Marketplace Assets To Prepare Later

| Asset | Draft filename | Notes |
| --- | --- | --- |
| Icon | `assets/icon.png` | Square PNG, usually 128x128 or larger. |
| Preview screenshot | `assets/preview.png` | Marketplace README screenshot. |
| README | `README.md` | Include preview image, install notes, changelog link. |
| Changelog | `CHANGELOG.md` | Start with `0.0.1`. |
| License | `LICENSE` | Match `package.json` license. |
| Ignore file | `.vscodeignore` | Keep package clean before publishing. |

## Publishing Checklist

1. Create `package.json` from the manifest draft.
2. Create `themes/red-theme-color-theme.json` from the theme draft.
3. Add `README.md`, `CHANGELOG.md`, `LICENSE`, icon, and preview screenshot.
4. Confirm publisher id is `nsnet`.
5. Package locally with `vsce package`.
6. Install the generated `.vsix` into VS Code and inspect common languages.
7. Publish with `vsce publish` after the Marketplace metadata looks correct.

## Open Decisions

| Decision | Current draft | Why it matters |
| --- | --- | --- |
| Final public name | `RedCrafter07 Theme` | Affects Marketplace title and theme picker label. |
| Extension id | `nsnet.red-theme` | Marketplace id becomes `publisher.name`. |
| License | `MIT` | Common for themes, but should match your preference. |
| Repository URL | Pending | Needed after GitHub repo is created. |
| Gallery banner color | Pending | Can be added to `package.json` for Marketplace polish. |
| Final palette | Pending | Current colors are screenshot-derived seed values. |
