import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { TRACK_METADATA, type ServiceTrack } from './data/fmCatalog';
import { FmLabsPage } from './pages/FmLabsPage';
import { HomePage, type PageRoute } from './pages/HomePage';
import { NonProfitsPage } from './pages/NonProfitsPage';
import { ObservabilityPage } from './pages/ObservabilityPage';

const PAGE_META: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'Frontier Moonshots — Turning complex ideas and data into clarity, knowledge, and impact.',
    description:
      'Frontier Moonshots delivers reliability and security observability for technical enterprises, and civic tech portals, data research, and knowledge platforms for mission-driven non-profits.',
  },
  observability: {
    title: 'Observability Engineering — Frontier Moonshots',
    description:
      'Vendor-neutral telemetry pipelines, SLO governance, Risk-Based Alerting, and ingest cost control across OpenTelemetry, Cribl Stream, Splunk, and Dynatrace.',
  },
  'non-profits': {
    title: 'Civic Tech & Non-Profit Platforms — Frontier Moonshots',
    description:
      'Civic tech portals, interactive policy and budget calculators, multilingual publishing, and lean cloud operations for non-profits and research institutes.',
  },
  labs: {
    title: 'FM Labs — Open Sizing Tools & Blueprints | Frontier Moonshots',
    description:
      'Interactive Telemetry Ingest Estimator, OpenTelemetry YAML packs, Cribl masking blueprints, and civic tech baseline architectures.',
  },
};

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'observability') return 'observability';
  if (hash === 'non-profits' || hash === 'nonprofits' || hash === 'civic-tech') {
    return 'non-profits';
  }
  if (hash === 'labs' || hash === 'fm-labs') return 'labs';
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [inquiryTrack, setInquiryTrack] = useState<ServiceTrack>('reliability');

  useEffect(() => {
    const meta = PAGE_META[route];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
  }, [route]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      setMobileOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const navigateTo = (target: PageRoute) => {
    setMobileOpen(false);
    const nextHash =
      target === 'home'
        ? '#/'
        : target === 'non-profits'
          ? '#/civic-tech'
          : `#/${target}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openModalFor = (track: ServiceTrack) => {
    setInquiryTrack(track);
    setSubmitted(false);
    setSending(false);
    setSubmitError(null);
    setModalOpen(true);
  };

  return (
    <div id="top">
      {/* HEADER */}
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#/"
            className="brand-lockup"
            aria-label="Frontier Moonshots LLC"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
          >
            <span className="brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M4 17L10 7L14.5 13.5L20 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="20" cy="6" r="2.2" fill="#60A5FA" />
              </svg>
            </span>
            <span className="brand-text">
              <strong>Frontier Moonshots</strong>
              <span>DATA · SYSTEMS · CLARITY</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <button
              type="button"
              className={`nav-btn ${route === 'home' ? 'is-active' : ''}`}
              onClick={() => navigateTo('home')}
            >
              Home
            </button>
            <button
              type="button"
              className={`nav-btn ${route === 'observability' ? 'is-active' : ''}`}
              onClick={() => navigateTo('observability')}
            >
              Observability
            </button>
            <button
              type="button"
              className={`nav-btn ${route === 'non-profits' ? 'is-active' : ''}`}
              onClick={() => navigateTo('non-profits')}
            >
              Civic Tech
            </button>
            <button
              type="button"
              className={`nav-btn ${route === 'labs' ? 'is-active' : ''}`}
              onClick={() => navigateTo('labs')}
            >
              FM Labs
            </button>
          </nav>

          <button
            type="button"
            className="header-cta"
            onClick={() =>
              openModalFor(
                route === 'non-profits'
                  ? 'nonprofit'
                  : route === 'labs'
                    ? 'resources'
                    : 'reliability',
              )
            }
          >
            Work With Us <ArrowRight size={15} />
          </button>

          <div className="mobile-menu-wrap">
            <button
              type="button"
              className="mobile-toggle"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? 'Close' : 'Menu'}
            </button>
            {mobileOpen && (
              <div className="mobile-drawer" role="menu">
                <button
                  type="button"
                  className={route === 'home' ? 'is-active' : ''}
                  onClick={() => navigateTo('home')}
                >
                  Home
                </button>
                <button
                  type="button"
                  className={route === 'observability' ? 'is-active' : ''}
                  onClick={() => navigateTo('observability')}
                >
                  Observability
                </button>
                <button
                  type="button"
                  className={route === 'non-profits' ? 'is-active' : ''}
                  onClick={() => navigateTo('non-profits')}
                >
                  Civic Tech
                </button>
                <button
                  type="button"
                  className={route === 'labs' ? 'is-active' : ''}
                  onClick={() => navigateTo('labs')}
                >
                  FM Labs
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openModalFor('reliability');
                  }}
                >
                  Work With Us &rarr;
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main>
        {route === 'home' && (
          <HomePage onNavigate={navigateTo} onOpenModal={openModalFor} />
        )}
        {route === 'observability' && (
          <ObservabilityPage onOpenModal={openModalFor} />
        )}
        {route === 'non-profits' && (
          <NonProfitsPage onOpenModal={openModalFor} />
        )}
        {route === 'labs' && <FmLabsPage onOpenModal={openModalFor} />}
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="brand-lockup">
            <span className="brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M4 17L10 7L14.5 13.5L20 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="20" cy="6" r="2.2" fill="#60A5FA" />
              </svg>
            </span>
            <span className="brand-text">
              <strong>Frontier Moonshots</strong>
              <span>DATA · SYSTEMS · CLARITY</span>
            </span>
          </div>

          <div className="footer-nav">
            <button type="button" onClick={() => navigateTo('home')}>
              Home
            </button>
            <button type="button" onClick={() => navigateTo('observability')}>
              Observability
            </button>
            <button type="button" onClick={() => navigateTo('non-profits')}>
              Civic Tech
            </button>
            <button type="button" onClick={() => navigateTo('labs')}>
              FM Labs
            </button>
          </div>

          <div className="footer-meta">
            <a href="mailto:frontiermoonshots@gmail.com">frontiermoonshots@gmail.com</a> · &copy;{' '}
            {new Date().getFullYear()} Frontier Moonshots LLC, USA
          </div>
        </div>
      </footer>

      {/* DISCOVERY / SCOPING MODAL */}
      {modalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="modal-card">
            <div className="modal-head">
              <h3 id="modal-title">Work With Us</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            {submitted ? (
              <div style={{ display: 'grid', gap: 14 }}>
                <p style={{ color: 'var(--accent-teal)', fontWeight: 600 }}>
                  Inquiry sent to Frontier Moonshots ({TRACK_METADATA[inquiryTrack].label}).
                </p>
                <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                  Thank you—your project details have been delivered to{' '}
                  <strong>frontiermoonshots@gmail.com</strong>. We typically respond
                  within 1 business day.
                </p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setModalOpen(false)}
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                className="form-grid"
                onSubmit={async (e) => {
                  e.preventDefault();
                  setSending(true);
                  setSubmitError(null);
                  const data = new FormData(e.currentTarget);
                  const org = String(data.get('organization') || 'New Inquiry');
                  const payload = {
                    _subject: `[Frontier Moonshots] Project Inquiry — ${org}`,
                    _replyto: String(data.get('email') || ''),
                    _template: 'table',
                    name: String(data.get('name') || ''),
                    email: String(data.get('email') || ''),
                    organization: org,
                    organization_type: String(data.get('orgType') || ''),
                    primary_area: TRACK_METADATA[inquiryTrack].label,
                    timeline: String(data.get('timeline') || ''),
                    current_stack: String(data.get('stack') || 'N/A'),
                    goals_and_context: String(data.get('notes') || ''),
                  };
                  try {
                    const res = await fetch(
                      'https://formsubmit.co/ajax/frontiermoonshots@gmail.com',
                      {
                        method: 'POST',
                        headers: {
                          'Content-Type': 'application/json',
                          Accept: 'application/json',
                        },
                        body: JSON.stringify(payload),
                      },
                    );
                    if (!res.ok) throw new Error('Request failed');
                    setSubmitted(true);
                  } catch {
                    setSubmitError(
                      'Could not send automatically right now. Please try again or email frontiermoonshots@gmail.com directly.',
                    );
                  } finally {
                    setSending(false);
                  }
                }}
              >
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="fm-name">Your Name</label>
                    <input
                      id="fm-name"
                      name="name"
                      type="text"
                      required
                      maxLength={120}
                      autoComplete="name"
                      placeholder="Alex Rivera"
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="fm-email">Work Email</label>
                    <input
                      id="fm-email"
                      name="email"
                      type="email"
                      required
                      maxLength={160}
                      autoComplete="email"
                      placeholder="alex@organization.org"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="fm-org">Organization</label>
                    <input
                      id="fm-org"
                      name="organization"
                      type="text"
                      required
                      maxLength={160}
                      autoComplete="organization"
                      placeholder="Company or Non-Profit"
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="fm-org-type">Organization Type</label>
                    <select id="fm-org-type" name="orgType" defaultValue="enterprise">
                      <option value="Enterprise / Tech">Enterprise / Tech</option>
                      <option value="Non-Profit / Think Tank">Non-Profit / Think Tank</option>
                      <option value="Research / University">Research / University</option>
                      <option value="Public-Interest / Other">Public-Interest / Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="fm-track">Primary Area</label>
                    <select
                      id="fm-track"
                      name="track"
                      value={inquiryTrack}
                      onChange={(e) => setInquiryTrack(e.target.value as ServiceTrack)}
                    >
                      <option value="reliability">Observability — Reliability Engineering</option>
                      <option value="security">Observability — Security &amp; SIEM</option>
                      <option value="nonprofit">Civic Tech — Research &amp; Portals</option>
                      <option value="resources">FM Labs — Tooling &amp; Blueprints</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="fm-timeline">Engagement Timeline</label>
                    <select id="fm-timeline" name="timeline" defaultValue="Discovery & Audit (2-4 Weeks)">
                      <option value="Discovery & Audit (2-4 Weeks)">Discovery &amp; Audit (2–4 Weeks)</option>
                      <option value="Implementation Sprint (1-3 Months)">Implementation Sprint (1–3 Months)</option>
                      <option value="Ongoing Advisory / Retainer">Ongoing Advisory / Retainer</option>
                      <option value="Exploring Options">Exploring Options</option>
                    </select>
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="fm-stack">Current Stack or Platform</label>
                  <input
                    id="fm-stack"
                    name="stack"
                    type="text"
                    maxLength={240}
                    placeholder="e.g., OpenTelemetry, Cribl, Splunk, Dynatrace, or Static PDFs / CMS"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="fm-notes">Project Goals &amp; Context</label>
                  <textarea
                    id="fm-notes"
                    name="notes"
                    rows={3}
                    maxLength={2000}
                    placeholder="What challenges are you solving, and what does success look like?"
                  />
                </div>
                {submitError && (
                  <p style={{ fontSize: '0.84rem', color: '#B91C1C', fontWeight: 500 }}>
                    {submitError}
                  </p>
                )}
                <button type="submit" className="btn-primary" disabled={sending}>
                  {sending ? 'Sending Inquiry...' : 'Send Project Inquiry'}{' '}
                  <ArrowRight size={16} />
                </button>
                <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                  Or email directly at{' '}
                  <a
                    href="mailto:frontiermoonshots@gmail.com"
                    style={{ color: 'var(--accent-primary)', fontWeight: 600 }}
                  >
                    frontiermoonshots@gmail.com
                  </a>{' '}
                  — typical response within 1 business day.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
