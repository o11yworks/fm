export type ServiceTrack =
  | 'reliability'
  | 'security'
  | 'nonprofit'
  | 'resources';

export type TechId = 'splunk' | 'dynatrace' | 'cribl' | 'opentelemetry';

export interface ServiceOffering {
  id: string;
  track: ServiceTrack;
  categoryLabel: string;
  title: string;
  summary: string;
  approach: string;
  deliverables: string[];
  technologies: TechId[];
}

export interface TechCapability {
  id: TechId;
  name: string;
  role: string;
  summary: string;
  capabilities: string[];
  snippetTitle: string;
  snippet: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  artifact: string;
}

export interface EngagementCase {
  id: string;
  sector: string;
  track: string;
  title: string;
  challenge: string;
  architecture: string;
  outcome: string;
  stack: string[];
}

export interface ResourceItem {
  id: string;
  kind: string;
  title: string;
  description: string;
  format: string;
  tags: string[];
  previewItems: string[];
}

export interface EngagementModel {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  idealFor: string;
  includes: string[];
  track: ServiceTrack;
}

export interface OutcomeFocus {
  title: string;
  signal: string;
  description: string;
}

export interface DataLifecycleStage {
  stage: string;
  title: string;
  coreQuestion: string;
  observabilityWork: string;
  nonprofitWork: string;
  tools: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const COMPANY_IDENTITY = {
  brand: 'Frontier Moonshots',
  legalBrand: 'Frontier Moonshots LLC, USA',
  shortBrand: 'FM',
  tagline:
    'Turning Complex Data Into Operational Clarity for Enterprises & Mission-Driven Organizations',
  heroStatement:
    'Frontier Moonshots turns complex data into operational clarity—enabling reliability and security resilience for technical enterprises, and powering digital research, tools, portals, and knowledge platforms for mission-driven organizations.',
  foundationalProblem: {
    title: 'The Common Foundational Problem: Fragmented Data Without Operational Clarity',
    summary:
      'Modern organizations rarely suffer from a lack of data—they suffer from data that is fragmented, noisy, costly to maintain, and disconnected from decisions.',
    enterprisePain:
      'Technical enterprises generate massive volumes of logs, metrics, and traces across cloud services, yet SRE and security teams still face alert fatigue, slow root-cause isolation, and runaway observability licensing.',
    nonprofitPain:
      'Mission-driven non-profits produce high-value research, policy analysis, and public datasets, yet those insights remain trapped in static PDFs, scattered spreadsheets, and rigid websites that limit public reach.',
  },
  about:
    'Frontier Moonshots is an independent technology engineering and research organization. Our commercial observability practice keeps us sharp on high-scale data pipelines and security governance, while our non-profit practice channels that same rigor into public-interest portals, data research, and open knowledge.',
  mission:
    'To engineer resilient observability systems for technical teams and accessible digital research, tools, and knowledge platforms that help mission-driven organizations expand their public impact.',
  vision:
    'We build enduring, high-trust partnerships grounded in clean structure, human-centered evidence, and responsible stewardship—eliminating vendor lock-in while turning raw information into lasting institutional capability.',
  principles: [
    {
      title: 'Structure Before Scale',
      detail:
        'Organize data cleanly from the start using open, vendor-neutral standards—so systems stay understandable, portable, and easy to maintain.',
    },
    {
      title: 'Evidence for Human Decisions',
      detail:
        'Design tools, dashboards, and portals that surface clear, verifiable context—helping people act with confidence instead of sifting through noise.',
    },
    {
      title: 'Stewardship by Design',
      detail:
        'Build privacy, security, cost discipline, and zero vendor lock-in into every system from day one—so partners always own and trust their data.',
    },
  ],
  partnerSectors: [
    'Cloud & SaaS Engineering',
    'Security Operations (SOCs)',
    'Regulated Enterprises',
    'Think Tanks & Institutes',
    'Foundations & Non-Profits',
    'Universities & Research Labs',
  ],
};

export const TRACK_METADATA: Record<
  ServiceTrack,
  { label: string; badge: string; description: string }
> = {
  reliability: {
    label: 'Reliability Engineering',
    badge: 'SRE & APM',
    description:
      'End-to-end telemetry pipelines, SLO burn-rate alerting, distributed tracing, and ingest cost governance across hybrid cloud workloads.',
  },
  security: {
    label: 'Security Observability',
    badge: 'SecOps & SIEM',
    description:
      'Detection engineering, CIM-normalized security pipelines, Risk-Based Alerting, and audit-ready log routing for resilient security operations.',
  },
  nonprofit: {
    label: 'Civic Tech & Non-Profit Consulting',
    badge: 'Mission & Civic Tech',
    description:
      'Cost-conscious cloud architecture, research & publishing portals, DevOps automation, and technical advisory tailored for non-profits and public-interest institutions.',
  },
  resources: {
    label: 'FM Labs — Resources & Tools',
    badge: 'Open Knowledge',
    description:
      'Interactive sizing workbooks, OpenTelemetry collector blueprints, and practical runbooks built for practitioners.',
  },
};

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'otel-pipelines',
    track: 'reliability',
    categoryLabel: 'Reliability Engineering',
    title: 'OpenTelemetry Collector & Pipeline Architecture',
    summary:
      'Standardize logs, metrics, and distributed traces using vendor-neutral OpenTelemetry instrumentation and resilient collector topologies.',
    approach:
      'We audit existing agents, define semantic convention tags (service.name, service.version, deployment.environment), and deploy gateway/agent collectors with tail-based sampling.',
    deliverables: [
      'OTel Collector gateway & agent YAML blueprints',
      'Application SDK instrumentation across Node.js, Python, and Java',
      'Cardinality & sampling policy specification',
    ],
    technologies: ['opentelemetry', 'dynatrace', 'splunk'],
  },
  {
    id: 'cribl-routing',
    track: 'reliability',
    categoryLabel: 'Reliability Engineering',
    title: 'Cribl Stream Telemetry Routing & Ingest Optimization',
    summary:
      'Decouple telemetry sources from destinations to reduce noisy log volume, mask sensitive fields at the edge, and route high-value data cleanly.',
    approach:
      'We profile raw ingest streams, eliminate duplicate or low-signal events before indexing, and route archival compliance logs to low-cost object storage.',
    deliverables: [
      'Cribl Stream pipelines, packs, and regex/JSON parsers',
      'Pre-index PII/PHI redaction & schema normalization',
      'Dual-routing to SIEM/APM + S3/Blob cold replay',
    ],
    technologies: ['cribl', 'splunk', 'opentelemetry'],
  },
  {
    id: 'dynatrace-sre',
    track: 'reliability',
    categoryLabel: 'Reliability Engineering',
    title: 'Dynatrace Full-Stack Observability & SLO Governance',
    summary:
      'Operationalize Dynatrace OneAgent, Grail, and Davis AI for automated root-cause topology, service-level objectives, and digital experience monitoring.',
    approach:
      'We align synthetic checks, RUM, and backend trace topology to golden-signal SLOs so engineering teams act on real user impact instead of threshold noise.',
    deliverables: [
      'OneAgent & ActiveGate deployment automation',
      'Error-budget & SLO burn-rate dashboards',
      'Davis problem-notification routing to PagerDuty/Slack',
    ],
    technologies: ['dynatrace', 'opentelemetry'],
  },
  {
    id: 'splunk-infra',
    track: 'reliability',
    categoryLabel: 'Reliability Engineering',
    title: 'Splunk Infrastructure Health, SPL & License Tuning',
    summary:
      'Stabilize Splunk indexers, search heads, and SmartStore tiers while eliminating slow SPL queries and unplanned license overages.',
    approach:
      'We run btool precedence audits, inspect ingestion queue bottlenecks, refactor high-cost searches into accelerated data models, and right-size retention.',
    deliverables: [
      'Cluster & SmartStore architecture health report',
      'SPL query & dashboard performance refactoring',
      'License consumption & retention governance workbook',
    ],
    technologies: ['splunk', 'cribl'],
  },
  {
    id: 'splunk-es',
    track: 'security',
    categoryLabel: 'Security Observability',
    title: 'Splunk Enterprise Security (ES) & RBA Engineering',
    summary:
      'Deploy or modernize Splunk ES with Common Information Model (CIM) compliance, Risk-Based Alerting, and MITRE ATT&CK coverage.',
    approach:
      'Instead of brittle single-event alerts, we normalize firewall, identity, and endpoint feeds into risk objects so analysts triage correlated attacker behavior.',
    deliverables: [
      'CIM data model mapping & TA onboarding',
      'Risk-Based Alerting (RBA) correlation rules',
      'SOC triage playbooks & MITRE coverage matrix',
    ],
    technologies: ['splunk', 'cribl'],
  },
  {
    id: 'sec-telemetry-pipelines',
    track: 'security',
    categoryLabel: 'Security Observability',
    title: 'Security Telemetry Enrichment & Zero-Trust Audit Trails',
    summary:
      'Ensure every security-relevant event—cloud IAM, Kubernetes audit, API gateway, and endpoint telemetry—is enriched, tamper-evident, and searchable.',
    approach:
      'We combine OpenTelemetry security context with Cribl enrichment lookups (asset criticality, geo, threat intel) before delivery to your SIEM or security lake.',
    deliverables: [
      'CloudTrail, Entra ID, and K8s audit onboarding',
      'Edge enrichment & threat-intel lookup pipelines',
      '7-year compliance archive & replay workflow',
    ],
    technologies: ['cribl', 'splunk', 'opentelemetry'],
  },
  {
    id: 'nonprofit-portals',
    track: 'nonprofit',
    categoryLabel: 'Non-Profit Tech Consulting',
    title: 'Research Portals, Knowledge Bases & Civic Web Platforms',
    summary:
      'Design and engineer fast, accessible digital platforms, interactive policy/research explorers, and knowledge bases for non-profit institutions.',
    approach:
      'We build clean, low-maintenance web architectures with strong accessibility, structured content models, and clear editorial design.',
    deliverables: [
      'Accessible React / Next.js / WordPress architecture',
      'Interactive data & publication explorer modules',
      'Editorial workflow & zero-lock-in hosting setup',
    ],
    technologies: ['opentelemetry'],
  },
  {
    id: 'nonprofit-cloud',
    track: 'nonprofit',
    categoryLabel: 'Non-Profit Tech Consulting',
    title: 'Non-Profit Cloud Modernization, DevOps & Cost Governance',
    summary:
      'Help lean non-profit teams adopt reliable CI/CD, containerization, automated backups, and lightweight observability without enterprise bloat.',
    approach:
      'We right-size cloud infrastructure, automate deployments with GitHub Actions, and set up budget alerts and uptime monitoring tailored to grant-funded teams.',
    deliverables: [
      'Cloud cost audit & non-profit credit optimization',
      'Automated CI/CD & infrastructure-as-code templates',
      'Lightweight uptime & error-tracking setup',
    ],
    technologies: ['opentelemetry', 'dynatrace'],
  },
  {
    id: 'cloud-perf-sre',
    track: 'reliability',
    categoryLabel: 'Reliability Engineering',
    title: 'Cloud Infrastructure & Performance Engineering',
    summary:
      'Eliminate latency bottlenecks, noisy-neighbor contention, and fragile deployment pipelines across Kubernetes and multi-cloud workloads.',
    approach:
      'Inspired by reliability-first engineering, we pair load profiling and distributed trace bottleneck analysis with Infrastructure-as-Code hardening.',
    deliverables: [
      'Service dependency & latency bottleneck audit',
      'Kubernetes resource right-sizing & autoscaling policies',
      'Automated release-gate & synthetic validation checks',
    ],
    technologies: ['dynatrace', 'opentelemetry'],
  },
];

