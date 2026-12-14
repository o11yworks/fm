import { useState } from 'react';
import { ArrowRight, BookOpen, Layers, ShieldCheck } from 'lucide-react';
import {
  COMPANY_IDENTITY,
  DATA_LIFECYCLE_STAGES,
  ENGAGEMENT_CASES,
  type ServiceTrack,
} from '../data/fmCatalog';

export type PageRoute = 'home' | 'observability' | 'non-profits' | 'labs';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (track: ServiceTrack) => void;
}

const DIAGRAM_TRACKS = {
  observability: {
    inputTitle: 'Telemetry Sprawl',
    inputLine1: 'Unfiltered logs, metrics & traces',
    inputLine2: 'Alert fatigue & rising ingest costs',
    approachTitle: 'Normalize, Route & Correlate',
    approachSub: 'OTel · Cribl · Splunk · Dynatrace',
    outcomeTitle: 'Reliability & SecOps Speed',
    outcomeLine1: 'SLOs, root-cause & Risk-Based Alerting',
    outcomeLine2: 'Governed retention & cost control',
    accentStroke: '#60A5FA',
    outcomeStroke: '#60A5FA',
  },
  nonprofit: {
    inputTitle: 'Trapped Knowledge',
    inputLine1: 'Static PDFs, spreadsheets & silos',
    inputLine2: 'Fragmented public & grant datasets',
    approachTitle: 'Structure, Publish & Enable',
    approachSub: 'Schemas · Web Portals · Open Tools',
    outcomeTitle: 'Public Impact & Reach',
    outcomeLine1: 'Searchable research & civic portals',
    outcomeLine2: 'Accessible data for communities & policy',
    accentStroke: '#0D9488',
    outcomeStroke: '#0D9488',
  },
} as const;

