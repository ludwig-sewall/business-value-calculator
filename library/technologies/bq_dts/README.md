# BigQuery Data Transfer

- **Category:** Ingestion (warehouse-native)
- **dbt integration:** Upstream — dbt models the landed data
- **Icon:** shared — uses the [BigQuery](../bigquery/) icon (`bigquery/icon.svg`)

## How dbt integrates

BigQuery Data Transfer Service loads data from SaaS apps and storage into BigQuery on a schedule. dbt transforms the landed data downstream via dbt-bigquery.
