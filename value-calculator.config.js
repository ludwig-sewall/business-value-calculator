/* =============================================================================
   dbt value calculator — CONTENT CONFIG
   Edit this file to change copy, categories, colours, benchmarks and the
   "how dbt helps" feature lists. The calculator reads everything below.
   (When packaged for offline use, this file is inlined into the standalone HTML.)
   ============================================================================= */
var VC_CONFIG = {

  // ---- step titles + intro text (the h1 + lede on each screen) --------------
  steps: {
    setup:        { title: 'Build the business case',
                    lede: 'Build a business case for dbt Platform by quantifying Data Team capacity, Platform efficiency, and Business impact from the current team, stack, and adoption plan.' },
    timewaste:    { title: 'Data Team',
                    lede: 'Estimate time recovered for Transformation Builders and the Wider Data Team, then show how reclaimed capacity and new builders increase delivery output.' },
    productivity: { title: 'Productivity',
                    lede: 'Estimate how dbt improves the output, quality, collaboration, and freshness of the data assets your organisation depends on.' },
    platform:     { title: 'Platform',
                    lede: 'Estimate platform-team time recovered plus direct cash removed by moving onto the managed platform: compute, infrastructure, licenses, and support contracts.' },
    impact:       { title: 'Business',
                    lede: 'Estimate time back for business users, improvements in data quality and collaboration, and the strategic value of the business working from trusted data.' }
  },

  // ---- short labels shown in the top nav / stepper --------------------------
  navLabels: { setup: 'Baseline', timewaste: 'Data Team', productivity: 'Data Team', platform: 'Platform', impact: 'Business', summary: 'Summary' },

  // ---- section headings on the Time-waste step ------------------------------
  headings: {
    dataTransformation: 'Data transformation — where engineering time goes',
    dataUsage:          'Data consumption — dbt-addressable friction for analysts & business users',
    platformMaint:      'Transformation infrastructure — platform-team effort',
    newhire:            ''
  },

  // ---- tooltip copy for section headings -----------------------------------
  sectionHelp: {
    clientIndustry: 'Industry tailors the language, the regulations we flag, and the use cases we surface at the end.',
    dataPopulation: 'Estimate total employees, Data Consumers, current Builders, and how many Data Consumers you expect to onboard as new Builders.',
    costRevenue: 'Fully-loaded cost is the currency amount we put on every hour saved and every extra hire — total annual cost to employ someone (~1.5× base salary once you add employer fees, office, equipment, tooling). Total company revenue is the base for the downstream revenue-uplift estimate.',
    dataPlatform: 'Why: it tailors the comparison (native tooling) and the infrastructure you retire. It is recorded on the report; it does not change the maths.',
    engineeringTime: 'Start from the whole engineering team, then carve out the share that actually touches data transformations. That slice becomes the pool everything below is measured against.',
    dataTransformation: 'Each activity is a share of transformation time (they add to 100%); "Other work" is the share of all engineering time that never touches transformations. For each waste activity, set how much of that time the platform recovers — the tick marks where we typically land.',
    dataUsage: 'Data-consumer friction is reported separately from the Time waste Sankey, so the Sankey stays focused on transformation work dbt can influence.',
    platformMaint: 'Platform-team infrastructure effort is tracked on the Platform tab, separate from Data Team capacity.',
    newhire: '',
    reallocatedCapacity: 'Recovered engineering time is not just a cost saving — it is capacity redeployed. List the internal initiatives and projects that will absorb it. These appear on the executive summary value chain.',
    setupAvoided: 'The one-time stand-up of self-hosted infra, CI, and access control you skip entirely on the managed platform.',
    consumerTime: 'The data consumption time analysts & business users get back. Value = freed hours × loaded cost, reported separately.',
    revenueUplift: 'Given faster data updates, fewer incidents, and the use cases in scope, estimate the annual revenue uplift.',
    dqIncidents: 'The reduction in data-quality incidents these consumers stop chasing. Context for the time saved above.',
    strategicOutcomes: 'Use cases where better data assets can affect revenue, risk, or operational decisions.',
    customStrategic: 'Customer-specific use cases enabled by faster, trusted data.',
    strategicImpact: 'Your single estimate of the total annual value across the outcomes you ticked — one number, not a sum of cases.',
    complianceExposure: 'The full annual downside good governance helps you avoid. Toggle the regimes that apply, add your own, and set the exposure. Reported separately, never added to the savings.'
  },

  // ---- headline metric labels above each flow ------------------------------
  flowMetrics: {
    dataTransformation: {
      productiveToday:      { label: 'Building transformations today', sub: 'Data Builder time / yr' },
      productiveWithDbt:    { label: 'Productive with dbt', sub: 'Reallocated transformation waste' },
      engineeringTimeFreed: { label: 'Engineering time freed / yr', sub: 'Reinvested into productive work' }
    },
    productivity: {
      engineeringCapacity: { label: 'Reclaimed engineering capacity', sub: 'Productive build time / yr' },
      onboardedAnalysts:  { label: 'Additional onboarded users', subSuffix: 'new builders' },
      effectiveOutput:    { label: 'Effective output', sub: '× today’s data-builder output' }
    },
    dataUsage: {
      dataTimeFreed:  { label: 'Unproductive data-work time recovered / yr', sub: 'Back to higher-value work' },
      valueTimeBack:  { label: 'Value of time back', sub: 'Reported separately' },
      dataTimeWonBack:{ label: 'Of baseline data friction recovered', subSuffix: 'h unproductive data work today' }
    },
    platformMaint: {
      maintenanceFreed: { label: 'Transformation infrastructure time recovered / yr', sub: 'Won back with dbt Platform' },
      freedEffortValue: { label: 'Value of freed effort', sub: 'At the loaded hourly rate' },
      stillMaintained:  { label: 'Still owned by the team', sub: 'Kept in-house' }
    },
    hardSavings: {
      computeSaved:    { label: 'Compute saved / yr', sub: 'Efficiency on your spend' },
      licensesRetired: { label: 'Software contracts', subSuffix: 'contracts' },
      supportContracts:{ label: 'Support contracts', subSuffix: 'contracts' },
      totalHardSavings:{ label: 'Total hard savings / yr', sub: 'Direct cash removed' }
    }
  },

  // how much of their year each group spends working with data (typical %, for the benchmark badge)
  dataTimeTypical: { endUsers: 20, analysts: 60 },

  // Broad starting assumptions by industry. These seed estimates when the industry changes;
  // users should still adjust them for the specific account.
  assumptionProfiles: {
    balanced: {
      recover: { hunting: 46, localEnv: 34, debugging: 54, docs: 42, deployment: 52 },
      usageRec: { finding: 56, reconciling: 48, excel: 44, quality: 52, requests: 40 },
      maintRec: { integrations: 66, support: 52 },
      dqReduction: 38, leadTimeReductionPct: 58, currentPipelineCadenceHours: 24, targetPipelineCadenceHours: 6
    },
    regulated: {
      recover: { hunting: 52, localEnv: 32, debugging: 60, docs: 50, deployment: 44 },
      usageRec: { finding: 62, reconciling: 58, excel: 36, quality: 60, requests: 34 },
      maintRec: { integrations: 60, support: 62 },
      dqReduction: 44, leadTimeReductionPct: 65, currentPipelineCadenceHours: 24, targetPipelineCadenceHours: 4
    },
    highVolume: {
      recover: { hunting: 44, localEnv: 34, debugging: 54, docs: 38, deployment: 58 },
      usageRec: { finding: 54, reconciling: 50, excel: 58, quality: 56, requests: 44 },
      maintRec: { integrations: 70, support: 54 },
      dqReduction: 40, leadTimeReductionPct: 66, currentPipelineCadenceHours: 24, targetPipelineCadenceHours: 4
    },
    industrial: {
      recover: { hunting: 40, localEnv: 30, debugging: 50, docs: 42, deployment: 50 },
      usageRec: { finding: 50, reconciling: 48, excel: 42, quality: 50, requests: 38 },
      maintRec: { integrations: 64, support: 50 },
      dqReduction: 34, leadTimeReductionPct: 50, currentPipelineCadenceHours: 24, targetPipelineCadenceHours: 8
    },
    publicSector: {
      recover: { hunting: 48, localEnv: 28, debugging: 50, docs: 54, deployment: 38 },
      usageRec: { finding: 58, reconciling: 52, excel: 36, quality: 48, requests: 32 },
      maintRec: { integrations: 56, support: 48 },
      dqReduction: 32, leadTimeReductionPct: 42, currentPipelineCadenceHours: 48, targetPipelineCadenceHours: 12
    }
  },
  industryProfileMap: {
    banking: 'regulated', insurance: 'regulated', asset_wealth_management: 'regulated',
    healthcare: 'regulated', life_sciences_pharma: 'regulated', gaming_gambling: 'regulated',
    retail_ecommerce: 'highVolume', media: 'highVolume', telecommunications: 'highVolume',
    technology_saas: 'highVolume', travel_hospitality: 'highVolume',
    manufacturing: 'industrial', automotive: 'industrial', energy_utilities: 'industrial',
    transportation_logistics: 'industrial', construction_engineering: 'industrial', agriculture: 'industrial',
    public_sector: 'publicSector', education: 'publicSector', nonprofit: 'publicSector'
  },

  // ---- Data-consumption categories (reported separately from the Time waste Sankey) -----
  // how analysts & business users spend their data time; pct = default share, rec = default % dbt frees
  usageCats: [
    { key: 'workarounds', label: 'Low-Value Data Work', color: '#2b6fff', pct: 100, rec: 50, bench: [40, 70],
      desc: 'Time spent finding, checking, and reconciling data instead of using it for decisions, analysis, or higher-value work.',
      why: 'dbt Catalog, column-level lineage, auto-generated docs, owners, and freshness make trusted data discoverable without manual digging or asking around.' }
  ],

  // ---- engineering activities (Time-waste transformation-builder flow) -------
  // key, label, colour, description; bench = [low, high, isProductive]; recoverBase = typical % dbt wins back; waste = counts as recoverable transformation waste
  activities: [
    { key: 'other', label: 'Other work', color: '#64748b', bench: [30, 50, false],
      desc: 'Everything with nothing to do with data transformations: meetings, other systems, support, admin. Not recoverable here — it just sets how much of the week is actually transformation work.' },
    { key: 'hunting', label: 'Low-Value Data Products', color: '#d97757', bench: [8, 15, false], recoverBase: 46,
      desc: "Building advanced spreadsheets, notebooks, over-complex BI logic, or duplicate datasets instead of reusing existing trusted models." },
    { key: 'localEnv', label: 'Development Overhead', color: '#2b6fff', bench: [5, 12, false], recoverBase: 34, waste: true,
      desc: 'Keeping the development environment usable instead of writing code. Examples: spinning up VMs, installing custom libraries, syncing data, fixing dependencies, configuring environments, and authenticating to systems.' },
    { key: 'debugging', label: 'Incident Management', color: '#a371f7', bench: [8, 15, false], recoverBase: 54, waste: true,
      desc: 'Understanding what broke, debugging production behavior, and recovering from incidents. Examples: rolling back to stable versions, rerunning jobs, analyzing production logs, tracing bad data, and validating fixes.' },
    { key: 'deployment', label: 'Release Process', color: '#e3a008', bench: [8, 15, false], recoverBase: 58, waste: true,
      desc: 'Waiting for changes to reach production. Examples: waiting for CI/CD builds to finish, maintaining deploy scripts, code reviews, impact analysis, deployment approvals, and scheduled release windows.' },
    { key: 'docs', label: 'Data Discovery', color: '#14b8a6', bench: [5, 12, false], recoverBase: 42, waste: true,
      desc: 'Finding trusted data assets, owners, definitions, lineage, and the right reusable model before building or changing a data product. Examples: asking colleagues how to find data, searching for data assets, checking ownership, and validating lineage.' },
    { key: 'integrations', label: 'Managing Data Infrastructure', color: '#f0883e', bench: [6, 14, false], recoverBase: 70,
      desc: 'Building and maintaining the transformation infrastructure: APIs, webhooks, credentials, notifications, orchestration glue, environments, and handoffs around transformation jobs.' },
    { key: 'support', label: 'Data Platform Support', color: '#9aa0ff', bench: [8, 18, false], recoverBase: 55, waste: true,
      desc: 'Running and supporting the data platform: triage and enablement (failed runs, freshness issues, permissions, user-reported incidents, helping the team self-serve) plus the infrastructure upkeep around it — APIs, credentials, orchestration glue, and environments.' },
    { key: 'productive', label: 'Building Data Transformations', color: '#3fb950', bench: [40, 55, true],
      desc: 'The valuable part: actually writing the transformation logic you set out to implement.' },
    { key: 'analyst', label: 'Additional onboarded users', color: '#22d3ee',
      desc: 'Data Consumers you enable to build data products themselves on dbt — adding productive capacity beyond the core engineering team.' }
  ],

  // ---- maintenance categories (Time-waste "Maintenance" flow) --------------
  // pct = default share of the team's time; rec = default % dbt frees
  maintCats: [
    { key: 'integrations', label: 'Platform Maintenance and Enablement', color: '#f0883e', pct: 25, rec: 75, bench: [15, 30],
      desc: 'Creating and maintaining APIs, webhooks, credentials, notifications, orchestration glue, and handoffs around transformation jobs.',
      why: 'dbt Platform ships managed APIs, webhooks, scheduler integrations, notifications, and partner integrations so less custom glue is needed.' },
    { key: 'support', label: 'Maintenance & support', color: '#9aa0ff', pct: 25, rec: 55, bench: [8, 20],
      desc: 'Triage for failed transformation runs, freshness issues, broken downstream dashboards, permissions failures, and user-reported data incidents.',
      why: 'Run visibility, tests, contracts, source freshness, alerts, and lineage shorten triage and reduce repeat incidents.' }
  ],

  // ---- adjacent tooling dbt consolidates (Hard-savings "retire" picker) -----
  retireCatalog: [
    { key: 'orchestration', label: 'Orchestration & scheduling', icon: 'airflow/icon.svg', cost: 40000, why: 'dbt platform runs and schedules jobs with state-aware orchestration and higher-frequency scheduling — no standalone orchestrator to license or operate.' },
    { key: 'catalog', label: 'Data catalog', icon: 'atlan/icon.png', cost: 60000, why: 'dbt auto-generates docs, descriptions, and column-level lineage, so the catalog comes for free with your models.' },
    { key: 'governance', label: 'Governance & lineage', icon: 'collibra/icon.png', cost: 80000, why: 'dbt Mesh, data contracts, and end-to-end lineage give governed, discoverable data without a separate governance suite.' },
    { key: 'observability', label: 'Observability', icon: 'monte_carlo/icon.png', cost: 90000, why: 'dbt tests, contracts, and source freshness provide built-in pipeline observability and alerting.' },
    { key: 'dataquality', label: 'Data-quality testing', icon: 'elementary/icon.svg', cost: 40000, why: 'dbt tests and data contracts catch issues in-pipeline, replacing a bolt-on data-quality tool.' },
    { key: 'semantic', label: 'Semantic layer / metrics', icon: 'looker/icon.svg', cost: 70000, why: 'the dbt Semantic Layer defines metrics once and serves them consistently everywhere, reducing metric-tool sprawl.' }
  ],

  // ---- "How dbt helps / supports this" feature lists ------------------------
  // keyed by activity/driver; each item = [name, description, docs URL]
  features: {
    dbtEff: [
      ['dbt Wizard', 'Agent harness that understands your dbt project, drafts changes, and keeps context across the DAG.', 'https://docs.getdbt.com/docs/cloud/use-dbt-copilot'],
      ['Fusion Engine', 'Instant impact analysis and author-time feedback before code reaches CI.', 'https://docs.getdbt.com/docs/fusion/about-fusion'],
      ['Better Dev Ex', 'A development UI centered around dbt work: models, lineage, tests, docs, and deploy flow in one place.', 'https://docs.getdbt.com/docs/cloud/about-develop-dbt']
    ],
    onboard: [
      ['dbt Learn', 'Professional trainers and ready-made courses, no internal training to build.', 'https://learn.getdbt.com/'],
      ['In-product docs & lineage', 'New hires explore the project safely.', 'https://docs.getdbt.com/docs/build/documentation'],
      ['Standard project layout', 'One consistent structure across every team.', 'https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview']
    ],
    dqReduction: [
      ['Tests and contracts', 'Catch unexpected values, missing keys, and broken assumptions before they reach users.', 'https://docs.getdbt.com/docs/build/data-tests'],
      ['Column-level lineage', 'Trace root cause and downstream impact quickly when a quality issue appears.', 'https://docs.getdbt.com/docs/collaborate/column-level-lineage'],
      ['Managed CI and deployment', 'Validate changes before merge and release them through a standard workflow.', 'https://docs.getdbt.com/docs/deploy/ci-jobs']
    ],
    maintlabor: [
      ['Fully managed platform', 'No scheduler, infra, or patching to run.', 'https://docs.getdbt.com/docs/cloud/about-cloud/dbt-cloud-features'],
      ['Native integrations & APIs', 'No custom connectors to build and maintain.', 'https://docs.getdbt.com/docs/dbt-cloud-apis/overview'],
      ['Automatic upgrades', 'Security and version patching handled for you.', 'https://docs.getdbt.com/docs/dbt-versions/cloud-release-tracks']
    ],
    integrations: [
      ['Admin API and webhooks', 'Automate job triggers, metadata sync, and downstream notifications without bespoke glue around every workflow.', 'https://docs.getdbt.com/docs/dbt-cloud-apis/overview'],
      ['Native scheduler integrations', 'Connect dbt jobs into the surrounding stack while keeping transformation logic and job state in dbt.', 'https://docs.getdbt.com/docs/deploy/deploy-jobs'],
      ['Partner ecosystem', 'Common observability, catalog, BI, orchestration, and warehouse integrations reduce custom integration ownership.', 'https://www.getdbt.com/ecosystem']
    ],
    support: [
      ['Run visibility and alerts', 'Failed jobs, freshness issues, and operational context are visible in one managed place.', 'https://docs.getdbt.com/docs/deploy/job-notifications'],
      ['Tests and contracts', 'Catch recurring data issues earlier and reduce repeated incident triage.', 'https://docs.getdbt.com/docs/build/data-tests'],
      ['dbt Support', 'Managed-platform support reduces the burden on internal transformation owners.', 'https://www.getdbt.com/support']
    ],
    finding: [
      ['dbt Catalog', 'Search governed models, metadata, owners, and freshness in one place.', 'https://docs.getdbt.com/docs/collaborate/explore-projects'],
      ['Auto-generated docs', 'Model and column documentation is generated from the dbt project instead of being maintained separately.', 'https://docs.getdbt.com/docs/build/documentation'],
      ['Column-level lineage', 'Understand where a field comes from and where it flows before using it in analysis.', 'https://docs.getdbt.com/docs/collaborate/column-level-lineage']
    ],
    reconciling: [
      ['Semantic Layer', 'Define governed metrics once so reports share the same business logic.', 'https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl'],
      ['Tests and contracts', 'Codify assumptions that otherwise get debated manually across reports.', 'https://docs.getdbt.com/docs/build/data-tests'],
      ['Lineage and exposures', 'Connect metrics, models, and downstream assets so disagreements are easier to trace.', 'https://docs.getdbt.com/docs/build/exposures']
    ],
    excel: [
      ['Governed dbt models', 'Reusable transformation logic replaces manual spreadsheet joins and local extracts.', 'https://docs.getdbt.com/docs/build/sql-models'],
      ['Semantic Layer', 'Reusable metrics reduce spreadsheet-only calculations and duplicated logic.', 'https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl'],
      ['dbt Mesh', 'Published data products let teams reuse trusted assets instead of rebuilding their own copies.', 'https://docs.getdbt.com/best-practices/how-we-mesh/mesh-1-intro']
    ],
    quality: [
      ['Source freshness', 'Surface stale upstream data before it becomes a dashboard investigation.', 'https://docs.getdbt.com/docs/deploy/source-freshness'],
      ['Tests and contracts', 'Catch nulls, uniqueness failures, and contract breaks in the pipeline.', 'https://docs.getdbt.com/docs/build/data-tests'],
      ['Run visibility and lineage', 'Find when a bad number appeared and which downstream assets are affected.', 'https://docs.getdbt.com/docs/deploy/run-visibility']
    ],
    requests: [
      ['Docs and ownership', 'Consumers can answer basic definition and ownership questions without opening a ticket.', 'https://docs.getdbt.com/docs/build/documentation'],
      ['Semantic Layer', 'Common metric definitions reduce clarification cycles and rework.', 'https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl'],
      ['Mesh and governed contribution', 'Domain teams can contribute trusted data products through dbt patterns instead of serial request queues.', 'https://docs.getdbt.com/best-practices/how-we-mesh/mesh-1-intro']
    ],
    workarounds: [
      ['dbt Catalog', 'Search governed models, metadata, owners, and freshness in one place.', 'https://docs.getdbt.com/docs/collaborate/explore-projects'],
      ['Column-level lineage', 'Trace where a number comes from before trusting it in analysis.', 'https://docs.getdbt.com/docs/collaborate/column-level-lineage'],
      ['Auto-generated docs', 'Model and column documentation generated from the project, always up to date.', 'https://docs.getdbt.com/docs/build/documentation']
    ],
    compute: [
      ['State-aware orchestration', 'Rebuild only the models a change touches, and defer unchanged models in CI.', 'https://docs.getdbt.com/reference/node-selection/syntax'],
      ['Incremental models', 'Process only new or changed rows each run instead of full reloads.', 'https://docs.getdbt.com/docs/build/incremental-models'],
      ['Non-performant model detection', 'Surface slow, expensive models fast and set timeouts to stop runaways.', 'https://docs.getdbt.com/docs/deploy/run-visibility'],
      ['Observability', 'Model timing and cost metadata to right-size materializations.', 'https://docs.getdbt.com/docs/deploy/run-visibility']
    ],
    shadow: [
      ['Semantic layer', 'One governed metric definition, so everyone has the same numbers.', 'https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl'],
      ['Governed data products', 'A trusted source of truth instead of spreadsheets and one-off queries.', 'https://docs.getdbt.com/best-practices/how-we-mesh/mesh-1-intro'],
      ['dbt Mesh & catalog', 'Discoverable, reusable, trusted assets.', 'https://docs.getdbt.com/docs/collaborate/explore-projects']
    ],
    hunting: [
      ['Governed data products', 'Trusted, reusable models replace duplicate datasets, shadow SQL, and local data marts.', 'https://docs.getdbt.com/best-practices/how-we-mesh/mesh-1-intro'],
      ['Semantic Layer', 'Define metrics once so people stop rebuilding numbers in spreadsheets and notebooks.', 'https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl'],
      ['dbt Mesh & catalog', 'Discover and reuse trusted assets instead of rebuilding your own copies.', 'https://docs.getdbt.com/docs/collaborate/explore-projects'],
      ['Tests & contracts', 'Validated, trusted data products remove the need for shadow workarounds.', 'https://docs.getdbt.com/docs/build/data-tests']
    ],
    localEnv: [
      ['Managed dev environments', 'No local VMs, containers, or dependency setup — start building immediately.', 'https://docs.getdbt.com/docs/cloud/about-develop-dbt'],
      ['dbt Studio & Cloud CLI', 'A ready-to-go workspace against fresh data, no spin-up.', 'https://docs.getdbt.com/docs/cloud/cloud-cli-installation'],
      ['Defer to production', 'Develop against prod data without rebuilding everything locally.', 'https://docs.getdbt.com/reference/node-selection/defer']
    ],
    debugging: [
      ['Built-in tests & contracts', 'Catch breakages and bad data before they ship.', 'https://docs.getdbt.com/docs/build/data-tests'],
      ['Fusion + LSP', 'Author-time error detection instead of failed production runs.', 'https://docs.getdbt.com/docs/fusion/about-fusion'],
      ['Column-level lineage', 'See downstream impact of a change before you make it.', 'https://docs.getdbt.com/docs/collaborate/column-level-lineage'],
      ['Rerun from failure & lineage', 'Localise and recover fast when something does break.', 'https://docs.getdbt.com/docs/deploy/retry-jobs']
    ],
    docs: [
      ['Tests & contracts', 'Codify data-quality checks and enforce schemas in a line of YAML.', 'https://docs.getdbt.com/docs/build/data-tests'],
      ['dbt Copilot', 'Drafts documentation, tests, and contracts for you.', 'https://docs.getdbt.com/docs/cloud/use-dbt-copilot'],
      ['Docs, ownership & lineage from code', 'Documentation, owners, and lineage stay in sync with the models automatically.', 'https://docs.getdbt.com/docs/build/documentation']
    ],
    widerDiscovery: [
      ['Governed reusable models', 'Published data products give analysts and builders trusted starting points instead of one-off tables and scheduled SQL.', 'https://docs.getdbt.com/docs/build/sql-models'],
      ['dbt Mesh', 'Domain-owned data products make reuse and contribution explicit across teams.', 'https://docs.getdbt.com/best-practices/how-we-mesh/mesh-1-intro'],
      ['Catalog, docs & lineage', 'People can find owners, definitions, freshness, and dependencies without building shadow copies.', 'https://docs.getdbt.com/docs/collaborate/explore-projects'],
      ['Enablement patterns', 'Standard project structure, review workflows, and contribution paths help more people build inside the governed platform.', 'https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview']
    ],
    deployment: [
      ['State-aware runs & defer', 'Rebuild only changed models in CI, so checks finish fast.', 'https://docs.getdbt.com/reference/node-selection/defer'],
      ['Managed CI & scheduler', 'No pipeline glue to build or wait on.', 'https://docs.getdbt.com/docs/deploy/ci-jobs'],
      ['Rerun from failure', 'Resume from the failed node instead of the whole run.', 'https://docs.getdbt.com/docs/deploy/retry-jobs']
    ],
    enable: [
      ['dbt Support & Professional Services', 'Expert help and enablement, so your own team is not the only line of support.', 'https://www.getdbt.com/support'],
      ['SSO & SCIM provisioning', 'Automated sign-on and user lifecycle instead of manual account and permission management.', 'https://docs.getdbt.com/docs/cloud/manage-access/about-user-access'],
      ['dbt Learn', 'Ready-made courses and certifications, so you do not build and run training from scratch.', 'https://learn.getdbt.com/'],
      ['In-product docs & lineage', 'Self-service answers cut the enablement and support burden on your team.', 'https://docs.getdbt.com/docs/build/documentation']
    ]
  }
};

