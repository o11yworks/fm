import { useState } from 'react';
import { ArrowRight, Calculator, Code2, Wrench } from 'lucide-react';
import {
  LABS_FAQS,
  NONPROFIT_BLUEPRINTS,
  RESOURCES_LIBRARY,
  TECH_STACK,
  type ServiceTrack,
} from '../data/fmCatalog';

interface FmLabsPageProps {
  onOpenModal: (track: ServiceTrack) => void;
}

export function FmLabsPage({ onOpenModal }: FmLabsPageProps) {
  const [rawGbPerDay, setRawGbPerDay] = useState(250);
  const [reductionPct, setReductionPct] = useState(35);
  const [retentionDays, setRetentionDays] = useState(90);

  const indexedGbPerDay = Math.round(rawGbPerDay * (1 - reductionPct / 100));
  const savedGbPerDay = rawGbPerDay - indexedGbPerDay;
  const totalIndexedTb = ((indexedGbPerDay * retentionDays) / 1024).toFixed(1);
  const totalArchiveTb = ((rawGbPerDay * retentionDays) / 1024).toFixed(1);

  return (
    <>
      {/* PAGE HERO */}
      <section className="hero">
        <div className="container hero-grid" data-enter>
          <div>
            <div className="eyebrow-pill">
              <Wrench size={14} />
              <span>FM Labs · Open Tools, Workbooks &amp; Blueprints</span>
            </div>
            <h1>Open Resources, Workbooks &amp; Engineering Blueprints.</h1>
            <p className="hero-sub">
              Practical tools and reference architectures built by Frontier Moonshots—helping
              observability teams size telemetry pipelines and non-profits establish clean,
              low-overhead digital baselines.
            </p>
          </div>

          <aside className="topology-panel" aria-label="Open Blueprints and Ingest Curve">
            <svg viewBox="0 0 460 250" width="100%" height="auto" fill="none" role="img" aria-label="Telemetry ingest reduction curve and open blueprint modules">
              <rect x="1" y="1" width="458" height="248" rx="10" fill="#0B0E14" stroke="#1E293B" />
              <text x="24" y="34" fill="#60A5FA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">OPEN PRACTITIONER ARTIFACTS</text>
              {/* Reduction curve */}
              <path d="M28 110 C120 110, 170 165, 290 175 L430 175" stroke="#0D9488" strokeWidth="2.5" />
              <path d="M28 72 L430 72" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" />
              <text x="28" y="64" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Raw Ingest Volume (100% Cold Archive)</text>
              <text x="240" y="164" fill="#2DD4BF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Filtered Index Footprint</text>
              {/* Module badges */}
              <rect x="24" y="196" width="96" height="32" rx="6" fill="#141923" stroke="#2D3748" />
              <text x="72" y="216" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">OTel YAML</text>
              <rect x="130" y="196" width="96" height="32" rx="6" fill="#141923" stroke="#2D3748" />
              <text x="178" y="216" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">Cribl JSON</text>
              <rect x="236" y="196" width="96" height="32" rx="6" fill="#141923" stroke="#2D3748" />
              <text x="284" y="216" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">RBA / CIM</text>
              <rect x="342" y="196" width="94" height="32" rx="6" fill="#0F4C81" />
              <text x="389" y="216" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">Civic Kits</text>
            </svg>
          </aside>
        </div>
      </section>

      {/* INTERACTIVE TELEMETRY SIZING ESTIMATOR */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">
                <Calculator size={13} style={{ display: 'inline', marginRight: 6 }} />
                Interactive Tool
              </p>
              <h2>Telemetry Ingest &amp; Pre-Index Reduction Estimator</h2>
            </div>
            <p className="section-desc">
              Model how pre-index filtering (via Cribl Stream or OTel tail-sampling)
              impacts daily SIEM/APM ingest volume while retaining full raw replay in
              object storage.
            </p>
          </div>

          <div className="identity-grid">
            <div className="card-elevated" style={{ display: 'grid', gap: 18 }}>
              <div className="form-field">
                <label htmlFor="raw-gb">
                  Raw Daily Telemetry Volume: <strong>{rawGbPerDay} GB/day</strong>
                </label>
                <input
                  id="raw-gb"
                  type="range"
                  min={25}
                  max={2000}
                  step={25}
                  value={rawGbPerDay}
                  onChange={(e) => setRawGbPerDay(Number(e.target.value))}
                />
              </div>

              <div className="form-field">
                <label htmlFor="reduction-pct">
                  Pre-Index Noise Reduction (Debug / Duplicate Drop):{' '}
                  <strong>{reductionPct}%</strong>
                </label>
                <input
                  id="reduction-pct"
                  type="range"
                  min={0}
                  max={70}
                  step={5}
                  value={reductionPct}
                  onChange={(e) => setReductionPct(Number(e.target.value))}
                />
              </div>

              <div className="form-field">
                <label htmlFor="retention-days">
                  Hot/Warm Retention Window: <strong>{retentionDays} days</strong>
                </label>
                <input
                  id="retention-days"
                  type="range"
                  min={30}
                  max={365}
                  step={30}
                  value={retentionDays}
                  onChange={(e) => setRetentionDays(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="card-elevated" style={{ display: 'grid', gap: 16 }}>
              <span className="label-tag">Estimated Footprint</span>
              <div className="problem-split-grid">
                <div className="principle-pill">
                  <span className="service-cat">Indexed Volume</span>
                  <strong style={{ fontSize: '1.6rem', marginTop: 4 }}>
                    {indexedGbPerDay} GB/day
                  </strong>
                  <span>Down from {rawGbPerDay} GB/day raw</span>
                </div>
                <div className="principle-pill">
                  <span className="service-cat">Daily Ingest Saved</span>
                  <strong style={{ fontSize: '1.6rem', marginTop: 4, color: 'var(--accent-emerald)' }}>
                    {savedGbPerDay} GB/day
                  </strong>
                  <span>Filtered before SIEM/APM license hit</span>
                </div>
                <div className="principle-pill">
                  <span className="service-cat">Hot/Warm Storage</span>
                  <strong style={{ fontSize: '1.35rem', marginTop: 4 }}>
                    {totalIndexedTb} TB
                  </strong>
                  <span>Over {retentionDays} days indexed</span>
                </div>
                <div className="principle-pill">
                  <span className="service-cat">Cold Replay Archive (S3)</span>
                  <strong style={{ fontSize: '1.35rem', marginTop: 4 }}>
                    {totalArchiveTb} TB
                  </strong>
                  <span>100% raw fidelity preserved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORKBOOKS & CHECKLISTS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Workbooks &amp; Guides</p>
              <h2>Practitioner Library</h2>
            </div>
            <p className="section-desc">
              Structured guides covering telemetry sizing, OpenTelemetry collectors,
              Risk-Based Alerting, and non-profit digital baselines.
            </p>
          </div>

          <div className="resources-grid">
            {RESOURCES_LIBRARY.map((res) => (
              <article key={res.id} className="resource-card">
                <span className="service-cat">{res.kind}</span>
                <h3>{res.title}</h3>
                <p>{res.description}</p>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {res.format}
                </span>
                <details className="faq-item" style={{ padding: '10px 12px', marginTop: 4 }}>
                  <summary style={{ fontSize: '0.84rem' }}>Preview Checklist</summary>
                  <ul className="deliverables-list" style={{ marginTop: 8 }}>
                    {res.previewItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </details>
                <div className="tech-badges">
                  {res.tags.map((tag) => (
                    <span key={tag} className="tech-badge">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REFERENCE CONFIG SNIPPETS */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">
                <Code2 size={13} style={{ display: 'inline', marginRight: 6 }} />
                Reference Blueprints
              </p>
              <h2>Annotated Configuration Snippets</h2>
            </div>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onOpenModal('resources')}
            >
              Request Custom Blueprint <ArrowRight size={15} />
            </button>
          </div>

          <div className="problem-split-grid">
            {TECH_STACK.map((tech) => (
              <article key={tech.id} className="card-elevated">
                <span className="label-tag">{tech.name}</span>
                <h3>{tech.snippetTitle}</h3>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <pre>
                    <code>{tech.snippet}</code>
                  </pre>
                </div>
              </article>
            ))}
            {NONPROFIT_BLUEPRINTS.map((bp) => (
              <article key={bp.file} className="card-elevated">
                <span className="label-tag">{bp.name}</span>
                <h3>{bp.file}</h3>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <pre>
                    <code>{bp.code}</code>
                  </pre>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FM LABS FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">FM Labs FAQ</p>
              <h2>Licensing, Estimation &amp; Custom Tools</h2>
            </div>
          </div>
          <div className="faq-list">
            {LABS_FAQS.map((faq) => (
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
            <h2>Need a custom blueprint, workbook, or civic data tool?</h2>
          </div>
          <div className="closing-cta-right">
            <p>
              Looking to adapt an OpenTelemetry or Cribl starter pack to your
              production environment, or build an interactive calculator for your
              research? Let’s scope it together.
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onOpenModal('resources')}
            >
              Request Custom Blueprint <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
