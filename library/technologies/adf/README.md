# Azure Data Factory

- **Category:** Ingestion (ELT)
- **dbt integration:** Upstream — dbt models the landed data
- **Icon:** shared — uses the [Microsoft Azure](../azure/) icon (`azure/icon.svg`)

## How dbt integrates

Azure Data Factory orchestrates data movement into Azure storage and warehouses. dbt transforms the landed data downstream, and ADF pipelines can trigger dbt platform jobs via the API.