/* ---- data tables (industries, baselines, regs, revenue streams, tooling, defaults, tunables) ---- */
VC_CONFIG.industries = {"agriculture":{"label":"Agriculture & agribusiness","blurb":"Data spans farm-management platforms, equipment and IoT telemetry, weather feeds, and commodity systems across fields, fleets, and trading desks. Errors show up as crop loss, recalls, and hedging losses, seasonal, perishable, and unforgiving.","cases":[{"uc":"Margin & cost-to-grow","risk":"margin erosion, unprofitable acres"},{"uc":"Hedging & position tracking","risk":"hedging losses, unhedged exposure"},{"uc":"Grower settlements","risk":"overpayment, disputes, clawbacks"},{"uc":"Commodity P&L","risk":"misstated earnings, restatements"},{"uc":"Working capital & inputs","risk":"cash crunch, missed planting funding"},{"uc":"Yield analytics by field","risk":"wrong planting and input bets, lost season"}]},"asset_wealth_management":{"label":"Asset & wealth management","blurb":"Data spans custodians, OMS/PMS platforms, CRM, and market-data feeds under constant regulatory scrutiny. Errors show up as misstated performance, fines, and overbilling, visible to clients and regulators alike.","cases":[{"uc":"Client 360 & household","risk":"fragmented advice, missed needs"},{"uc":"Suitability & profiling","risk":"unsuitable advice, complaints, fines"},{"uc":"Advisor productivity","risk":"misjudged coverage, lost clients"},{"uc":"Goal & financial planning","risk":"wrong projections, eroded trust"},{"uc":"Next-best-action","risk":"missed retention, churn"},{"uc":"Fee & billing accuracy","risk":"overbilling, refunds, disputes"}]},"automotive":{"label":"Automotive","blurb":"Data spans connected-vehicle telemetry, plant and MES systems, dealer networks, and a deep supply chain. Errors show up physically, recalls, warranty cost, and line stoppages, and propagate fast across tiers.","cases":[{"uc":"Fault & DTC monitoring","risk":"missed faults, warranty cost"},{"uc":"Predictive maintenance","risk":"unplanned failures, safety risk"},{"uc":"OTA update tracking","risk":"bricked features, support load"},{"uc":"Driving behavior & usage","risk":"mispriced services, wrong UX"},{"uc":"Battery & powertrain health","risk":"range complaints, recalls"},{"uc":"Customer & owner 360","risk":"wrong incentives, lost loyalty"}]},"banking":{"label":"Banking","blurb":"Specific, heavily regulated, adversarial data. A wrong number is a fine, a fraud loss, or a mispriced risk, not a cosmetic error.","cases":[{"uc":"Relationship profitability","risk":"misallocated coverage, wrong pricing"},{"uc":"Exposure aggregation","risk":"breached limits, understated concentration"},{"uc":"KYC & onboarding analytics","risk":"onboarding delays, compliance gaps"},{"uc":"Covenant monitoring","risk":"missed breach, avoidable credit loss"},{"uc":"Cash & liquidity for clients","risk":"wrong advice, lost mandates"},{"uc":"Financial close & ledger reporting","risk":"restatement, audit findings"}]},"construction_engineering":{"label":"Construction & engineering","blurb":"Project-based work spans ERP, project-controls, scheduling, and field/IoT systems across sites and joint ventures. Bad data shows up as cost overruns, slipped schedules, and disputed billings.","cases":[{"uc":"Equipment & fleet utilization","risk":"idle assets, rental waste"},{"uc":"Rental vs own decisions","risk":"over-renting, sunk capital"},{"uc":"Preventive maintenance","risk":"breakdowns, project delays"},{"uc":"Asset location & dispatch","risk":"lost equipment, double-booking"},{"uc":"Fuel & telematics","risk":"fuel waste, theft losses"},{"uc":"Field productivity","risk":"unnoticed productivity loss"}]},"consumer_packaged_goods":{"label":"Consumer packaged goods","blurb":"Data spans ERP, syndicated and POS feeds (e.g. Nielsen, IRI), retailer portals, and trade systems. Errors show up as out-of-stocks, margin leakage, and wasted promotion across thousands of SKUs and stores.","cases":[{"uc":"Media attribution","risk":"wasted media spend"},{"uc":"Marketing mix modeling","risk":"misallocated budget"},{"uc":"Brand health","risk":"blind brand decline"},{"uc":"Campaign performance","risk":"poor campaigns, low ROI"},{"uc":"Audience & segmentation","risk":"mistargeted spend"},{"uc":"Demand forecasting","risk":"stockouts or excess inventory"}]},"education":{"label":"Education","blurb":"Data spans SIS, LMS, ERP and finance, financial-aid, and research systems across the institution. Errors show up as dropouts, funding loss, and audit findings.","cases":[{"uc":"Graduation & attainment","risk":"accreditation risk"},{"uc":"Course success rates","risk":"hidden gaps, poor programs"},{"uc":"Equity gaps","risk":"unaddressed inequities"},{"uc":"Program performance","risk":"misallocated investment"},{"uc":"Learning outcomes","risk":"weak accreditation evidence"},{"uc":"Enrollment funnel","risk":"lost yield, missed targets"}]},"energy_utilities":{"label":"Energy & utilities","blurb":"Real-time grid telemetry, high-volume meter data, and heavy regulation. Errors show up as outages, billing disputes, trading losses, and regulatory findings.","cases":[{"uc":"Asset health & maintenance","risk":"failures, outages"},{"uc":"Predictive maintenance","risk":"unplanned downtime"},{"uc":"Work order & dispatch","risk":"poor service, cost"},{"uc":"Vegetation & risk management","risk":"wildfire and outage risk"},{"uc":"Capital project analytics","risk":"budget overruns"},{"uc":"Grid reliability & outages","risk":"prolonged outages, penalties"}]},"gaming_gambling":{"label":"Gaming & gambling","blurb":"High-volume player, wagering, and platform data flows through tightly regulated systems in real time. Errors show up as fines, fraud losses, and player harm.","cases":[{"uc":"AML & transaction monitoring","risk":"AML fines, laundering exposure"},{"uc":"Fraud & bonus abuse","risk":"fraud losses, drained promo budgets"},{"uc":"Payment chargebacks","risk":"chargeback losses, processor penalties"},{"uc":"Game integrity & cheating","risk":"rigged outcomes, reputation damage"},{"uc":"KYC & identity","risk":"onboarding fraud, regulatory breach"},{"uc":"Player 360 & LTV","risk":"wrong offers, wasted promo spend"}]},"healthcare":{"label":"Healthcare (payers & providers)","blurb":"High-stakes, regulated data fragmented across EHRs, labs, and claims. Errors mean patient harm, denied revenue, or compliance failure, under HIPAA scrutiny throughout.","cases":[{"uc":"Patient 360","risk":"wrong clinical decisions, patient harm"},{"uc":"Clinical quality measures","risk":"failed measures, missed care"},{"uc":"Capacity & throughput","risk":"bottlenecks, delays"},{"uc":"Readmission risk","risk":"avoidable readmissions, penalties"},{"uc":"Deterioration / sepsis signals","risk":"missed deterioration"},{"uc":"Claims adjudication analytics","risk":"mispayments, disputes"}]},"insurance":{"label":"Insurance","blurb":"Profit lives in pricing risk correctly and paying claims accurately. Data is fragmented across underwriting, claims, and third parties, and a quality error shows up as leakage, mispricing, or a failed filing.","cases":[{"uc":"Claims triage & severity","risk":"leakage, poor customer experience"},{"uc":"Claims fraud (SIU)","risk":"fraudulent payouts, or false referrals"},{"uc":"Cycle-time & ops analytics","risk":"slow settlement, higher cost"},{"uc":"Subrogation & recovery","risk":"lost recoveries"},{"uc":"Reserving adequacy (case)","risk":"reserve surprises, restatement"},{"uc":"Agent & broker performance","risk":"wrong incentives, lost producers"}]},"life_sciences_pharma":{"label":"Life sciences & pharma","blurb":"Regulated data spans clinical, manufacturing (GxP), safety, and commercial systems under strict audit and traceability rules. Errors show up as regulatory findings, recalls, and missed safety signals.","cases":[{"uc":"Commercial & field analytics","risk":"misallocated field force"},{"uc":"HCP targeting & segmentation","risk":"wrong targets, wasted reach"},{"uc":"Sales force effectiveness","risk":"reps measured on bad data"},{"uc":"Market access & payer","risk":"lost access, blocked scripts"},{"uc":"Promotional compliance","risk":"Sunshine Act fines, scrutiny"},{"uc":"Pharmacovigilance & safety signals","risk":"missed safety signals, penalties"}]},"manufacturing":{"label":"Manufacturing","blurb":"Data spans ERP, MES, IoT telemetry, and logistics across plants and legacy systems. Errors show up as downtime, scrap, and missed deliveries, physical, costly, immediate.","cases":[{"uc":"Product costing","risk":"mispriced products"},{"uc":"Margin & profitability","risk":"wrong product mix"},{"uc":"Sales & demand forecast","risk":"planning errors"},{"uc":"Financial close","risk":"restatement"},{"uc":"Pricing analytics","risk":"margin leakage"},{"uc":"Predictive maintenance","risk":"unplanned downtime"}]},"media":{"label":"Media","blurb":"Two revenue engines, advertising and subscriptions, both run on fragmented audience and measurement data. Errors show up as makegoods, churn, wrong content bets, and royalty disputes.","cases":[{"uc":"Yield & inventory optimization","risk":"lost revenue, underselling"},{"uc":"Audience measurement","risk":"overstated reach, makegoods"},{"uc":"Campaign delivery & pacing","risk":"under-delivery, refunds"},{"uc":"Attribution & outcomes","risk":"lost renewals, wrong pricing"},{"uc":"Sales & pipeline analytics","risk":"missed targets, bad commitments"},{"uc":"Content performance","risk":"greenlight the wrong content"}]},"nonprofit":{"label":"Nonprofit & NGO","blurb":"Data spans CRM and donor platforms, fund-accounting systems, grants, and program tracking across missions and funders. Errors show up as lapsed donors, disallowed costs, and lost grants.","cases":[{"uc":"Compliance & regulatory reporting","risk":"penalties, lost grants"},{"uc":"Form 990 & statutory filings","risk":"IRS scrutiny, status risk"},{"uc":"Grant compliance reporting","risk":"failed renewals, repayment demands"},{"uc":"Audit readiness","risk":"audit findings, qualified opinions"},{"uc":"Restricted-use attestation","risk":"disallowed costs, clawbacks"},{"uc":"Budget & spend tracking","risk":"overruns, donor scrutiny"}]},"professional_services":{"label":"Professional services","blurb":"Data spans PSA, ERP, HR, and CRM systems, with people and projects as the core assets. Errors show up as bench cost, write-offs, and slow cash.","cases":[{"uc":"Pipeline & forecast","risk":"missed targets, idle teams"},{"uc":"Win/loss analysis","risk":"repeated losses, bad focus"},{"uc":"Client 360 & expansion","risk":"missed expansion, churn"},{"uc":"Proposal & pricing","risk":"underpriced wins, thin margin"},{"uc":"Demand-to-staffing","risk":"scramble staffing or bench"},{"uc":"Project profitability","risk":"underpriced work, write-offs"}]},"public_sector":{"label":"Public sector","blurb":"Siloed legacy systems, accountability for outcomes and spend, and intense scrutiny. Errors mean wrongful denials, improper payments, or audit findings.","cases":[{"uc":"Eligibility determination analytics","risk":"wrongful denials or approvals"},{"uc":"Improper payment detection","risk":"improper payments, audit findings"},{"uc":"Caseload & enrollment","risk":"mis-resourcing"},{"uc":"Benefit utilization","risk":"unmet need or waste"},{"uc":"Outcomes & recidivism","risk":"ineffective programs"},{"uc":"Citizen 360 / service","risk":"poor service, duplication"}]},"real_estate":{"label":"Real estate","blurb":"Data spans property-management, lease, ERP, and IoT building systems across diverse properties and funds. Errors show up as revenue leakage, vacancy, and bad debt.","cases":[{"uc":"Delinquency & collections","risk":"bad debt, cash gaps"},{"uc":"Underwriting & deals","risk":"bad acquisitions, overpayment"},{"uc":"Debt & covenants","risk":"covenant breach, default risk"},{"uc":"Cash flow & DSCR","risk":"missed risk, funding gaps"},{"uc":"Risk & exposure","risk":"concentrated losses"},{"uc":"Fund & LP reporting","risk":"investor disputes, restatement"}]},"retail_ecommerce":{"label":"Retail & e-commerce","blurb":"High-volume, seasonal data stitched from POS, e-commerce, supply chain, and ad platforms. Decisions touch revenue directly, what to stock, what to show, what to charge.","cases":[{"uc":"Conversion funnel","risk":"misread funnel, lost sales"},{"uc":"Product recommendations","risk":"poor discovery, lower AOV"},{"uc":"Cart & checkout analytics","risk":"lost revenue"},{"uc":"Onsite search & merchandising","risk":"poor findability"},{"uc":"Experimentation (A/B)","risk":"wrong product calls"},{"uc":"Campaign attribution","risk":"misdirected budget"}]},"technology_saas":{"label":"Technology & SaaS","blurb":"Data-native companies running a tight loop between product telemetry, revenue, and go-to-market. The data team often owns the board metrics, so quietly disagreeing numbers erode trust fast.","cases":[{"uc":"Account health scoring","risk":"surprise churn, wasted CS effort"},{"uc":"Churn prediction","risk":"lost ARR"},{"uc":"Expansion & upsell signals","risk":"missed upsell"},{"uc":"Onboarding & adoption","risk":"slow time-to-value"},{"uc":"Support analytics","risk":"unaddressed pain, churn"},{"uc":"Financial close & reporting","risk":"restatement"}]},"telecommunications":{"label":"Telecommunications","blurb":"Massive network telemetry, complex rating and billing, saturated and churn-prone customer bases. Errors show up as outages, revenue leakage, and lost subscribers.","cases":[{"uc":"Revenue assurance","risk":"revenue leakage"},{"uc":"Rating & charging analytics","risk":"over/under-billing, disputes"},{"uc":"Fraud management","risk":"fraud losses"},{"uc":"Collections & bad debt","risk":"write-offs"},{"uc":"Dispute & adjustment analytics","risk":"churn, leakage"},{"uc":"Churn prediction","risk":"lost subscribers"}]},"transportation_logistics":{"label":"Transportation & logistics","blurb":"High-volume telematics, TMS/WMS, and network data flow across carriers, warehouses, and customers. Errors show up as wasted miles, missed SLAs, and revenue leakage.","cases":[{"uc":"On-time / OTIF delivery","risk":"penalties, lost shippers"},{"uc":"Shipment visibility & ETAs","risk":"service complaints, churn"},{"uc":"Exception & claims management","risk":"unresolved claims, disputes"},{"uc":"Customer SLA scorecards","risk":"broken contracts, lost accounts"},{"uc":"Service & contact center","risk":"slow resolution, eroded trust"},{"uc":"Freight cost & billing reconciliation","risk":"revenue leakage, disputes"}]},"travel_hospitality":{"label":"Travel & hospitality","blurb":"Data spans PMS/CRS/GDS, loyalty, and channel systems across properties, fleets, and brands. Errors show up as lost RevPAR, empty seats and rooms, and misstated revenue.","cases":[{"uc":"Booking & cancellation funnel","risk":"leaked bookings, lost revenue"},{"uc":"Channel attribution","risk":"wasted marketing spend"},{"uc":"Channel mix & cost","risk":"overpaying OTA commissions"},{"uc":"Rate parity monitoring","risk":"contract breaches, rate erosion"},{"uc":"Cancellation & no-show","risk":"unrecovered inventory, lost revenue"},{"uc":"Ancillary & revenue accounting","risk":"misstated revenue, audit risk"}]}};
VC_CONFIG.baselines = {
  'dbt-core': { label: 'Self-hosted dbt Core', desc: 'Open-source dbt you run yourself, on your own scheduler, infra, and CI glue.',
    bias: 'low', incOff: ['incremental'], diff: {
      fasterDev: 'Fusion engine and LSP surface errors as you type.',
      debug: 'dbt Copilot and inline compilation catch issues before a run.',
      impact: 'Column-level lineage in the IDE for confident changes.',
      ciWait: 'Rerun from the point of failure, defer unchanged models in CI, and cut deploy wait times.',
      onboard: 'Managed dev environments, so no local setup drift for new hires.' } },
  'legacy-etl': { label: 'Legacy ETL', desc: 'Proprietary GUI ETL with per-seat and per-connector licensing.',
    bias: 'high', incOff: [], diff: {
      fasterDev: 'SQL-based development instead of a proprietary drag-and-drop GUI.',
      debug: 'Git workflow, code review, and CI on every change.',
      impact: 'Lineage and documentation generated automatically.',
      ciWait: 'Git-based CI and fast redeploys instead of slow GUI promotion.',
      onboard: 'A standard layout ramps new hires far faster.' } },
  'native': { label: 'Native tooling (notebooks, stored procs, scheduled SQL)', desc: 'Warehouse notebooks, stored procedures, and scheduled SQL, with little version control, testing, or lineage.',
    bias: 'high', incOff: [], diff: {
      fasterDev: 'Modular, reusable, version-controlled models instead of notebooks, stored procs, or scheduled SQL.',
      debug: 'Built-in tests and contracts instead of opaque, hope-it-works runs.',
      impact: 'Column-level lineage across the whole DAG, not one warehouse silo.',
      ciWait: 'Automated CI and rerun-from-failure instead of manual re-runs.',
      onboard: 'One consistent workflow and generated docs ramp new hires fast.' } }
};
VC_CONFIG.regs = {
  banking: ['BCBS 239', 'DORA', 'GDPR'], asset_wealth_management: ['MiFID II', 'DORA', 'GDPR'],
  insurance: ['Solvency II', 'DORA', 'GDPR'], gaming_gambling: ['AML / KYC', 'GDPR'],
  healthcare: ['HIPAA', 'GDPR'], life_sciences_pharma: ['GxP', 'FDA 21 CFR Part 11', 'GDPR'],
  telecommunications: ['GDPR', 'DORA'], energy_utilities: ['NERC CIP', 'GDPR'],
  public_sector: ['GDPR', 'FISMA'], nonprofit: ['IRS Form 990', 'GDPR'],
  retail_ecommerce: ['PCI DSS', 'GDPR'], technology_saas: ['SOC 2', 'GDPR'],
  manufacturing: ['SOX', 'GDPR'], automotive: ['UNECE WP.29', 'GDPR'],
  consumer_packaged_goods: ['SOX', 'GDPR'], education: ['FERPA', 'GDPR'],
  media: ['GDPR'], professional_services: ['SOX', 'GDPR'], real_estate: ['SOX', 'GDPR'],
  transportation_logistics: ['GDPR'], travel_hospitality: ['PCI DSS', 'GDPR'],
  construction_engineering: ['GDPR'], agriculture: ['GDPR']
};
VC_CONFIG.revenueStreams = {
  banking: [['Net interest income', 40], ['Fees & commissions', 30], ['Trading & markets', 20], ['Wealth & advisory', 10]],
  insurance: [['Underwriting premium', 45], ['Investment income', 30], ['Fees & services', 15], ['Reinsurance recoveries', 10]],
  asset_wealth_management: [['Management fees', 50], ['Performance fees', 25], ['Advisory & planning', 15], ['Net interest & other', 10]],
  retail_ecommerce: [['Online sales', 40], ['In-store sales', 35], ['Marketplace & 3P', 15], ['Loyalty & services', 10]],
  technology_saas: [['New ARR', 35], ['Expansion ARR', 30], ['Renewals', 25], ['Services', 10]],
  telecommunications: [['Subscriptions & ARPU', 50], ['Usage & roaming', 15], ['Equipment sales', 20], ['B2B & wholesale', 15]],
  manufacturing: [['Product sales', 55], ['Aftermarket & service', 25], ['Spare parts', 12], ['Licensing', 8]],
  healthcare: [['Patient services', 45], ['Payer reimbursement', 30], ['Outpatient & procedures', 15], ['Ancillary services', 10]],
  energy_utilities: [['Regulated tariffs', 45], ['Wholesale & trading', 25], ['Connections & services', 15], ['Renewables & new', 15]],
  public_sector: [['Program funding', 40], ['Grants', 25], ['Fees & charges', 20], ['Recoveries', 15]],
  construction_engineering: [['Project revenue', 55], ['Change orders', 20], ['Equipment & rental', 15], ['Services', 10]],
  transportation_logistics: [['Freight & shipping', 50], ['Contract logistics', 25], ['Value-added services', 15], ['Surcharges', 10]],
  travel_hospitality: [['Room & ticket revenue', 45], ['Ancillary & upsell', 25], ['Loyalty & partnerships', 15], ['F&B & other', 15]],
  life_sciences_pharma: [['Product sales', 55], ['New launches', 20], ['Licensing & royalties', 15], ['Services', 10]],
  automotive: [['Vehicle sales', 50], ['Aftermarket & parts', 20], ['Financing', 15], ['Connected services', 15]],
  consumer_packaged_goods: [['Retail channel sales', 45], ['E-commerce', 20], ['Foodservice', 15], ['New products', 20]],
  media: [['Advertising', 45], ['Subscriptions', 35], ['Licensing & syndication', 12], ['Events & other', 8]],
  professional_services: [['Billable services', 55], ['Managed services', 20], ['Advisory', 15], ['Licensing & IP', 10]],
  real_estate: [['Rental income', 50], ['Asset sales & gains', 20], ['Fees & services', 15], ['Financing', 15]],
  education: [['Tuition & fees', 50], ['Grants & research', 25], ['Auxiliary services', 15], ['Gifts & endowment', 10]],
  agriculture: [['Crop & commodity sales', 50], ['Trading margins', 20], ['Inputs & services', 15], ['Financing & hedging', 15]],
  gaming_gambling: [['Gaming revenue (GGR)', 55], ['Online & mobile', 25], ['Non-gaming (F&B, hotel)', 12], ['Sponsorship', 8]],
  nonprofit: [['Donations & giving', 45], ['Grants', 30], ['Program fees', 15], ['Investment income', 10]]
};
VC_CONFIG.genericStreams = [['New customer acquisition', 30], ['Retention & renewals', 30], ['Expansion & upsell', 20], ['Pricing & margin', 20]];
VC_CONFIG.baselineTools = {
  'dbt-core': [
    ['dbt infrastructure (CI pipelines, job clusters, K8s pods)', 120000, 'The managed platform runs CI, scheduling, and job orchestration — no clusters or pods to operate.'],
    ['Docker / container licenses', 25000, 'Managed dev and run environments replace self-hosted containers.'],
    ['Image repository (Artifactory, ECR)', 20000, 'No custom images to build, store, or scan.'],
    ['Self-managed orchestration upkeep', 40000, 'State-aware orchestration and the managed scheduler replace hand-rolled orchestration.']
  ],
  'legacy-etl': [
    ['Legacy ETL contract (per-seat / per-connector)', 150000, 'SQL-based dbt transformations replace per-seat, per-connector GUI ETL licensing.'],
    ['ETL server / runtime infrastructure', 40000, 'No ETL runtime to license, host, or operate.'],
    ['Docker / container licenses', 15000, 'Managed environments replace self-hosted containers.']
  ],
  'native': [
    ['Data-platform job clusters for transforms', 100000, 'State-aware, incremental runs cut dedicated transform clusters.'],
    ['Standalone orchestration / scheduler', 40000, 'The managed scheduler replaces a separate orchestrator.'],
    ['Notebook / cluster compute for pipelines', 30000, 'Modular, version-controlled models replace notebook and cluster pipelines.']
  ]
};
VC_CONFIG.industryFactor = { banking: 1.15, insurance: 1.15, asset_wealth_management: 1.15, healthcare: 1.2, life_sciences_pharma: 1.2,
  public_sector: 1.1, energy_utilities: 1.1, telecommunications: 1.05, automotive: 1.05, manufacturing: 1.05, gaming_gambling: 1.1, transportation_logistics: 1.05 };