export function HomePage({ onNavigate, onOpenModal }: HomePageProps) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeTrack, setActiveTrack] = useState<'observability' | 'nonprofit'>('observability');
  const activeStage = DATA_LIFECYCLE_STAGES[activeStageIdx];
  const diagram = DIAGRAM_TRACKS[activeTrack];

  return (
    <>
      {/* HERO: YC-GRADE ASYMMETRIC SPLIT + INTERACTIVE ARCHITECTURE TOPOLOGY */}
      <section className="hero">
        <div className="container hero-grid" data-enter>
          <div>
            <div className="eyebrow-pill">
              <span>Observability · Civic Tech · Open Tools</span>
            </div>
            <h1>Turning complex ideas and data into clarity, knowledge, and impact.</h1>
            <p className="hero-sub">{COMPANY_IDENTITY.heroStatement}</p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onNavigate('observability')}
              >
                Observability Consulting <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => onNavigate('non-profits')}
              >
                Civic Tech Platforms <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Interactive Spatial Signal-to-Impact Topology (No fake OS dots) */}
          <aside className="topology-panel" aria-label="From Signal to Operational Clarity">
            <div className="topology-head">
              <span>FROM SIGNAL TO OPERATIONAL CLARITY</span>
            </div>

            <div className="topology-nodes">
              {DATA_LIFECYCLE_STAGES.map((stage, idx) => {
                const outcomeTags = [
                  'Signals & Sources',
                  'Schemas & Context',
                  'Storage & Platforms',
                  'Resilience & Portals',
                ];
                return (
                  <button
                    key={stage.stage}
                    type="button"
                    className={`topology-node ${idx === activeStageIdx ? 'is-active' : ''}`}
                    onClick={() => setActiveStageIdx(idx)}
                  >
                    <div className="node-left">
                      <span className="node-index">{stage.stage}</span>
                      <span className="node-title">{stage.title}</span>
                    </div>
                    <span className="node-meta">{outcomeTags[idx]}</span>
                  </button>
                );
              })}
            </div>

            <div className="topology-detail">
              <span>
                Stage {activeStage.stage} · {activeStage.title}
              </span>
              <div>
                <strong>Enterprise:</strong> {activeStage.observabilityWork}
              </div>
              <div>
                <strong>Non-Profit:</strong> {activeStage.nonprofitWork}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* BAND 1: THE FOUNDATIONAL PROBLEM & MISSION (OBSIDIAN HAIRLINE LEDGER) */}
      <section id="identity" className="section section-obsidian">
        <div className="container">
          <div className="section-header" style={{ marginBottom: 24 }}>
            <div>
              <p className="section-kicker">About Us · The Foundational Problem</p>
              <h2>Data is everywhere. Operational clarity is rare.</h2>
            </div>
            <p className="editorial-quote" style={{ color: 'var(--ink-on-dark)' }}>
              {COMPANY_IDENTITY.mission}
            </p>
          </div>

          <div className="track-switcher" role="tablist" aria-label="Architecture view by practice">
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === 'observability'}
              className={`track-pill ${activeTrack === 'observability' ? 'is-active' : ''}`}
              onClick={() => setActiveTrack('observability')}
            >
              Observability &amp; SecOps
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === 'nonprofit'}
              className={`track-pill ${activeTrack === 'nonprofit' ? 'is-active' : ''}`}
              onClick={() => setActiveTrack('nonprofit')}
            >
              Civic Tech &amp; Non-Profits
            </button>
          </div>

          {/* Signal-to-Clarity Architectural Visual */}
          <div key={activeTrack} className="diagram-fade" style={{ marginBottom: 32 }}>
            <svg viewBox="0 0 960 156" width="100%" height="auto" fill="none" role="img" aria-label={`${diagram.inputTitle} transformed through FM Approach & Systems into ${diagram.outcomeTitle}`}>
              <rect x="0.5" y="0.5" width="959" height="155" rx="12" fill="#141923" stroke="rgba(255,255,255,0.14)" />
              {/* Left: Raw Inputs */}
              <rect x="24" y="22" width="276" height="112" rx="8" fill="#0B0E14" stroke="rgba(255,255,255,0.08)" />
              <circle cx="46" cy="44" r="5" fill="#64748B" />
              <text x="60" y="48" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace">01 · RAW INPUTS</text>
              <text x="42" y="74" fill="#F8FAFC" fontSize="15" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{diagram.inputTitle}</text>
              <text x="42" y="98" fill="#94A3B8" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">{diagram.inputLine1}</text>
              <text x="42" y="118" fill="#94A3B8" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">{diagram.inputLine2}</text>

              {/* Flow lines */}
              <path d="M300 78 H366" stroke={diagram.accentStroke} strokeWidth="2" strokeDasharray="4 4" />
              <path d="M594 78 H660" stroke={diagram.outcomeStroke} strokeWidth="2.2" />

              {/* Center: FM Approach & Systems */}
              <rect x="366" y="28" width="228" height="100" rx="10" fill="#0F4C81" stroke="#60A5FA" strokeWidth="1.5" />
              <text x="480" y="56" textAnchor="middle" fill="#BFDBFE" fontSize="10.5" fontFamily="JetBrains Mono, monospace">FM APPROACH &amp; SYSTEMS</text>
              <text x="480" y="82" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{diagram.approachTitle}</text>
              <text x="480" y="106" textAnchor="middle" fill="#E0F2FE" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">{diagram.approachSub}</text>

              {/* Right: Operational Clarity */}
              <rect x="660" y="22" width="276" height="112" rx="8" fill="#0B0E14" stroke={diagram.outcomeStroke} strokeOpacity="0.6" />
              <circle cx="682" cy="44" r="5" fill={diagram.outcomeStroke} />
              <text x="696" y="48" fill="#60A5FA" fontSize="11" fontFamily="JetBrains Mono, monospace">02 · OPERATIONAL CLARITY</text>
              <text x="678" y="74" fill="#F8FAFC" fontSize="15" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">{diagram.outcomeTitle}</text>
              <text x="678" y="98" fill="#CBD5E1" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">{diagram.outcomeLine1}</text>
              <text x="678" y="118" fill="#CBD5E1" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">{diagram.outcomeLine2}</text>
            </svg>
          </div>

          <div className="problem-columns">
            <div
              className={`problem-col is-interactive ${activeTrack === 'observability' ? 'is-active' : ''}`}
              role="button"
              tabIndex={0}
              onClick={() => setActiveTrack('observability')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveTrack('observability');
                }
              }}
            >
              <span className="ledger-index">01 · Enterprises</span>
              <h3>Data Volume Without Visibility</h3>
              <p>
                Logs, metrics, and traces keep growing—yet SRE and security teams still
                face alert fatigue, slow root-cause isolation, and rising licensing costs.
              </p>
              <button
                type="button"
                className="problem-col-cta"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate('observability');
                }}
              >
                Explore Observability <ArrowRight size={14} />
              </button>
            </div>
            <div
              className={`problem-col is-interactive ${activeTrack === 'nonprofit' ? 'is-active' : ''}`}
              role="button"
              tabIndex={0}
              onClick={() => setActiveTrack('nonprofit')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveTrack('nonprofit');
                }
              }}
            >
              <span className="ledger-index">02 · Civic Tech &amp; Non-Profits</span>
              <h3>Valuable Research Trapped in Silos</h3>
              <p>
                High-value research and public datasets sit locked in static PDFs and
                spreadsheets where communities and policymakers cannot use them.
              </p>
              <button
                type="button"
                className="problem-col-cta"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate('non-profits');
                }}
              >
                Explore Civic Tech <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: REAL-WORLD WORK EXAMPLES (ASYMMETRIC 1+2 BENTO) */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-header" style={{ marginBottom: 32 }}>
            <div>
              <p className="section-kicker">Selected Work</p>
              <h2>Real systems built for clarity and resilience.</h2>
            </div>
            <p className="section-desc">
              Representative engagements across enterprise observability pipelines,
              cloud reliability, and public-interest research platforms.
            </p>
          </div>

          <div className="doors-bento">
            {ENGAGEMENT_CASES[0] && (
              <article className="door-card door-featured">
                <span className="service-cat" style={{ color: 'var(--accent-on-dark)' }}>
                  {ENGAGEMENT_CASES[0].sector} · {ENGAGEMENT_CASES[0].track}
                </span>
                <h3>{ENGAGEMENT_CASES[0].title}</h3>
                <p>{ENGAGEMENT_CASES[0].architecture}</p>
                <svg viewBox="0 0 420 84" width="100%" height="auto" fill="none" style={{ margin: '6px 0' }} role="img" aria-label="Cribl Stream filtering into Splunk ES and S3 replay">
                  <rect x="0.5" y="0.5" width="419" height="83" rx="8" fill="#0B0E14" stroke="rgba(255,255,255,0.12)" />
                  <rect x="14" y="20" width="84" height="44" rx="6" fill="#141923" stroke="#2D3748" />
                  <text x="56" y="40" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">RAW LOGS</text>
                  <text x="56" y="54" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Firewall/IAM</text>
                  <path d="M98 42 H132" stroke="#60A5FA" strokeWidth="1.8" />
                  <rect x="132" y="18" width="110" height="48" rx="6" fill="#0F4C81" stroke="#60A5FA" />
                  <text x="187" y="39" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Cribl Stream</text>
                  <text x="187" y="54" textAnchor="middle" fill="#BFDBFE" fontSize="9" fontFamily="JetBrains Mono, monospace">Mask + CIM</text>
                  <path d="M242 32 H284" stroke="#0D9488" strokeWidth="1.8" />
                  <path d="M242 54 H284" stroke="#60A5FA" strokeWidth="1.8" />
                  <rect x="284" y="14" width="120" height="26" rx="5" fill="#141923" stroke="#0D9488" />
                  <text x="344" y="31" textAnchor="middle" fill="#2DD4BF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Splunk ES (RBA)</text>
                  <rect x="284" y="46" width="120" height="26" rx="5" fill="#141923" stroke="#2D3748" />
                  <text x="344" y="63" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">S3 Cold Replay</text>
                </svg>
                <p style={{ fontSize: '0.9rem' }}>
                  <strong style={{ color: 'var(--ink-on-dark)' }}>Outcome:</strong>{' '}
                  {ENGAGEMENT_CASES[0].outcome}
                </p>
                <div className="tech-badges" style={{ paddingTop: 4 }}>
                  {ENGAGEMENT_CASES[0].stack.map((tech) => (
                    <span
                      key={tech}
                      className="tech-badge"
                      style={{
                        background: 'rgba(255,255,255,0.08)',
                        borderColor: 'var(--rule-dark)',
                        color: 'var(--ink-on-dark-muted)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ marginTop: 12, alignSelf: 'flex-start' }}
                  onClick={() => onNavigate('observability')}
                >
                  Explore Observability Practice <ArrowRight size={15} />
                </button>
              </article>
            )}

            <div className="doors-stack">
              {ENGAGEMENT_CASES.slice(1).map((item, idx) => (
                <article key={item.id} className="door-card">
                  <span className="service-cat">
                    {item.sector} · {item.track}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.outcome}</p>
                  <div className="service-ledger-foot" style={{ marginTop: 'auto' }}>
                    <div className="tech-badges" style={{ paddingTop: 0 }}>
                      {item.stack.map((tech) => (
                        <span key={tech} className="tech-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="text-link-arrow"
                      onClick={() =>
                        onNavigate(idx === 0 ? 'observability' : 'non-profits')
                      }
                    >
                      {idx === 0 ? 'Observability' : 'Civic Tech'} &rarr;
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: TWO PRACTICES + FM LABS (CONCISE INDEX LEDGER) */}
      <section className="section">
        <div className="container">
          <div className="section-header" style={{ marginBottom: 24 }}>
            <div>
              <p className="section-kicker">Practices &amp; Open Tools</p>
              <h2>Where we work.</h2>
            </div>
            <p className="section-desc">
              Explore our consulting practices or open our practitioner workbooks and
              telemetry estimator in FM Labs.
            </p>
          </div>

          <div className="ledger-list">
            <article className="ledger-row">
              <span className="ledger-index">
                <ShieldCheck size={13} style={{ display: 'inline', marginRight: 6 }} />
                01 · Observability
              </span>
              <div className="ledger-body">
                <h3>Reliability Engineering &amp; Security Observability</h3>
                <p>
                  OpenTelemetry pipelines, Cribl Stream ingest control, Dynatrace SLOs,
                  and Splunk Enterprise Security (ES) Risk-Based Alerting.
                </p>
              </div>
              <div className="ledger-action">
                <button
                  type="button"
                  className="text-link-arrow"
                  onClick={() => onNavigate('observability')}
                >
                  Open Observability &rarr;
                </button>
              </div>
            </article>

            <article className="ledger-row">
              <span className="ledger-index">
                <Layers size={13} style={{ display: 'inline', marginRight: 6 }} />
                02 · Civic Tech
              </span>
              <div className="ledger-body">
                <h3>Digital Portals, Research &amp; Knowledge Platforms</h3>
                <p>
                  For non-profits and research institutes: accessible libraries, public
                  budget/policy calculators, multilingual publishing, and lean cloud ops.
                </p>
              </div>
              <div className="ledger-action">
                <button
                  type="button"
                  className="text-link-arrow"
                  onClick={() => onNavigate('non-profits')}
                >
                  Open Civic Tech &rarr;
                </button>
              </div>
            </article>

            <article className="ledger-row">
              <span className="ledger-index">
                <BookOpen size={13} style={{ display: 'inline', marginRight: 6 }} />
                03 · FM Labs
              </span>
              <div className="ledger-body">
                <h3>Open Sizing Tools &amp; Configuration Blueprints</h3>
                <p>
                  Interactive Telemetry Ingest Estimator, OpenTelemetry YAML packs,
                  Cribl masking rules, and non-profit portal baselines.
                </p>
              </div>
              <div className="ledger-action">
                <button
                  type="button"
                  className="text-link-arrow"
                  onClick={() => onNavigate('labs')}
                >
                  Open FM Labs &rarr;
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CLOSING CONVERSATION */}
      <section className="section section-obsidian">
        <div className="container closing-cta-grid">
          <div>
            <p className="section-kicker">Start a Conversation</p>
            <h2>What are you trying to observe, secure, or build?</h2>
          </div>
          <div className="closing-cta-right">
            <p>
              Share a brief summary of your telemetry stack, security goals, or
              non-profit platform needs. We will respond with a concrete audit or
              implementation scope.
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onOpenModal('reliability')}
            >
              Work With Us <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
