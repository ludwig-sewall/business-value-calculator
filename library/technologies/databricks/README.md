# Databricks

- **Category:** Data platform
- **dbt integration:** Adapter — dbt runs in-platform
- **Icon:** `icon.png` (official icon-only logo)

## How dbt integrates

dbt runs on Databricks through the `dbt-databricks` adapter, executing models against SQL warehouses or all-purpose clusters. It supports Unity Catalog for governance, Delta Lake materializations, and Photon. Models, tests, and snapshots compile to Databricks SQL and execute in the lakehouse.
