# Simple Note Width

A lightweight, dependency-free plugin for controlling
note width in Obsidian.

## Features

- Adjustable width from 30% to 100%.
- Persistent global width setting.
- Individual note width through YAML properties.
- Supports Source Mode, Live Preview and Reading View.
- No external dependencies or network requests.

## Usage

Adjust the width using the status bar slider.

For individual notes, add the following property:

```yaml
---
editor-width: 100
---
```

Notes without this property use the global setting.

Enable **Readable line length** in Obsidian's editor
settings and disable other note-width plugins to
avoid conflicting CSS rules.

## Manual installation

Download `main.js`, `manifest.json` and `styles.css`
from the latest GitHub release.

Place them in:

`.obsidian/plugins/simple-note-width/`

Reload Obsidian and enable Simple Note Width.

## Development

The plugin uses vanilla JavaScript and CSS.
No build step or npm dependencies are required.

## Privacy

The plugin does not collect data, perform network
requests or transmit note contents.

## License

MIT — Shaun Ittner
