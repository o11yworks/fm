# Project Specifications — Frontier Moonshots LLC (`frontier-moonshots`)

**Package**: `@o11yworks/frontier-moonshots`  
**Version**: `0.1.0`  
**Last Updated**: 2026-12-12

---

## 1. Project Vision & Architecture Overview
- **Identity**: Frontier Moonshots LLC (FM), USA — turns complex data into operational clarity—enabling reliability and security resilience for technical enterprises, and powering digital research, tools, portals, and knowledge platforms for mission-driven organizations.
- **Core Stack**: React 18, TypeScript, Vite 5, `lucide-react`.
- **Guiding Principles**: Structure Before Scale, Evidence for Human Decisions, and Stewardship by Design—applied across Reliability & Security Observability, Non-Profit Digital & Knowledge Platforms, and Open Practitioner Resources via one shared 4-stage data lifecycle.

## 2. Master Functional Requirements Specification
1. **Multi-Page Navigation (`Overview #/`, `Observability #/observability`, `Non-Profits #/non-profits`, `FM Labs #/labs`)**: Hash-routed individual pages with active navigation state and a shared scoping modal.
2. **Overview (`HomePage.tsx`)**: Presents the common foundational problem, Who We Are / Mission / Vision / Principles, three dedicated page doors, and the 4-Stage Shared Framework (`Ingestion & Acquisition` → `Normalization & Enrichment` → `Architecture & Governance` → `Operationalization & Impact`).
3. **Observability (`ObservabilityPage.tsx`)**: Filterable SRE & SecOps solutions, interactive Technology Stack showcase (`OpenTelemetry`, `Cribl`, `Splunk`, `Dynatrace`), 6-stage process, engagement models, and architecture cases.
4. **Non-Profits (`NonProfitsPage.tsx`)**: Digital portals & knowledge bases, data research & civic tools, multilingual publishing workflows, lean cloud/security baselines, and non-profit engagement track.
5. **FM Labs (`FmLabsPage.tsx`)**: Interactive Telemetry Ingest & Pre-Index Reduction Estimator, practitioner workbooks/checklists, and annotated configuration snippets.

## 3. UI/UX Design System & Setup Portal Spec
- **Theme (Hallmark YC Startup Aesthetic)**: Warm Alabaster canvas (`#FAFAF8`), Warm Stone surface (`#F2F1EC`), Obsidian contrast stages (`#0B0E14`), and Signal Cobalt (`#0F4C81`) / Teal (`#0D9488`) accents—eliminating gradient-clipped headlines and mock OS window chrome.
- **Typography (`2+1` Discipline)**: `Plus Jakarta Sans` for display & UI, `Newsreader` for editorial accents, and `JetBrains Mono` for system indices, metrics, and reference code blocks.

## 4. Resiliency, Lifecycle & Deduplication Rules
- Static catalog data is strongly typed in `src/data/fmCatalog.ts` to prevent duplicated UI card markup.
- All interactive state (track filters, technology tabs, modal open/submit) is isolated cleanly inside `App.tsx`.

## 5. Security, Proxy & Storage Vault Standards
- No secrets, API keys, or `.env` files are committed.
- Scoping modal does not transmit PII to external endpoints without explicit backend configuration.

## 6. Verification & Testing Specs
- TypeScript strict compilation (`tsc -b`) and Vite production bundle (`vite build`) must pass with 0 errors.
- Local dev server (`npm run dev -- --port 3006`) must render the full DOM cleanly with zero console or HTTP errors.

## 7. GitHub & Release Roadmap
- **v0.1.0**: Initial scaffold, categorized service catalog, interactive tech stack snippets, and documentation.
- **v0.2.0**: Connect Discovery Scoping Modal to intake API/webhook and add interactive telemetry ingest calculator under Resources.