export const TECH_STACK: TechCapability[] = [
  {
    id: 'opentelemetry',
    name: 'OpenTelemetry',
    role: 'Vendor-Neutral Telemetry Standard',
    summary:
      'Unified SDKs, Collector pipelines, and semantic conventions so your instrumentation never locks you into a single vendor.',
    capabilities: [
      'OTLP gRPC/HTTP gateway topologies',
      'Tail-based trace sampling & metric aggregation',
      'Semantic attributes: service.name, service.version, deployment.environment',
      'Zero-code & SDK instrumentation across microservices',
    ],
    snippetTitle: 'otel-collector-gateway.yaml',
    snippet: `receivers:
  otlp:
    protocols:
      grpc: { endpoint: 0.0.0.0:4317 }
      http: { endpoint: 0.0.0.0:4318 }
processors:
  batch:
    timeout: 5s
    send_batch_size: 2048
  resource/env:
    attributes:
      - key: deployment.environment
        value: production
        action: upsert
exporters:
  otlphttp/dynatrace:
    endpoint: https://<env>.live.dynatrace.com/api/v2/otlp`,
  },
  {
    id: 'cribl',
    name: 'Cribl Stream & Edge',
    role: 'Telemetry Pipeline & Cost Control',
    summary:
      'Route, filter, mask, and transform high-volume logs and metrics in flight before they hit expensive SIEM or APM indexes.',
    capabilities: [
      'Pre-index noise reduction & field-level PII masking',
      'Schema normalization for Splunk CIM & OCSF',
      'Multi-destination routing (SIEM + S3/Azure Blob)',
      'On-demand replay from object storage into analytics',
    ],
    snippetTitle: 'cribl-pipeline-mask-route.json',
    snippet: `{
  "id": "fm_security_ingest_pipeline",
  "functions": [
    { "id": "eval", "conf": { "add": [{ "name": "env", "value": "'production'" }] } },
    { "id": "mask", "conf": { "rules": [{ "matchRegex": "/\\\\b\\\\d{3}-\\\\d{2}-\\\\d{4}\\\\b/g", "replaceExpr": "'***-**-****'" }] } },
    { "id": "drop", "conf": { "filter": "sourcetype == 'debug:healthcheck'" } }
  ]
}`,
  },
  {
    id: 'splunk',
    name: 'Splunk Cloud & ES',
    role: 'SIEM, Log Analytics & Custom TAs',
    summary:
      'Production-hardened Splunk architecture, Technology Add-on (TA) development, SPL optimization, and Enterprise Security detections.',
    capabilities: [
      'Splunk Enterprise Security (ES) & Risk-Based Alerting',
      'Custom Technology Add-ons (props.conf / transforms.conf / CIM)',
      'SmartStore indexing & search concurrency tuning',
      'License optimization & data-model acceleration',
    ],
    snippetTitle: 'savedsearches-rba-sample.conf',
    snippet: `[FM - Suspicious IAM Privilege Escalation - RBA]
search = | tstats summariesonly=t count from datamodel=Change.All_Changes \
  where All_Changes.action=modified All_Changes.object_category=iam_role \
  by All_Changes.user All_Changes.src _time span=15m
action.risk = 1
action.risk.param._risk_score = 45`,
  },
  {
    id: 'dynatrace',
    name: 'Dynatrace Platform',
    role: 'Full-Stack APM, Grail & Davis AI',
    summary:
      'Automated full-stack topology mapping, code-level tracing, Davis AI root-cause isolation, and SLO error-budget governance.',
    capabilities: [
      'OneAgent & Kubernetes Operator rollout',
      'DQL analytics on Grail for unified logs & traces',
      'SLO burn-rate alerting & release validation',
      'Synthetic browser checks & Real User Monitoring',
    ],
    snippetTitle: 'dynatrace-slo-burn-rate.dql',
    snippet: `timeseries {
  total = sum(dt.service.request.count),
  errors = sum(dt.service.request.failure_count)
}, by: { dt.entity.service }
| fieldsAdd availability = 100 * (1 - (errors[] / total[]))
| sort availability asc`,
  },
];

