# Apache Airflow

- **Category:** Orchestration
- **dbt integration:** Orchestrator — runs dbt
- **Icon:** `icon.svg` (official icon-only logo)

## How dbt integrates

Airflow orchestrates dbt runs, commonly via the dbt platform API or the open-source Cosmos integration, which renders each dbt model as an Airflow task. dbt owns the transformation logic; Airflow schedules and sequences it alongside other pipeline steps.
