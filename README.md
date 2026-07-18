# Sales automation beast — business value calculator

A self-contained, offline business-value calculator that builds an executive business
case for standardising on the dbt platform. It turns a handful of inputs about a data
organisation — team sizes, how time is spent today, current tooling and spend — into a
McKinsey-style report and slide deck, with every figure traceable back to its assumptions.

The whole tool is a single client-side HTML page. There is no backend, no build step, and
no data leaves the browser.

## What it does

A guided six-step model:

1. **Baseline** — population and how each team spends its time today.
2. **Recovered time** — engineering time returned to delivery, by activity and team.
3. **Productivity** — how recovered time, new builders, and per-hour gains multiply into
   effective data-delivery output.
4. **Savings** — platform consolidation and smarter compute.
5. **Business impact** — revenue uplift and wider impact from trusted, timely data.
6. **Summary** — the executive report.

Outputs:

- **Executive report** — hero total, a value-pool breakdown that sums to the total impact,
  headline KPIs, before/after charts, and an appendix with the governing equations in proper
  mathematical notation.
- **Slide deck** — export to PowerPoint (`.pptx`).
- **Workbook** — export the inputs and calculations to Excel (`.xlsx`).
- **Print / PDF** — the full report as an A4-landscape PDF.

## Running it

Open `index.html` in any modern browser — that's it. Everything (the model, the
industry use-case library, the styling) is bundled or loaded from a CDN.

If it is hosted on GitHub Pages, the live link will appear here:

> **Live:** _add the Pages URL once enabled_

## Project layout

```
index.html                       the calculator (open this)
value-calculator.config.js       all editable data: industries, baselines, tooling, defaults
library/use_cases/database.js    industry use-case library
library/technologies/            platform / tool icons
app/templates/static/            brand assets
```

## Editing the model

Almost everything is data-driven from `value-calculator.config.js` — industries, baseline
scenarios, regulatory regimes, tooling, defaults, and the tunable assumptions behind the
calculations. Adjust those values and refresh; no rebuild required.

## Notes

- The tool ships pre-filled with an illustrative scenario. Replace the inputs with an
  organisation's own figures before using any estimate for planning.
- The estimates are assumption-based value build-ups, intended to frame a conversation —
  not audited financials.