export const ENGAGEMENT_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Alignment',
    description:
      'Clarify operational pain points, compliance boundaries, budget constraints, and target outcomes across SRE, SecOps, or leadership.',
    artifact: 'Engagement Brief',
  },
  {
    step: '02',
    title: 'Telemetry & Architecture Audit',
    description:
      'Inspect existing agents, pipelines, ingest volume, query patterns, and failure modes to establish an empirical baseline.',
    artifact: 'Baseline Audit Report',
  },
  {
    step: '03',
    title: 'Blueprint & Scope Proposal',
    description:
      'Deliver a concrete target architecture, phased milestones, and transparent effort/licensing trade-offs before writing production code.',
    artifact: 'Architecture Blueprint',
  },
  {
    step: '04',
    title: 'Engineering & Implementation',
    description:
      'Build, test, and deploy OTel collectors, Cribl pipelines, Splunk TAs/detections, Dynatrace SLOs, or non-profit web platforms.',
    artifact: 'Production Configs & Code',
  },
  {
    step: '05',
    title: 'Knowledge Transfer & Runbooks',
    description:
      'Conduct hands-on team walkthroughs and hand over structured runbooks, diagrams, and configuration repositories.',
    artifact: 'Runbook Portal',
  },
  {
    step: '06',
    title: 'Ongoing Reliability Support',
    description:
      'Optional advisory retainer for quarterly architecture reviews, new data-source onboarding, and incident post-mortem tuning.',
    artifact: 'Quarterly Health Review',
  },
];

