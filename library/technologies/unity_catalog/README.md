# Unity Catalog

- **Category:** Governance
- **dbt integration:** dbt builds into governed schemas
- **Icon:** shared — uses the [Databricks](../databricks/) icon (`databricks/icon.png`)

## How dbt integrates

Unity Catalog governs data and access in Databricks. dbt builds models into Unity Catalog-governed schemas via dbt-databricks, respecting its permissions, lineage, and catalog structure.
