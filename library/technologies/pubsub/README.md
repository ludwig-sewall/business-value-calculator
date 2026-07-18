# Google Pub/Sub

- **Category:** Ingestion (streaming)
- **dbt integration:** Upstream — dbt models the landed data
- **Icon:** `icon.svg` (official icon-only logo)

## How dbt integrates

Google Pub/Sub delivers event streams into BigQuery, commonly via Dataflow. dbt models the landed data downstream with the dbt-bigquery adapter.