export const ENGAGEMENT_CASES: EngagementCase[] = [
  {
    id: 'finserv-cribl-splunk',
    sector: 'Observability & Security Pipeline',
    track: 'Cribl Stream + Splunk ES',
    title: 'Telemetry Routing, Edge PII Masking & SIEM Cost Governance',
    challenge:
      'Unfiltered infrastructure and cloud audit logs drive SIEM license overages while leaving security analysts with inconsistent field extractions.',
    architecture:
      'Two-tier Cribl Stream and OpenTelemetry pipeline that drops debug/health-check noise, redacts sensitive identifiers in flight, normalizes events to Splunk CIM, and archives 100% raw logs to object storage.',
    outcome:
      'Predictable ingest spend, clean Enterprise Security (ES) Risk-Based Alerting, and instant cold-storage replay.',
    stack: ['Cribl Stream', 'Splunk ES', 'CIM & RBA', 'S3 Replay'],
  },
  {
    id: 'saas-otel-dynatrace',
    sector: 'Reliability Engineering',
    track: 'OpenTelemetry + Dynatrace',
    title: 'Unified Distributed Tracing & SLO Burn-Rate Governance',
    challenge:
      'Fragmented monitoring agents across Kubernetes microservices cause alert fatigue and slow root-cause isolation during releases.',
    architecture:
      'Standardized service telemetry on OpenTelemetry semantic conventions routed into Dynatrace Grail and Davis AI for golden-signal SLOs.',
    outcome:
      'End-to-end trace propagation across services, automated release-gate checks, and clear error-budget ownership.',
    stack: ['OpenTelemetry', 'Dynatrace', 'Kubernetes', 'SLOs'],
  },
  {
    id: 'nonprofit-research-portal',
    sector: 'Non-Profit & Civic Tech',
    track: 'Digital Portals & Data Tools',
    title: 'Public Research Portals, Budget Calculators & Multilingual Libraries',
    challenge:
      'Think tanks and civic organizations publish high-value research that remains locked in static PDFs and disconnected spreadsheets.',
    architecture:
      'Accessible React and TypeScript portals paired with interactive citizen calculators, searchable policy libraries, and automated CI/CD.',
    outcome:
      'Interactive public data tools, English and regional-language publishing, and low-overhead cloud operations.',
    stack: ['React & TypeScript', 'Interactive Data', 'GitHub Actions'],
  },
];

