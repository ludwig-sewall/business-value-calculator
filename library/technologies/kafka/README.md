# Apache Kafka

- **Category:** Ingestion (streaming)
- **dbt integration:** Upstream — dbt models the landed data
- **Icon:** `icon.svg` (official icon-only logo)

## How dbt integrates

Apache Kafka streams events into your warehouse or lakehouse, typically through Kafka Connect or a managed sink. dbt sits downstream, transforming the landed event data into clean, tested, documented tables — it does not consume Kafka topics directly.
