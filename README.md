# Frontier Moonshots LLC (`@o11yworks/frontier-moonshots`)

Web platform for **Frontier Moonshots LLC (FM)**—a U.S.-based observability engineering, non-profit technology consulting, and open engineering resources firm.

## Scope

- **Reliability Engineering (SRE & APM)**: OpenTelemetry Collector pipelines, Cribl Stream telemetry routing, Dynatrace Full-Stack & Davis AI SLO governance, and Splunk infrastructure/SPL tuning.
- **Security Observability (SecOps & SIEM)**: Splunk Enterprise Security (ES), Common Information Model (CIM) normalization, Risk-Based Alerting (RBA), and zero-trust audit pipelines.
- **Non-Profit Tech Consulting**: Accessible research/knowledge portals, cloud cost governance, and automated CI/CD for mission-driven organizations.
- **Resources & Open Tools**: Sizing workbooks, OTel reference YAML packs, and detection/infrastructure checklists.

## Pages

- **`#/` (`HomePage.tsx`)**: Company overview, common foundational problem, principles, and the 4-stage shared framework.
- **`#/observability` (`ObservabilityPage.tsx`)**: Reliability Engineering & Security Observability solutions, interactive OpenTelemetry/Cribl/Splunk/Dynatrace stack, and engagement models.
- **`#/non-profits` (`NonProfitsPage.tsx`)**: Digital research portals, knowledge bases, civic tools, editorial workflows, and lean cloud baselines.
- **`#/labs` (`FmLabsPage.tsx`)**: Interactive Telemetry Ingest & Reduction Estimator, workbooks, and annotated configuration blueprints.

## Quickstart

```bash
cd projects/frontier-moonshots
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Telemetry & Standards

- **Service Name**: `@o11yworks/frontier-moonshots`
- **Service Version**: `0.1.0`
- **Design System**: `o11yworks` Dark Midnight (`#030712`) per [`BRAND_GUIDE.md`](../../.agents/BRAND_GUIDE.md).
- **Specifications**: See [`docs/PROJECT_SPECS.md`](./docs/PROJECT_SPECS.md).
