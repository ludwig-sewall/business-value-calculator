# Fivetran

- **Category:** Ingestion (ELT)
- **dbt integration:** Upstream — dbt models the landed data
- **Icon:** `icon.svg` (official icon-only logo)

## How dbt integrates

Fivetran is an EL tool that lands raw source data in your warehouse; dbt is the transformation layer downstream. Fivetran can trigger dbt platform jobs after a sync completes and ships dbt packages for many of its connectors, so dbt models, tests, and documents exactly what Fivetran loads.
