import { ArrowRight, BookOpen, FileText, Globe, HeartHandshake, PenTool, Shield } from 'lucide-react';
import {
  ENGAGEMENT_CASES,
  ENGAGEMENT_MODELS,
  NONPROFIT_EXAMPLES,
  NONPROFIT_FAQS,
  SERVICE_OFFERINGS,
  type ServiceTrack,
} from '../data/fmCatalog';

interface NonProfitsPageProps {
  onOpenModal: (track: ServiceTrack) => void;
}

export function NonProfitsPage({ onOpenModal }: NonProfitsPageProps) {
  const nonprofitServices = SERVICE_OFFERINGS.filter(
    (item) => item.track === 'nonprofit',
  );
  const nonprofitCase = ENGAGEMENT_CASES.find(
    (c) => c.id === 'nonprofit-research-portal',
  );
  const nonprofitModel = ENGAGEMENT_MODELS.find(
    (m) => m.id === 'nonprofit-advisory',
  );

  return (
    <>
      {/* PAGE HERO */}
      <section className="hero">
        <div className="container hero-grid" data-enter>
          <div>
            <div className="eyebrow-pill">
              <HeartHandshake size={14} />
              <span>Civic Tech · Non-Profits, Research &amp; Public-Interest Platforms</span>
            </div>
            <h1>Civic Tech Portals &amp; Research Platforms for Non-Profits.</h1>
            <p className="hero-sub">
              We help non-profits, think tanks, foundations, and research institutes turn
              complex research and public data into accessible digital portals, interactive
              tools, and maintainable publishing systems.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onOpenModal('nonprofit')}
              >
                Discuss a Civic Tech Project <ArrowRight size={16} />
              </button>
              <a href="#np-capabilities" className="btn-ghost">
                Explore Platform Capabilities
              </a>
            </div>
          </div>

          <aside className="topology-panel" aria-label="Civic Knowledge Portal Schematic">
            <svg viewBox="0 0 460 280" width="100%" height="auto" fill="none" role="img" aria-label="Structured civic research portal and interactive data explorer illustration">
              <rect x="1" y="1" width="458" height="278" rx="10" fill="#FAFAF8" stroke="#E4E2DC" />
              {/* Left editorial document */}
              <rect x="24" y="28" width="196" height="224" rx="8" fill="#FFFFFF" stroke="#CBC8BF" />
              <rect x="42" y="48" width="64" height="8" rx="4" fill="#0F4C81" />
              <rect x="42" y="68" width="150" height="12" rx="4" fill="#0B0E14" />
              <rect x="42" y="88" width="120" height="12" rx="4" fill="#0B0E14" />
              <rect x="42" y="116" width="156" height="6" rx="3" fill="#CBD5E1" />
              <rect x="42" y="130" width="144" height="6" rx="3" fill="#CBD5E1" />
              <rect x="42" y="144" width="152" height="6" rx="3" fill="#CBD5E1" />
              {/* Bilingual / Citation tags */}
              <rect x="42" y="174" width="68" height="22" rx="5" fill="#F2F1EC" stroke="#E4E2DC" />
              <text x="76" y="189" textAnchor="middle" fill="#0F4C81" fontSize="9.5" fontFamily="JetBrains Mono, monospace">EN / TE</text>
              <rect x="118" y="174" width="80" height="22" rx="5" fill="#F2F1EC" stroke="#E4E2DC" />
              <text x="158" y="189" textAnchor="middle" fill="#3F4654" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CITATIONS</text>
              <rect x="42" y="210" width="156" height="22" rx="5" fill="#0B0E14" />
              <text x="120" y="225" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Searchable Knowledge Base</text>

              {/* Right interactive data explorer */}
              <rect x="240" y="28" width="196" height="106" rx="8" fill="#FFFFFF" stroke="#CBC8BF" />
              <text x="256" y="50" fill="#0F4C81" fontSize="10" fontFamily="JetBrains Mono, monospace">PUBLIC DATA EXPLORER</text>
              <rect x="258" y="92" width="24" height="26" rx="3" fill="#CBD5E1" />
              <rect x="292" y="76" width="24" height="42" rx="3" fill="#0F4C81" />
              <rect x="326" y="64" width="24" height="54" rx="3" fill="#0D9488" />
              <rect x="360" y="82" width="24" height="36" rx="3" fill="#60A5FA" />
              <rect x="394" y="70" width="24" height="48" rx="3" fill="#0F4C81" />

              {/* Bottom security & CI/CD card */}
              <rect x="240" y="148" width="196" height="104" rx="8" fill="#0B0E14" />
              <text x="258" y="174" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono, monospace">INFRASTRUCTURE BASELINE</text>
              <text x="258" y="198" fill="#F8FAFC" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Zero Vendor Lock-In</text>
              <text x="258" y="218" fill="#94A3B8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">DNSSEC · SSO · CI/CD</text>
              <circle cx="410" cy="170" r="5" fill="#0D9488" />
            </svg>
          </aside>
        </div>
      </section>

      {/* CORE NON-PROFIT CAPABILITIES */}
      <section id="np-capabilities" className="section section-surface">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">What We Build</p>
              <h2>Turning Research Into Public Clarity</h2>
            </div>
            <p className="section-desc">
              Purpose-built digital infrastructure so mission-driven organizations spend
              less time wrestling with brittle websites and more time advancing their cause.
            </p>
          </div>

          <div className="problem-split-grid">
            <article className="card-elevated">
              <svg viewBox="0 0 380 64" width="100%" height="auto" fill="none" style={{ marginBottom: 14 }} role="img" aria-label="Searchable knowledge base layout">
                <rect x="0.5" y="0.5" width="379" height="63" rx="8" fill="#FAFAF8" stroke="#E4E2DC" />
                <rect x="14" y="16" width="144" height="10" rx="4" fill="#0F4C81" />
                <rect x="14" y="36" width="212" height="8" rx="4" fill="#CBD5E1" />
                <rect x="266" y="18" width="98" height="28" rx="6" fill="#0B0E14" />
                <text x="315" y="36" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="JetBrains Mono, monospace">SEARCH INDEX</text>
              </svg>
              <span className="label-tag">
                <Globe size={13} style={{ display: 'inline', marginRight: 6 }} />
                Digital Portals &amp; Knowledge Bases
              </span>
              <h3>Accessible Research &amp; Publishing Platforms</h3>
              <p style={{ marginTop: 8 }}>
                Structured, fast-loading websites and knowledge repositories where
                policymakers, journalists, and citizens can search, cite, and read
                reports effortlessly on any device.
              </p>
            </article>

            <article className="card-elevated">
              <svg viewBox="0 0 380 64" width="100%" height="auto" fill="none" style={{ marginBottom: 14 }} role="img" aria-label="Interactive public data explorer bars">
                <rect x="0.5" y="0.5" width="379" height="63" rx="8" fill="#FAFAF8" stroke="#E4E2DC" />
                <rect x="18" y="32" width="22" height="18" rx="3" fill="#CBD5E1" />
                <rect x="48" y="22" width="22" height="28" rx="3" fill="#0F4C81" />
                <rect x="78" y="14" width="22" height="36" rx="3" fill="#0D9488" />
                <rect x="108" y="26" width="22" height="24" rx="3" fill="#60A5FA" />
                <text x="154" y="36" fill="#0B0E14" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Budgets, Datasets &amp; Calculators</text>
              </svg>
              <span className="label-tag">
                <BookOpen size={13} style={{ display: 'inline', marginRight: 6 }} />
                Data &amp; Intelligence
              </span>
              <h3>Interactive Explorers, Budget Analysis &amp; Datasets</h3>
              <p style={{ marginTop: 8 }}>
                Clean fragmented public and regulatory data into decision-ready datasets,
                budget and expenditure analysis, sector maps, and verifiable public
                calculators.
              </p>
            </article>

            <article className="card-elevated">
              <svg viewBox="0 0 380 64" width="100%" height="auto" fill="none" style={{ marginBottom: 14 }} role="img" aria-label="Policy research and evidence synthesis flow">
                <rect x="0.5" y="0.5" width="379" height="63" rx="8" fill="#FAFAF8" stroke="#E4E2DC" />
                <rect x="14" y="16" width="96" height="32" rx="6" fill="#FFFFFF" stroke="#CBC8BF" />
                <text x="62" y="36" textAnchor="middle" fill="#0F4C81" fontSize="9.5" fontFamily="JetBrains Mono, monospace">EVIDENCE</text>
                <path d="M110 32 H136" stroke="#0F4C81" strokeWidth="1.5" />
                <rect x="136" y="16" width="104" height="32" rx="6" fill="#0F4C81" />
                <text x="188" y="36" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="JetBrains Mono, monospace">SYNTHESIS</text>
                <path d="M240 32 H266" stroke="#0D9488" strokeWidth="1.5" />
                <rect x="266" y="16" width="98" height="32" rx="6" fill="#0D9488" />
                <text x="315" y="36" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="JetBrains Mono, monospace">POLICY BRIEF</text>
              </svg>
              <span className="label-tag">
                <FileText size={13} style={{ display: 'inline', marginRight: 6 }} />
                Research &amp; Policy Analysis
              </span>
              <h3>Policy Briefs, Regulatory &amp; Evidence Reviews</h3>
              <p style={{ marginTop: 8 }}>
                Commissioned research on public policy, regulation, governance, and
                sector studies—turning complex legislative and empirical material into
                rigorous, citable briefs.
              </p>
            </article>

            <article className="card-elevated">
              <svg viewBox="0 0 380 64" width="100%" height="auto" fill="none" style={{ marginBottom: 14 }} role="img" aria-label="Multilingual editorial and translation workflow">
                <rect x="0.5" y="0.5" width="379" height="63" rx="8" fill="#FAFAF8" stroke="#E4E2DC" />
                <rect x="14" y="16" width="66" height="32" rx="6" fill="#FFFFFF" stroke="#CBC8BF" />
                <text x="47" y="36" textAnchor="middle" fill="#0F4C81" fontSize="10.5" fontFamily="JetBrains Mono, monospace">EN</text>
                <path d="M88 32 H114" stroke="#0F4C81" strokeWidth="1.5" />
                <rect x="122" y="16" width="84" height="32" rx="6" fill="#0F4C81" />
                <text x="164" y="36" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">REGIONAL</text>
                <text x="224" y="36" fill="#3F4654" fontSize="10" fontFamily="JetBrains Mono, monospace">Concept-First Edits</text>
              </svg>
              <span className="label-tag">
                <HeartHandshake size={13} style={{ display: 'inline', marginRight: 6 }} />
                Publishing &amp; Translation
              </span>
              <h3>Concept-First Multilingual Publishing</h3>
              <p style={{ marginTop: 8 }}>
                Context-aware regional-language translation, editing, localization, and
                report or book production—covering rights coordination, typesetting,
                and structured citation metadata.
              </p>
            </article>

            <article className="card-elevated">
              <svg viewBox="0 0 380 64" width="100%" height="auto" fill="none" style={{ marginBottom: 14 }} role="img" aria-label="Research-led editorial content and explainers">
                <rect x="0.5" y="0.5" width="379" height="63" rx="8" fill="#FAFAF8" stroke="#E4E2DC" />
                <rect x="14" y="16" width="94" height="32" rx="6" fill="#FFFFFF" stroke="#CBC8BF" />
                <text x="61" y="36" textAnchor="middle" fill="#0B0E14" fontSize="9.5" fontFamily="JetBrains Mono, monospace">EXPLAINERS</text>
                <rect x="120" y="16" width="96" height="32" rx="6" fill="#FFFFFF" stroke="#CBC8BF" />
                <text x="168" y="36" textAnchor="middle" fill="#0F4C81" fontSize="9.5" fontFamily="JetBrains Mono, monospace">WEB COPY</text>
                <rect x="228" y="16" width="136" height="32" rx="6" fill="#0B0E14" />
                <text x="296" y="36" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="JetBrains Mono, monospace">EDITORIAL STRATEGY</text>
              </svg>
              <span className="label-tag">
                <PenTool size={13} style={{ display: 'inline', marginRight: 6 }} />
                Content &amp; Communications
              </span>
              <h3>Research-Led Explainers &amp; Institutional Content</h3>
              <p style={{ marginTop: 8 }}>
                Clear articles, policy explainers, institutional website content, and
                presentations that make technical and economic arguments accessible to
                the public.
              </p>
            </article>

            <article className="card-elevated">
              <svg viewBox="0 0 380 64" width="100%" height="auto" fill="none" style={{ marginBottom: 14 }} role="img" aria-label="CI/CD and security baseline">
                <rect x="0.5" y="0.5" width="379" height="63" rx="8" fill="#FAFAF8" stroke="#E4E2DC" />
                <rect x="14" y="16" width="84" height="32" rx="6" fill="#FFFFFF" stroke="#CBC8BF" />
                <text x="56" y="36" textAnchor="middle" fill="#0F4C81" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CI/CD</text>
                <path d="M98 32 H126" stroke="#0D9488" strokeWidth="1.5" />
                <rect x="126" y="16" width="104" height="32" rx="6" fill="#0F4C81" />
                <text x="178" y="36" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="JetBrains Mono, monospace">EDGE / CDN</text>
                <text x="248" y="36" fill="#0D9488" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">DNSSEC · SSO</text>
              </svg>
              <span className="label-tag">
                <Shield size={13} style={{ display: 'inline', marginRight: 6 }} />
                Lean Cloud &amp; Security Baselines
              </span>
              <h3>Low-Overhead Operations &amp; Governance</h3>
              <p style={{ marginTop: 8 }}>
                GitHub Actions CI/CD, cloud credit optimization, DNSSEC, SSO, automated
                backups, and lightweight uptime monitoring—without full-time DevOps
                overhead.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* SOLUTIONS & 4-STAGE RESEARCH WORKFLOW */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Non-Profit Solutions</p>
              <h2>Scoped Services &amp; Delivery Model</h2>
            </div>
          </div>

          <div className="service-ledger">
            {nonprofitServices.map((service) => (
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
                      {service.deliverables.map((del) => (
                        <span key={del} className="tech-badge">
                          {del}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="text-link-arrow"
                      onClick={() => onOpenModal('nonprofit')}
                    >
                      Scope this &rarr;
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="outcomes-band" style={{ marginTop: 32 }}>
            {NONPROFIT_EXAMPLES.map((ex) => (
              <div key={ex.title} className="outcome-tile">
                <span className="service-cat">Example Deliverable</span>
                <h4>{ex.title}</h4>
                <p style={{ fontSize: '0.86rem' }}>{ex.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE PROFILE & ENGAGEMENT TRACK */}
      <section className="section section-surface">
        <div className="container problem-split-grid">
          {nonprofitCase && (
            <article className="case-card">
              <span className="case-sector">
                {nonprofitCase.sector} · {nonprofitCase.track}
              </span>
              <h3>{nonprofitCase.title}</h3>
              <div className="case-block">
                <strong>Challenge:</strong> {nonprofitCase.challenge}
              </div>
              <div className="case-block">
                <strong>Architecture:</strong> {nonprofitCase.architecture}
              </div>
              <div className="case-block">
                <strong>Outcome:</strong> {nonprofitCase.outcome}
              </div>
              <div className="tech-badges">
                {nonprofitCase.stack.map((s) => (
                  <span key={s} className="tech-badge">
                    {s}
                  </span>
                ))}
              </div>
            </article>
          )}

          {nonprofitModel && (
            <article className="case-card">
              <span className="case-sector">{nonprofitModel.badge}</span>
              <h3>{nonprofitModel.title}</h3>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                {nonprofitModel.subtitle}
              </p>
              <div className="case-block">
                <strong>Best for:</strong> {nonprofitModel.idealFor}
              </div>
              <ul className="deliverables-list">
                {nonprofitModel.includes.map((inc) => (
                  <li key={inc}>{inc}</li>
                ))}
              </ul>
              <button
                type="button"
                className="btn-primary"
                style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
                onClick={() => onOpenModal('nonprofit')}
              >
                Request Non-Profit Scoping <ArrowRight size={15} />
              </button>
            </article>
          )}
        </div>
      </section>

      {/* NON-PROFIT FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Non-Profit FAQ</p>
              <h2>Grants, Ownership &amp; Maintenance</h2>
            </div>
          </div>
          <div className="faq-list">
            {NONPROFIT_FAQS.map((faq) => (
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
            <h2>What research, portal, or civic tool are you ready to launch?</h2>
          </div>
          <div className="closing-cta-right">
            <p>
              Tell us about your organization’s mission, dataset, or publishing goals.
              We will respond with a fixed-milestone scope aligned to your team’s
              capacity and grant timeline.
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onOpenModal('nonprofit')}
            >
              Scope a Non-Profit Project <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
