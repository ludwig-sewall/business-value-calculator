# SQL Server

- **Category:** Source system
- **dbt integration:** Upstream — dbt models the landed data
- **Icon:** `icon.svg` (stylized brand-coloured mark)

## How dbt integrates

SQL Server is a source system. Data is loaded into your warehouse or lakehouse by an
ingestion tool (e.g. Fivetran, Airbyte, or a native connector); dbt sits
downstream, transforming the landed SQL Server data into clean, tested, documented
models. dbt does not connect to SQL Server directly.