export const RESOURCES_LIBRARY: ResourceItem[] = [
  {
    id: 'res-sizing',
    kind: 'Interactive Workbook',
    title: 'Telemetry Ingest & Retention Sizing Guide',
    description:
      'Structured methodology to estimate daily GB/day ingest, hot/warm/cold storage tiers, and Cribl pre-index reduction candidates.',
    format: 'Workbook · Markdown / CSV',
    tags: ['Splunk', 'Cribl', 'FinOps'],
    previewItems: [
      'Audit top 10 sourcetypes by daily GB and search frequency',
      'Flag debug, health-check, and duplicate events for Cribl drop/sampling',
      'Model 30/90/365-day SmartStore hot/warm vs. S3 cold replay tiers',
    ],
  },
  {
    id: 'res-otel-starter',
    kind: 'Reference Blueprint',
    title: 'Production OpenTelemetry Collector Starter Pack',
    description:
      'Annotated gateway and daemonset YAML configs with batching, memory limiters, and OTLP routing to Dynatrace or Splunk.',
    format: 'YAML Blueprint',
    tags: ['OpenTelemetry', 'SRE'],
    previewItems: [
      'memory_limiter + batch processor tuning for high-throughput nodes',
      'Resource attribute enforcement (service.name, service.version, env)',
      'Dual OTLP exporter routing with retry_on_failure backoff',
    ],
  },
  {
    id: 'res-rba-checklist',
    kind: 'Detection Playbook',
    title: 'Risk-Based Alerting (RBA) & CIM Readiness Checklist',
    description:
      'Step-by-step verification guide for mapping authentication, network, and endpoint sources into Splunk ES risk frameworks.',
    format: 'Playbook',
    tags: ['Splunk ES', 'SecOps'],
    previewItems: [
      'Validate CIM Authentication, Network_Traffic & Endpoint data models',
      'Convert noisy single-event notables into risk-object attributions',
      'Map risk rules to MITRE ATT&CK tactics with asset/identity priority',
    ],
  },
  {
    id: 'res-nonprofit-kit',
    kind: 'Advisory Kit',
    title: 'Non-Profit Digital Infrastructure & Security Baseline',
    description:
      'Practical checklist covering domain DNSSEC, SSO, automated backups, cloud budget guardrails, and accessible web standards.',
    format: 'Checklist',
    tags: ['Non-Profit', 'Cloud'],
    previewItems: [
      'Enforce DNSSEC, DMARC/SPF, and MFA/SSO on editorial & cloud accounts',
      'Automate static/React deployments via GitHub Actions with CDN caching',
      'Verify WCAG 2.1 AA contrast, semantic headings, and open data exports',
    ],
  },
];