VC_CONFIG.platforms = [
  ['Snowflake', 'snowflake/icon.png'], ['Databricks', 'databricks/icon.png'], ['BigQuery', 'bigquery/icon.svg'],
  ['Amazon Redshift', 'redshift/icon.png'], ['Microsoft Fabric', 'fabric/icon.png'], ['Azure Synapse', 'azure/icon.svg'], ['Other', '']
];
VC_CONFIG.funnel = [
  ['devs', 'People building transformations', '#ff694a', 'Build the data transformations'],
  ['platformTeam', 'Platform Team', '#14b8a6', 'Run transformation infrastructure, integrations, environments, and support'],
  ['analysts', 'Data Consumers', '#2b6fff', 'Regularly consume or work with data assets'],
  ['endUsers', 'Data Consumers', '#2b6fff', 'Consume dashboards and data products'],
  ['allEmployees', 'All employees', '#5b6577', 'Everyone the data ultimately serves']
];
VC_CONFIG.popTypical = { endUsers: 0.70, analysts: 0.05, devs: 0.01, platformTeam: 0.005 };
VC_CONFIG.groupColors = { other: '#64748b', waste: '#ff694a', productive: '#3fb950' };
VC_CONFIG.hsPalette = ['#2dd4bf', '#d97757', '#e3a008', '#2b6fff', '#a371f7', '#ef476f', '#14b8a6', '#f0883e', '#9aa0ff'];
VC_CONFIG.defaults = {
  // illustrative example scenario (dbt Core on Databricks, banking)
  step: 0, baseline: 'dbt-core', industry: 'banking', client: 'Example Financial Group', dataPlatform: 'Databricks', legacyTool: 'Informatica', dbtSetup: 'partial',
  recover: { hunting: 52, localEnv: 32, debugging: 56, docs: 50, deployment: 44, integrations: 60, support: 62 },
  recInc: { hunting: true, localEnv: true, debugging: true, docs: true, deployment: true, integrations: true, support: true },
  costPerEmployee: 150000,
  poolMode: 'team', devs: 80, pctTimeTransform: 60, prsPerMonth: 120, repositories: 10, hoursPerPR: 6,
  dataProducts: 250, newHires: 20, analysts: 400, endUsers: 2000, platformTeam: 10, allEmployees: 14000, businessSalary: 90000, dqReduction: 40,
  dbtLicensesInitial: 80, dbtLicenseYears: 3,
  endUserTimePct: 2, endUserRevenueUplift: 0.2, buFrictionPct: 8,
  // Business impact: total annual revenue uplift from better data products, and dbt's share of it.
  dataProductUplift: 21000000, dbtRevenueShare: 30,
  buDataPct: 25, analystDataPct: 25, consumerUnproductivePct: 8, widerWorkaroundPct: 15,
  usageCats: { workarounds: { pct: 100, rec: 50 } },
  timeAlloc: { other: 40, hunting: 0, localEnv: 8, debugging: 17, docs: 7, deployment: 8, integrations: 7, support: 7, productive: 46 },
  allocLock: {}, allocNames: {}, allocNotes: {}, allocFlags: {}, importBannerDismissed: false,
  enablePct: 0, enableRecover: 0, enableInc: false,
  lvl: { dbtEff: 'medium', debug: 'medium', ciWait: 'medium', mesh: 'medium', shadow: 'medium',
         onboard: 'medium', endUserHours: 'medium', compute: 'medium', fte: 'medium', ticketRed: 'medium' },
  inc: { dbtEff: true, debug: true, ciWait: true, mesh: true, shadow: true,
         onboard: true, endUserHours: true, maintlabor: true, compute: true, setup: true },
  addProducers: 40, analystDevPct: 40, onboardMonthsCalendar: 6, onboardMonthsActive: 2,
  uc: {},
  override: {},
  maintLaborMode: 'fte', ticketsPerYear: 600, hoursPerTicket: 3, maintFteTotal: 10, maintEngPct: 12.5,
  maintCats: VC_CONFIG.maintCats.reduce((o, c) => (o[c.key] = { pct: c.pct, rec: c.rec }, o), {}),
  setupCostAvoided: 200000,
  warehouseSpend: 2500000,
  toolsBaseline: 'dbt-core',
  tools: [
    { name: 'dbt infrastructure (CI pipelines, job clusters, K8s pods)', cost: 120000 },
    { name: 'Docker / container licenses', cost: 25000 },
    { name: 'Image repository (Artifactory, ECR)', cost: 20000 },
    { name: 'Self-managed orchestration upkeep', cost: 40000 }
  ],
  supportContracts: [
    { name: 'Outsourced platform support', cost: 75000, why: 'Managed platform operations, dbt Support, and Professional Services reduce outsourced support needs.' }
  ],
  currency: 'EUR', totalRevenue: 3160000000, rsIndustry: 'banking',
  revenueStreams: [
    { name: 'Net interest income', share: 40, uplift: 1.5 },
    { name: 'Fees & commissions', share: 30, uplift: 1.5 },
    { name: 'Trading & markets', share: 20, uplift: 1.5 },
    { name: 'Wealth & advisory', share: 10, uplift: 1.5 }
  ],
  complianceExposure: 2000000,
  strategicTotal: 2000000, strategicCases: {}, impactCategory: 'all', impactDepartment: 'all',
  backlogWaitHours: 72, engineerBuildHours: 24, releaseLeadHours: 44, leadTimeReductionPct: 65, requestIterations: 3,
  currentPipelineCadenceHours: 24, targetPipelineCadenceHours: 4,
  assumptionIndustry: 'banking',
  // where recovered engineering capacity gets redeployed (customer-configurable)
  initiatives: ['New internal data products', 'Faster delivery of business projects', 'AI & analytics initiatives'],
  riskExclude: {},      // industry regs the customer toggles OFF
  riskCustom: [],       // extra regulatory regimes the customer adds
  strategicCustom: [],  // customer-specific strategic benefits
  allocOpen: 'docs', allocFilter: null, popEdit: false,
  skip: { timewaste: false, productivity: false, platform: false, impact: false }
};
VC_CONFIG.tunables = { hoursPerYear: 1800, effMin: 1, effStd: 1.2, effMax: 5, effGamma: 2.2 };
// Google OAuth 2.0 Web client ID for the "Open in Google Slides" button.
// Create one in the Google Cloud console (enable the Drive API, add this site to
// "Authorized JavaScript origins"), then paste the client ID here. Leave blank to
// disable the button (it will show setup instructions). Client IDs are not secrets.
VC_CONFIG.googleClientId = '';

if (typeof module !== 'undefined' && module.exports) module.exports = VC_CONFIG;
