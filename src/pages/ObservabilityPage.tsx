import { useState } from 'react';
import { Activity, ArrowRight, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import {
  ENGAGEMENT_CASES,
  ENGAGEMENT_MODELS,
  ENGAGEMENT_PROCESS,
  OBSERVABILITY_DIFFERENTIATORS,
  OBSERVABILITY_FAQS,
  SERVICE_OFFERINGS,
  TECH_STACK,
  TRACK_METADATA,
  type ServiceTrack,
  type TechId,
} from '../data/fmCatalog';

interface ObservabilityPageProps {
  onOpenModal: (track: ServiceTrack) => void;
}

type O11yFilter = 'all' | 'reliability' | 'security';

export function ObservabilityPage({ onOpenModal }: ObservabilityPageProps) {
  const [filter, setFilter] = useState<O11yFilter>('all');
  const [activeTech, setActiveTech] = useState<TechId>('opentelemetry');
  const [copied, setCopied] = useState(false);

  const copySnippet = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const o11yServices = SERVICE_OFFERINGS.filter(
    (item) => item.track === 'reliability' || item.track === 'security',
  );
  const visibleServices =
    filter === 'all'
      ? o11yServices
      : o11yServices.filter((item) => item.track === filter);

  const selectedTech =
    TECH_STACK.find((item) => item.id === activeTech) ?? TECH_STACK[0];

  const o11yCases = ENGAGEMENT_CASES.filter(
    (c) => c.id !== 'nonprofit-research-portal',
  );
  const o11yModels = ENGAGEMENT_MODELS.filter(
    (m) => m.id !== 'nonprofit-advisory',
  );

  return (
    <>
      {/* PAGE HERO */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid" data-enter>
            <div>
              <div className="eyebrow-pill">
                <ShieldCheck size={14} />
                <span>Observability Engineering · Reliability &amp; Security</span>
              </div>
              <h1>Resilient Reliability &amp; Security Observability.</h1>
              <p className="hero-sub">
                Vendor-neutral telemetry pipelines, SLO governance, Risk-Based Alerting, and
                ingest cost optimization across OpenTelemetry, Cribl Stream, Splunk, and
                Dynatrace.
              </p>
              <div className="hero-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onOpenModal('reliability')}
                >
                  Start a 2-Week Baseline Audit <ArrowRight size={16} />
                </button>
                <a href="#o11y-stack" className="btn-ghost">
                  Inspect Reference Configs
                </a>
              </div>
            </div>

            <aside className="topology-panel" aria-label="Telemetry Routing Schematic">
              <svg viewBox="0 0 460 280" width="100%" height="auto" fill="none" role="img" aria-label="Observability pipeline architecture from OpenTelemetry and Cribl to Dynatrace and Splunk">
                <rect x="1" y="1" width="458" height="278" rx="10" fill="#0B0E14" stroke="#1E293B" />
                {/* Grid lines */}
                <path d="M0 70H460M0 140H460M0 210H460M115 0V280M230 0V280M345 0V280" stroke="rgba(255,255,255,0.04)" />
                {/* Flow paths */}
                <path d="M122 86 C165 86, 165 140, 195 140" stroke="#60A5FA" strokeWidth="2" />
                <path d="M122 194 C165 194, 165 140, 195 140" stroke="#60A5FA" strokeWidth="2" />
                <path d="M275 140 C305 140, 305 86, 338 86" stroke="#0D9488" strokeWidth="2" />
                <path d="M275 140 C305 140, 305 194, 338 194" stroke="#60A5FA" strokeWidth="2" />
                {/* Left nodes */}
                <rect x="24" y="60" width="98" height="52" rx="8" fill="#141923" stroke="#2D3748" />
                <text x="36" y="82" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono, monospace">SOURCES</text>
                <text x="36" y="100" fill="#F8FAFC" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">OTel / K8s</text>

                <rect x="24" y="168" width="98" height="52" rx="8" fill="#141923" stroke="#2D3748" />
                <text x="36" y="190" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono, monospace">SECURITY</text>
                <text x="36" y="208" fill="#F8FAFC" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Cloud &amp; IAM</text>
                {/* Center router */}
                <rect x="195" y="108" width="80" height="64" rx="10" fill="#0F4C81" stroke="#60A5FA" strokeWidth="1.5" />
                <text x="235" y="136" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Cribl</text>
                <text x="235" y="152" textAnchor="middle" fill="#BFDBFE" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Mask &amp; Filter</text>
                {/* Right destinations */}
                <rect x="338" y="60" width="98" height="52" rx="8" fill="#141923" stroke="#0D9488" />
                <text x="350" y="82" fill="#2DD4BF" fontSize="10" fontFamily="JetBrains Mono, monospace">SRE / APM</text>
                <text x="350" y="100" fill="#F8FAFC" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Dynatrace</text>

                <rect x="338" y="168" width="98" height="52" rx="8" fill="#141923" stroke="#60A5FA" />
                <text x="350" y="190" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono, monospace">SIEM / RBA</text>
                <text x="350" y="208" fill="#F8FAFC" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Splunk ES</text>
                {/* Bottom cold replay */}
                <rect x="145" y="236" width="170" height="28" rx="6" fill="#141923" stroke="#2D3748" />
                <text x="230" y="254" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">S3 / Blob Cold Replay (100%)</text>
                <path d="M235 172 V236" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 3" />
              </svg>
            </aside>
          </div>

          <div className="principles-row" style={{ marginTop: 40 }}>
            {OBSERVABILITY_DIFFERENTIATORS.map((diff) => (
              <div key={diff.title} className="principle-pill">
                <strong>{diff.title}</strong>
                <span>{diff.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS CATALOG */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Observability Solutions</p>
              <h2>SRE &amp; SecOps Engineering Services</h2>
            </div>
            <p className="section-desc">
              Filter between Reliability Engineering (APM, OTel, SLOs) and Security
              Observability (Splunk ES, CIM, RBA).
            </p>
          </div>

          <div className="track-tabs" role="tablist" aria-label="Filter observability services">
            <button
              type="button"
              className={`track-tab ${filter === 'all' ? 'is-active' : ''}`}
              onClick={() => setFilter('all')}
            >
              <Layers size={15} /> All Observability ({o11yServices.length})
            </button>
            <button
              type="button"
              className={`track-tab ${filter === 'reliability' ? 'is-active' : ''}`}
              onClick={() => setFilter('reliability')}
            >
              <Activity size={15} /> {TRACK_METADATA.reliability.label}
            </button>
            <button
              type="button"
              className={`track-tab ${filter === 'security' ? 'is-active' : ''}`}
              onClick={() => setFilter('security')}
            >
              <ShieldCheck size={15} /> {TRACK_METADATA.security.label}
            </button>
          </div>

          <div className="service-ledger">
            {visibleServices.map((service) => (
              <article key={service.id} className="service-ledger-row">
                <div className="service-ledger-meta">
                  <span className="service-cat">{service.categoryLabel}</span>
                  <h3>{service.title}</h3>
                </div>
                <div className="service-ledger-detail">
                  <p>{service.summary}</p>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                    <strong>Approach:</strong> {service.approach}
                  </p>
                  <div className="service-ledger-foot">
                    <div className="tech-badges" style={{ paddingTop: 0 }}>
                      {service.technologies.map((t) => (
                        <span key={t} className="tech-badge">
                          {t}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="text-link-arrow"
                      onClick={() => onOpenModal(service.track)}
                    >
                      Scope this &rarr;
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE TECH STACK */}
      <section id="o11y-stack" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Core Platforms</p>
              <h2>OpenTelemetry, Cribl, Splunk &amp; Dynatrace</h2>
            </div>
            <p className="section-desc">
              Select a platform to inspect our engineering capabilities and reference
              configuration patterns.
            </p>
          </div>

          <div className="tech-showcase">
            <div className="tech-selector" role="tablist" aria-label="Technology platforms">
              {TECH_STACK.map((tech) => {
                const marks: Record<string, string> = {
                  opentelemetry: 'OTel',
                  cribl: 'CRBL',
                  splunk: 'SPLK',
                  dynatrace: 'DT',
                };
                return (
                  <button
                    key={tech.id}
                    type="button"
                    className={`tech-option ${activeTech === tech.id ? 'is-active' : ''}`}
                    onClick={() => setActiveTech(tech.id)}
                  >
                    <span className="tech-option-mark">{marks[tech.id]}</span>
                    <div>
                      <strong>{tech.name}</strong>
                      <span>{tech.role}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="tech-detail-panel">
              <h3>{selectedTech.name}</h3>
              <p>{selectedTech.summary}</p>
              <div className="tech-caps">
                {selectedTech.capabilities.map((cap) => (
                  <div key={cap} className="tech-cap-item">
                    <CheckCircle2
                      size={16}
                      style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 3 }}
                    />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>

              <div className="code-block">
                <div className="code-header">
                  <span>{selectedTech.snippetTitle}</span>
                  <button
                    type="button"
                    className="code-copy-btn"
                    onClick={() => copySnippet(selectedTech.snippet)}
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <pre>
                  <code>{selectedTech.snippet}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY PROCESS & MODELS */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Delivery Methodology</p>
              <h2>Six-Stage Engineering Process &amp; Engagement Models</h2>
            </div>
          </div>

          <div className="process-grid">
            {ENGAGEMENT_PROCESS.map((item) => (
              <article key={item.step} className="process-card">
                <span className="process-num">STEP {item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="artifact-chip">Artifact: {item.artifact}</span>
              </article>
            ))}
          </div>

          <div className="problem-split-grid" style={{ marginTop: 28 }}>
            {o11yModels.map((model) => (
              <article key={model.id} className="case-card">
                <span className="case-sector">{model.badge}</span>
                <h3>{model.title}</h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {model.subtitle}
                </p>
                <ul className="deliverables-list">
                  {model.includes.map((inc) => (
                    <li key={inc}>{inc}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
                  onClick={() => onOpenModal(model.track)}
                >
                  Select {model.badge} <ArrowRight size={15} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REPRESENTATIVE ARCHITECTURE CASES */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Architecture Profiles</p>
              <h2>Representative Observability Engagements</h2>
            </div>
          </div>

          <div className="problem-split-grid">
            {o11yCases.map((item, idx) => (
              <article key={item.id} className="case-card">
                <span className="case-sector">
                  {item.sector} · {item.track}
                </span>
                <h3>{item.title}</h3>
                {idx === 0 ? (
                  <svg viewBox="0 0 380 68" width="100%" height="auto" fill="none" role="img" aria-label="Cribl ingest reduction and cold replay split">
                    <rect x="0.5" y="0.5" width="379" height="67" rx="8" fill="#0B0E14" stroke="#1E293B" />
                    <rect x="14" y="16" width="160" height="12" rx="3" fill="#1E293B" />
                    <rect x="14" y="16" width="104" height="12" rx="3" fill="#0F4C81" />
                    <text x="184" y="26" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Filtered SIEM Index</text>
                    <rect x="14" y="38" width="160" height="12" rx="3" fill="#0D9488" fillOpacity="0.85" />
                    <text x="184" y="48" fill="#2DD4BF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">100% S3 Cold Replay</text>
                  </svg>
                ) : (
                  <svg viewBox="0 0 380 68" width="100%" height="auto" fill="none" role="img" aria-label="Distributed trace waterfall and SLO burn rate">
                    <rect x="0.5" y="0.5" width="379" height="67" rx="8" fill="#0B0E14" stroke="#1E293B" />
                    <rect x="16" y="14" width="110" height="7" rx="3.5" fill="#60A5FA" />
                    <rect x="64" y="27" width="84" height="7" rx="3.5" fill="#0D9488" />
                    <rect x="118" y="40" width="96" height="7" rx="3.5" fill="#0F4C81" />
                    <rect x="192" y="51" width="54" height="6" rx="3" fill="#64748B" />
                    <text x="270" y="32" fill="#2DD4BF" fontSize="10" fontFamily="JetBrains Mono, monospace">OTLP Trace</text>
                    <text x="270" y="48" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">SLO Guarded</text>
                  </svg>
                )}
                <div className="case-block">
                  <strong>Challenge:</strong> {item.challenge}
                </div>
                <div className="case-block">
                  <strong>Architecture:</strong> {item.architecture}
                </div>
                <div className="case-block">
                  <strong>Outcome:</strong> {item.outcome}
                </div>
                <div className="tech-badges">
                  {item.stack.map((s) => (
                    <span key={s} className="tech-badge">
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OBSERVABILITY FAQ */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Observability FAQ</p>
              <h2>Architecture, Cost &amp; Handoff Questions</h2>
            </div>
          </div>
          <div className="faq-list">
            {OBSERVABILITY_FAQS.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMIZED CLOSING CTA */}
      <section className="section section-obsidian">
        <div className="container closing-cta-grid">
          <div>
            <p className="section-kicker">Start a Conversation</p>
            <h2>What are you trying to observe, optimize, or secure?</h2>
          </div>
          <div className="closing-cta-right">
            <p>
              Share your current telemetry stack (OpenTelemetry, Cribl, Splunk, or
              Dynatrace), ingest challenges, or detection goals. We will respond with
              a concrete 2-week baseline audit or implementation scope.
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onOpenModal('reliability')}
            >
              Start a 2-Week Baseline Audit <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