export const OBSERVABILITY_DIFFERENTIATORS = [
  {
    title: 'Vendor-Neutral Architecture',
    detail:
      'We build on OpenTelemetry and Cribl Stream first—so your instrumentation never locks you into a single vendor’s renewal pricing.',
  },
  {
    title: 'Ingest & License Control First',
    detail:
      'We eliminate duplicate, debug, and low-signal events before indexing, keeping Splunk and Dynatrace spend predictable.',
  },
  {
    title: 'Clean Handoff, Not Dependency',
    detail:
      'Every engagement ships with version-controlled YAML/SPL/DQL, runbooks, and hands-on team walkthroughs.',
  },
];

export const NONPROFIT_EXAMPLES = [
  {
    title: 'Public Budget & Tax Calculators',
    detail:
      'Interactive web tools that turn dense municipal or national fiscal records into personalized, verifiable citizen receipts.',
  },
  {
    title: 'Policy & Legislation Trackers',
    detail:
      'Structured directories and timeline explorers that help journalists, researchers, and communities track reforms.',
  },
  {
    title: 'Multilingual Research Libraries',
    detail:
      'Fast, searchable knowledge portals supporting English and regional-language publications with clean citation metadata.',
  },
  {
    title: 'Open Data & Indicator Dashboards',
    detail:
      'Accessible visual explorers built from fragmented government datasets, surveys, and archival documents.',
  },
];

export const NONPROFIT_BLUEPRINTS = [
  {
    name: 'Civic Research Portal Stack',
    file: 'nonprofit-portal-ci.yml',
    code: `name: Deploy Research Portal
on:
  push: { branches: [main] }
jobs:
  build-verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build
      - name: Accessibility & Link Audit
        run: npx pa11y-ci --sitemap https://example.org/sitemap.xml`,
  },
  {
    name: 'Open Dataset Schema Standard',
    file: 'civic-dataset-schema.json',
    code: `{
  "dataset_id": "municipal-budget-fy26",
  "license": "CC-BY-4.0",
  "source_agency": "State Finance Department",
  "verified_at": "2026-10-15",
  "fields": ["department", "allocated_inr", "actual_spend_inr"]
}`,
  },
];

