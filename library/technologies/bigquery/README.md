# BigQuery

- **Category:** Data platform
- **dbt integration:** Adapter — dbt runs in-platform
- **Icon:** `icon.svg` (official icon-only logo)

## How dbt integrates

The `dbt-bigquery` adapter builds dbt models directly in BigQuery, with support for partitioning, clustering, and incremental strategies. It authenticates via service account or OAuth, and runs every transformation as in-warehouse SQL.
