# Amazon Redshift

- **Category:** Data platform
- **dbt integration:** Adapter — dbt runs in-platform
- **Icon:** `icon.png` (official icon-only logo)

## How dbt integrates

dbt builds models in Amazon Redshift via the `dbt-redshift` adapter, supporting sort/dist keys, late-binding views, and incremental models. It connects with standard Redshift credentials or IAM.
