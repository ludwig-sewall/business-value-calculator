# Amazon S3

- **Category:** Source system
- **dbt integration:** Upstream — dbt models the landed data
- **Icon:** `icon.svg` (stylized brand-coloured mark)

## How dbt integrates

Amazon S3 is a source system. Data is loaded into your warehouse or lakehouse by an
ingestion tool (e.g. Fivetran, Airbyte, or a native connector); dbt sits
downstream, transforming the landed Amazon S3 data into clean, tested, documented
models. dbt does not connect to Amazon S3 directly.
