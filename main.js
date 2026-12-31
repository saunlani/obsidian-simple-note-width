const { Plugin, MarkdownView } = require("obsidian");

module.exports = class SimpleNoteWidth extends Plugin {
  async onload() {
    this.settings = {
      width: 85,
      ...(await this.loadData())
    };

    this.status = this.addStatusBarItem();
    this.status.addClass("snw-status");
    this.label = this.status.createEl("span");

    this.slider = this.status.createEl("input", {
      attr: {
        type: "range",
        min: "30",
        max: "100",
        step: "1",
        "aria-label": "Note width"
      }
    });

    this.registerDomEvent(this.slider, "input", () => {
      this.settings.width = Number(this.slider.value);
      this.applyWidths();
    });

    this.registerDomEvent(this.slider, "change", () => {
      void this.saveData(this.settings);
    });

    for (const event of [
      "active-leaf-change",
      "layout-change",
      "file-open"
    ]) {
      this.registerEvent(
        this.app.workspace.on(event, () => this.applyWidths())
      );
    }

    this.registerEvent(
      this.app.metadataCache.on("changed", () => this.applyWidths())
    );

    this.app.workspace.onLayoutReady(() => this.applyWidths());
  }

  getOverride(view) {
    const raw = view?.file
      ? this.app.metadataCache.getFileCache(view.file)
          ?.frontmatter?.["editor-width"]
      : undefined;

    if (raw == null || raw === "") return null;

    const value = Number(raw);

    return Number.isFinite(value)
      ? Math.min(100, Math.max(30, value))
      : null;
  }

  getWidth(view) {
    return this.getOverride(view) ?? this.settings.width;
  }

  applyWidths() {
    this.app.workspace.iterateAllLeaves(leaf => {
      const view = leaf.view;
      if (!(view instanceof MarkdownView)) return;

      view.containerEl.classList.add("snw-enabled");
      view.containerEl.style.setProperty(
        "--snw-width",
        `${this.getWidth(view)}%`
      );
    });

    const active = this.app.workspace
      .getActiveViewOfType(MarkdownView);

    const width = this.getWidth(active);
    const locked = this.getOverride(active) !== null;

    this.slider.value = String(width);
    this.slider.disabled = locked;
    this.label.textContent =
      `Width: ${width}%${locked ? " (YAML)" : ""}`;
  }

  onunload() {
    this.app.workspace.iterateAllLeaves(leaf => {
      const el = leaf.view.containerEl;
      el.classList.remove("snw-enabled");
      el.style.removeProperty("--snw-width");
    });

    this.status?.remove();
  }
};
