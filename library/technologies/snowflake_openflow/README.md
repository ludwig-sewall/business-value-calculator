# Snowflake Openflow

- **Category:** Ingestion (warehouse-native)
- **dbt integration:** Upstream — dbt models the landed data
- **Icon:** shared — uses the [Snowflake](../snowflake/) icon (`snowflake/icon.png`)

## How dbt integrates

Snowflake Openflow (built on Apache NiFi) ingests data into Snowflake. dbt then transforms those landed tables in-warehouse with the dbt-snowflake adapter.
