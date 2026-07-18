# Snowflake

- **Category:** Data platform
- **dbt integration:** Adapter — dbt runs in-platform
- **Icon:** `icon.png` (official icon-only logo)

## How dbt integrates

dbt connects to Snowflake through the native `dbt-snowflake` adapter. Models, tests, snapshots, and seeds compile to SQL and run directly in your Snowflake account — dbt never moves the data, it orchestrates the transformations in-warehouse. The dbt platform supports Snowflake OAuth, key-pair auth, and Private Link for secure connectivity.
