# Technology library

One folder per technology that can appear in the architecture slide. Each folder contains a `README.md`
(what it is + how dbt integrates) and, for each distinct brand, one **icon-only** `icon.svg`/`icon.png`.

Each brand icon is stored **once**. Platform-native services (e.g. Databricks SQL, Snowflake Tasks,
Fabric Pipelines, dbt platform Jobs, Azure ML) reuse their parent brand icon and don't duplicate the file —
their manifest `icon` points at the parent and `shared_icon` is `true`.

A few brands use a lettermark as their official logo (Hex, Mode, Monte Carlo); that lettermark is their icon.

`manifest.json` indexes every entry; keys match the `<option value>` ids in the architecture slide.

## Index

### Cloud platform

- [Microsoft Azure](azure/) — Hosts Azure-native data services

### Consumption (AI · ML)

- [Azure ML](azure_ml/) — Downstream — consumes dbt models ↳ shared icon
- [Databricks AI](databricks_ai/) — Downstream — consumes dbt models ↳ shared icon
- [Amazon SageMaker](sagemaker/) — Downstream — consumes dbt models
- [Snowflake Cortex](snowflake_cortex/) — Downstream — consumes dbt models ↳ shared icon
- [Vertex AI](vertex_ai/) — Downstream — consumes dbt models

### Consumption (BI)

- [Databricks AI/BI](databricks_aibi/) — Downstream — consumes dbt models ↳ shared icon
- [Looker](looker/) — Downstream — consumes dbt models
- [Mode](mode/) — Downstream — consumes dbt models
- [Power BI](power_bi/) — Downstream — consumes dbt models
- [Sigma](sigma/) — Downstream — consumes dbt models
- [Streamlit in Snowflake](snowflake_streamlit/) — Downstream — consumes dbt models
- [Tableau](tableau/) — Downstream — consumes dbt models

### Consumption (ad hoc)

- [Databricks SQL](databricks_sql/) — Downstream — consumes dbt models ↳ shared icon
- [Hex](hex/) — Downstream — consumes dbt models
- [Snowflake Worksheets](snowflake_worksheets/) — Downstream — consumes dbt models ↳ shared icon

### Consumption (ad hoc) · core

- [dbt](dbt/) — Native dbt

### Data platform

- [BigQuery](bigquery/) — Adapter — dbt runs in-platform
- [Databricks](databricks/) — Adapter — dbt runs in-platform
- [Microsoft Fabric](fabric/) — Adapter — dbt runs in-platform
- [Amazon Redshift](redshift/) — Adapter — dbt runs in-platform
- [Snowflake](snowflake/) — Adapter — dbt runs in-platform

### Discoverability

- [Alation](alation/) — Ingests dbt metadata & lineage
- [Atlan](atlan/) — Ingests dbt metadata & lineage
- [DataHub](datahub/) — Ingests dbt metadata & lineage

### Discoverability / governance

- [Microsoft Purview](purview/) — Ingests dbt metadata & lineage

### Discoverability · core

- [dbt Catalog](dbt_catalog/) — Native dbt ↳ shared icon

### Governance

- [Collibra](collibra/) — Ingests dbt metadata & lineage
- [Unity Catalog](unity_catalog/) — dbt builds into governed schemas ↳ shared icon

### Infrastructure as code

- [AWS CloudFormation](cloudformation/) — Provisions infra dbt runs on
- [Pulumi](pulumi/) — Provisions infra dbt runs on
- [Terraform](terraform/) — Provisions infra dbt runs on

### Ingestion (ELT)

- [Azure Data Factory](adf/) — Upstream — dbt models the landed data ↳ shared icon
- [Airbyte](airbyte/) — Upstream — dbt models the landed data
- [Fivetran](fivetran/) — Upstream — dbt models the landed data
- [Stitch](stitch/) — Upstream — dbt models the landed data

### Ingestion (streaming)

- [Azure Event Hubs](event_hubs/) — Upstream — dbt models the landed data ↳ shared icon
- [Apache Kafka](kafka/) — Upstream — dbt models the landed data
- [Amazon Kinesis](kinesis/) — Upstream — dbt models the landed data
- [Google Pub/Sub](pubsub/) — Upstream — dbt models the landed data

### Ingestion (warehouse-native)

- [BigQuery Data Transfer](bq_dts/) — Upstream — dbt models the landed data ↳ shared icon
- [Databricks LakeFlow Connect](databricks_lakeflow/) — Upstream — dbt models the landed data ↳ shared icon
- [Fabric Data Factory](fabric_df/) — Upstream — dbt models the landed data ↳ shared icon
- [Fabric Real-Time Intelligence](fabric_realtime/) — Upstream — dbt models the landed data ↳ shared icon
- [Snowflake Openflow](snowflake_openflow/) — Upstream — dbt models the landed data ↳ shared icon

### Observability

- [Elementary](elementary/) — dbt-native observability
- [Monte Carlo](monte_carlo/) — Consumes dbt run results & metadata
- [Soda](soda/) — Consumes dbt tests & runs

### Orchestration

- [Apache Airflow](airflow/) — Orchestrator — runs dbt
- [BigQuery Scheduled Queries](bigquery_scheduled/) — Orchestrator ↳ shared icon
- [Dagster](dagster/) — Orchestrator — runs dbt
- [Databricks Workflows](databricks_workflows/) — Orchestrator — runs dbt ↳ shared icon
- [Fabric Pipelines](fabric_pipelines/) — Orchestrator — runs dbt ↳ shared icon
- [AWS Glue Workflows](glue_workflows/) — Orchestrator — runs dbt
- [Prefect](prefect/) — Orchestrator — runs dbt
- [Snowflake Tasks](snowflake_tasks/) — Orchestrator — runs dbt ↳ shared icon

### Orchestration · core

- [dbt platform Jobs](dbt_jobs/) — Native dbt ↳ shared icon

### Reverse ETL

- [Census](census/) — Downstream — activates dbt models
- [Hightouch](hightouch/) — Downstream — activates dbt models
- [Polytomic](polytomic/) — Downstream — activates dbt models

### Version control

- [Azure Repos](azure_repos/) — Version control for the dbt project ↳ shared icon
- [Bitbucket](bitbucket/) — Version control for the dbt project
- [GitHub](github/) — Version control for the dbt project
- [GitLab](gitlab/) — Version control for the dbt project