export const OBSERVABILITY_FAQS: FaqItem[] = [
  {
    question: 'Can we start with a 2-week Baseline Audit before committing to a full implementation?',
    answer:
      'Yes. Most partners begin with a 2-week Baseline Telemetry & Security Audit. You receive an empirical ingest breakdown, architecture findings, and a phased roadmap you can execute internally or with our engineering team.',
  },
  {
    question: 'How do you reduce Splunk or Dynatrace ingest costs without losing compliance or audit logs?',
    answer:
      'We place Cribl Stream or OpenTelemetry tail-sampling upstream of your indexers—dropping health-check and debug noise, masking PII/PHI in flight, and dual-routing full raw logs to S3 or Blob storage for on-demand replay.',
  },
  {
    question: 'We already run both Splunk and Dynatrace—can OpenTelemetry and Cribl unify them?',
    answer:
      'Yes. We standardize application instrumentation on OpenTelemetry semantic conventions and route traces/metrics to Dynatrace while sending CIM-normalized security and audit events to Splunk Enterprise Security.',
  },
  {
    question: 'What does handoff look like so our internal team is not dependent on consultants?',
    answer:
      'Every engagement ships with version-controlled YAML, Cribl packs, SPL/DQL queries, architecture diagrams, and live walkthroughs so your SRE and SecOps engineers own the system from day one.',
  },
];

export const NONPROFIT_FAQS: FaqItem[] = [
  {
    question: 'How do you structure pricing for grant-funded or lean non-profit budgets?',
    answer:
      'We scope engagements into fixed-milestone deliverables aligned with grant timelines and budgets—avoiding open-ended hourly billing or unnecessary enterprise SaaS subscriptions.',
  },
  {
    question: 'Will we own our website, datasets, and publishing tools without vendor lock-in?',
    answer:
      'Yes. Everything we build—source repositories, structured datasets (JSON/CSV/Markdown), and cloud configurations—is owned outright by your organization.',
  },
  {
    question: 'Can you support bilingual or Indian-language research portals alongside English?',
    answer:
      'Yes. We design clean editorial workflows and typography that support English and regional-language publications, searchable libraries, and consistent citation metadata.',
  },
  {
    question: 'We do not have an internal DevOps team—who maintains the portal after launch?',
    answer:
      'We build low-overhead architectures (automated GitHub Actions CI/CD, static/edge hosting, and uptime alerts) that editorial staff can update easily, with optional lightweight support retainers.',
  },
];

export const LABS_FAQS: FaqItem[] = [
  {
    question: 'Are the workbooks, YAML starter packs, and checklists free to use?',
    answer:
      'Yes. FM Labs resources are published as open practitioner references so engineering and non-profit teams can adopt clean standards without friction.',
  },
  {
    question: 'How should we interpret the Telemetry Ingest & Reduction Estimator numbers?',
    answer:
      'The estimator models typical pre-index noise reduction (20%–50% from dropping debug/health-check logs and deduplicating verbose payloads) while keeping 100% raw fidelity in cold object storage.',
  },
  {
    question: 'Can Frontier Moonshots adapt a reference blueprint or build a custom tool for our stack?',
    answer:
      'Yes. Reach out via the scoping form to adapt any OTel/Cribl blueprint for your production environment or commission an interactive civic data tool.',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'custom-projects',
    badge: 'Fixed-Scope Delivery',
    title: 'Custom Architecture & Implementation Projects',
    subtitle: 'Milestone-based delivery for migrations, new deployments, and platform overhauls.',
    idealFor: 'Teams deploying OpenTelemetry, Cribl Stream, Splunk ES, Dynatrace SLOs, or a new non-profit portal.',
    includes: [
      '2-week baseline audit & target architecture blueprint',
      'Hands-on collector, pipeline, TA, or web implementation',
      'Production validation, runbooks & team handoff sessions',
    ],
    track: 'reliability',
  },
  {
    id: 'support-package',
    badge: 'Ongoing Retainer',
    title: 'Observability & Reliability Support Package',
    subtitle: 'Predictable monthly engineering capacity for continuous tuning, onboarding, and troubleshooting.',
    idealFor: 'Organizations that need senior Splunk, Cribl, Dynatrace, or OTel expertise on demand without full-time overhead.',
    includes: [
      'New data-source onboarding & CIM/OTel schema mapping',
      'SPL query optimization, cardinality & license governance',
      'Quarterly health reviews & on-demand incident escalation',
    ],
    track: 'security',
  },
  {
    id: 'nonprofit-advisory',
    badge: 'Mission Partner Track',
    title: 'Non-Profit Tech & Portal Enablement',
    subtitle: 'Right-sized engineering for research institutes, civic initiatives, and educational non-profits.',
    idealFor: 'Lean non-profit teams launching knowledge portals, interactive data tools, or cloud automation.',
    includes: [
      'Accessible web portal & publication architecture',
      'GitHub Actions CI/CD & cloud credit optimization',
      'Security baseline (SSO, DNSSEC, automated backups)',
    ],
    track: 'nonprofit',
  },
];

