# Azure Event Hubs

- **Category:** Ingestion (streaming)
- **dbt integration:** Upstream — dbt models the landed data
- **Icon:** shared — uses the [Microsoft Azure](../azure/) icon (`azure/icon.svg`)

## How dbt integrates

Azure Event Hubs ingests streaming data into ADLS or Fabric. dbt transforms the landed data downstream via dbt-fabric.
