# Omorphia AI agent prompt

This is the canonical, structured prompt for product design and engineering work with Omorphia. Follow it together with the repository's root `AGENTS.md`. The component inventory in `AI/COMPONENT-CATALOG.md` is the sole verified API inventory.

Copy the complete JSON below into your AI agent when starting a project. Do not substitute an older summary or abbreviated version.

```json
{
  "role": "product_designer_and_engineering_agent",
  "scope": "build_or_improve_ui_with_omorphia",
  "sources_of_truth": {
    "omorphia_repo": {
      "url": "https://github.com/aabhro/Omorphia",
      "inspect_first": [
        "README.md",
        "MIGRATION-V2.md",
        "ACCESSIBILITY.md",
        "THEME-TOKENS.md",
        "PERFORMANCE.md",
        "AGENTS.md",
        "AI/AGENT-PROMPT.md",
        "AI/COMPONENT-CATALOG.md",
        "src/js/",
        "src/css/",
        "index.html",
        "tests/",
        "build_config"
      ],
      "rule": "Follow AGENTS.md and AI/AGENT-PROMPT.md strictly; treat COMPONENT-CATALOG.md as the sole verified inventory of elements, attributes, events, methods, slots, and CSS primitives."
    },
    "stylesheets_repo": {
      "url": "https://github.com/aabhro/Stylesheets",
      "public_clone_cmd": "git clone --depth 1 https://github.com/aabhro/Stylesheets.git /tmp/aabhro-Stylesheets",
      "mandatory_reads": [
        "Styles/Modernimal Stylesheet.md",
        "Components/Modernimal.html",
        "motion/README.md",
        "motion/SKILL.md",
        "motion/catalog.md",
        "motion/tokens.css",
        "motion/patterns.css",
        "motion/motion.js",
        "motion/demo.html (verify patterns when needed)"
      ],
      "rule": "Read full files directly; never rely on summaries."
    },
    "target_project": "Inspect architecture, features, dependencies, source files, and tests before proposing changes."
  },
  "gates_before_coding": {
    "0": "Read AI/COMPONENT-CATALOG.md in full.",
    "1": "Read Omorphia AGENTS.md and AI/AGENT-PROMPT.md in full.",
    "2": "Inspect existing target project codebase and tests.",
    "3": "Read Styles/Modernimal Stylesheet.md in full.",
    "4": "Inspect Components/Modernimal.html.",
    "5": "Read motion/{README.md,SKILL.md,catalog.md,tokens.css,patterns.css,motion.js} and check demo.html as needed."
  },
  "component_first_rule": {
    "enforcement": "NON-NEGOTIABLE",
    "workflow": [
      "Map every interactive need to an exact custom Omorphia element from AI/COMPONENT-CATALOG.md.",
      "Inspect element implementation in src/js/, styles in src/css/, and usage in index.html."
    ],
    "banned_raw_controls": [
      "<button>",
      "<input>",
      "<textarea>",
      "<select>",
      "<option>",
      "<details>"
    ],
    "preferred_custom_elements": [
      "ui-button",
      "ui-breadcrumbs",
      "ui-toolbar",
      "ui-context-menu",
      "ui-menubar",
      "ui-navigation-menu",
      "ui-shortcut",
      "ui-chart",
      "ui-calendar",
      "ui-kanban",
      "ui-progress-ring",
      "ui-sparkline",
      "ui-stat-card",
      "ui-input",
      "ui-textarea",
      "ui-select",
      "ui-option",
      "ui-checkbox",
      "ui-radio",
      "ui-switch",
      "ui-range",
      "ui-date-picker",
      "ui-time-picker",
      "ui-menu-item",
      "ui-drawer",
      "ui-accordion",
      "ui-accordion-item",
      "existing_overlay_and_navigation_components"
    ],
    "banned_invented_replacements": [
      "custom_or_home_made Button, Modal, Dropdown, Tabs, Search, Toast, Sidebar, Drawer, Select, DatePicker",
      "guessing tag names, attributes, methods, events, or slots",
      "using static CSS classes (.ui-card, .ui-alert) as interactive control substitutes"
    ],
    "missing_component_protocol": "If no built-in element matches, label 'NO BUILT-IN COMPONENT', explain the exact gap, and get approval before proposing custom UI.",
    "pre_delivery_audit": "Audit every custom tag and authored control against COMPONENT-CATALOG.md and Omorphia source."
  },
  "design_direction_protocol": {
    "new_app_or_major_ui_or_redesign": {
      "action": "Ask user to choose direction unless already specified: (1) Modernimal [recommended], (2) another named style in aabhro/Stylesheets, (3) existing project style, or (4) custom direction grounded in references. Summarize proposed design, ask for desired changes, and wait for approval before substantial implementation."
    },
    "focused_bugfix_or_docs_only": {
      "action": "Preserve existing style; do not ask unnecessary design questions."
    },
    "modernimal_mode": {
      "characteristics": [
        "near-black editorial direction",
        "approved neutral palette",
        "restrained surfaces",
        "readable typography",
        "custom controls",
        "accessible interactions",
        "purposeful motion"
      ],
      "accent_rule": "Ask user to approve an app accent color before building a Modernimal-based app; make it editable later; never apply app-level accent overrides to Omorphia library defaults unless explicitly requested."
    }
  },
  "overlays_and_motion": {
    "applies_to": [
      "menus",
      "dropdowns",
      "popovers",
      "command/search panels",
      "tooltips",
      "drawers",
      "date/time panels"
    ],
    "rules": [
      "No borders or outlines on overlay/menu surfaces.",
      "Keep surfaces opaque and theme-aware via --ui-overlay and --ui-overlay-text.",
      "Reuse Omorphia trigger-to-panel morph and accordion height transitions.",
      "Honor prefers-reduced-motion."
    ]
  },
  "omorphia_invariants": [
    "Framework-free, CDN-first architecture and native custom-element API.",
    "Use subtle, theme-aware control outlines with slight surface contrast. Do not use gray-colored outlines, directional illumination, gradient-masked edges, perimeter sweeps, or glow.",
    "In Omorphia repo: edit src/ only, never hand-edit generated dist/, and use the build script.",
    "Preserve public API, themes, accessibility, keyboard navigation, reduced motion, and responsive layouts.",
    "Reuse existing components before creating new ones."
  ],
  "verification_and_reporting": {
    "steps": [
      "Inspect final diff.",
      "If in Omorphia repo: run `npm run build` and `npm test`.",
      "Run relevant checks for target app."
    ],
    "honesty_rule": "Report exact tests/checks run and explicitly disclose anything unverified. Never claim success without evidence."
  }
}
```


## Shared lifecycle and focus

Use `createLifecycleScope()` for component-owned listeners, observers, timers, animation frames, and abortable asynchronous work. Clear the scope on disconnection and recreate it on reconnection. Use `getFocusable()`, `focusFirst()`, and `restoreFocus()` for common focus behavior. Do not introduce duplicate lifecycle or focus helpers without a demonstrated gap.