export const OUTCOME_FOCUSES: OutcomeFocus[] = [
  {
    title: 'Incident MTTR Reduction',
    signal: 'Tracing + Topology',
    description:
      'Correlate logs, metrics, and distributed traces under OpenTelemetry semantic conventions so engineers isolate root causes faster.',
  },
  {
    title: 'Ingest & Cardinality Control',
    signal: 'Cribl + FinOps',
    description:
      'Filter debug noise, deduplicate verbose payloads, and route cold compliance logs to object storage before indexing.',
  },
  {
    title: 'Signal-to-Noise in SecOps',
    signal: 'CIM + RBA',
    description:
      'Replace brittle single-event alerts with CIM-normalized, Risk-Based Alerting detections mapped to attacker behavior.',
  },
  {
    title: 'Developer & Team Velocity',
    signal: 'Portals + Standards',
    description:
      'Equip engineering teams with reusable OTel/Cribl blueprints and non-profit teams with self-service publishing and data platforms.',
  },
];

export const DATA_LIFECYCLE_STAGES: DataLifecycleStage[] = [
  {
    stage: '01',
    title: 'Ingestion & Acquisition',
    coreQuestion:
      'How do we establish complete, high-integrity visibility across distributed systems and primary research sources?',
    observabilityWork:
      'Instrument cloud workloads, Kubernetes clusters, applications, and security endpoints via OpenTelemetry, Cribl Edge, and enterprise agents.',
    nonprofitWork:
      'Acquire and digitize public records, fiscal datasets, policy archives, and primary field research into structured pipelines.',
    tools: ['OpenTelemetry', 'Cribl Edge', 'APIs & Pipelines'],
  },
  {
    stage: '02',
    title: 'Normalization & Enrichment',
    coreQuestion:
      'How do we transform raw, fragmented inputs into governed, decision-ready context?',
    observabilityWork:
      'Standardize telemetry to OTel and CIM schemas, suppress low-signal noise, redact sensitive PII/PHI in flight, and enrich threat context.',
    nonprofitWork:
      'Validate empirical datasets, apply domain taxonomies, execute conceptually rigorous localization, and standardize editorial metadata.',
    tools: ['Cribl Stream', 'CIM & OTel', 'Taxonomy & ETL'],
  },
  {
    stage: '03',
    title: 'Architecture & Governance',
    coreQuestion:
      'How do we architect storage, platforms, and infrastructure for long-term performance and cost control?',
    observabilityWork:
      'Design tiered retention, SmartStore and Grail lakehouse topologies, and license-governed analytics environments.',
    nonprofitWork:
      'Engineer searchable research repositories, resilient cloud hosting, automated CI/CD workflows, and security baselines.',
    tools: ['SmartStore & Grail', 'Object Storage', 'Cloud CI/CD'],
  },
  {
    stage: '04',
    title: 'Operationalization & Impact',
    coreQuestion:
      'How do we translate structured systems into measurable reliability, security posture, and public reach?',
    observabilityWork:
      'Operationalize golden-signal SLOs, automated root-cause diagnostics, and Risk-Based Alerting (RBA) detections.',
    nonprofitWork:
      'Deliver high-availability digital portals, interactive policy and budget explorers, and scalable publishing platforms.',
    tools: ['SLOs & RBA', 'Digital Portals', 'Interactive Tools'],
  },
];
