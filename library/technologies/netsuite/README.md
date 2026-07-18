# NetSuite

- **Category:** Source system
- **dbt integration:** Upstream — dbt models the landed data
- **Icon:** `icon.svg` (stylized brand-coloured mark)

## How dbt integrates

NetSuite is a source system. Data is loaded into your warehouse or lakehouse by an
ingestion tool (e.g. Fivetran, Airbyte, or a native connector); dbt sits
downstream, transforming the landed NetSuite data into clean, tested, documented
models. dbt does not connect to NetSuite directly.
