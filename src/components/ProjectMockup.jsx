export default function ProjectMockup({ project }) {
  const { mockupType, accent, image, title, slug } = project;

  if (image) {
    return (
      <div className="framed-shot-stage" style={{ '--shot-accent': accent }}>
        <div className="framed-shot-grid" aria-hidden="true" />
        <div className="framed-shot-glow" aria-hidden="true" />
        <div className="framed-shot-browser">
          <div className="framed-shot-chrome" aria-hidden="true">
            <div className="mockup-dots">
              <span />
              <span />
              <span />
            </div>
            <span className="framed-shot-url">{slug}.app</span>
            <span className="framed-shot-live">● LIVE UI</span>
          </div>
          <div className="framed-shot-viewport">
            <img
              src={image}
              alt={title}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="framed-shot-img"
            />
          </div>
        </div>
        <div className="framed-shot-floating-tag" aria-hidden="true">
          <span className="framed-shot-tag-dot" />
          <span>{project.techStack?.slice(0, 3).join(' · ')}</span>
        </div>
      </div>
    );
  }

  if (mockupType === 'trace') {
    return (
      <div className="mockup-shell mockup-shell--trace" style={{ '--mockup-accent': accent }}>
        <div className="mockup-topbar">
          <div className="mockup-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mockup-badge-title">TRACE // RISK ENGINE v2.4</span>
          <span className="mockup-status-pill mockup-status-pill--live">LIVE STREAM</span>
        </div>

        <div className="mockup-trace-grid">
          <div className="mockup-panel">
            <span className="mockup-kicker">RISK SCORE INDEX</span>
            <div className="mockup-metric-row">
              <strong className="mockup-metric-lg">94.2%</strong>
              <span className="mockup-delta mockup-delta--good">+2.1% Safe</span>
            </div>
            <div className="mockup-sparkline" aria-hidden="true">
              <span style={{ height: '38%' }} />
              <span style={{ height: '56%' }} />
              <span style={{ height: '44%' }} />
              <span style={{ height: '72%' }} />
              <span style={{ height: '65%' }} />
              <span style={{ height: '90%' }} className="is-hot" />
              <span style={{ height: '50%' }} />
              <span style={{ height: '42%' }} />
              <span style={{ height: '60%' }} />
            </div>
          </div>

          <div className="mockup-panel">
            <span className="mockup-kicker">FLAGGED TRANSACTIONS</span>
            <div className="mockup-list">
              <div className="mockup-list-row">
                <span>TXN-8841 · Velocity Spike</span>
                <span className="mockup-pill mockup-pill--danger">HIGH · 0.91</span>
              </div>
              <div className="mockup-list-row">
                <span>TXN-8839 · Geo Mismatch</span>
                <span className="mockup-pill mockup-pill--warn">MED · 0.64</span>
              </div>
              <div className="mockup-list-row">
                <span>TXN-8835 · Verified Device</span>
                <span className="mockup-pill mockup-pill--ok">LOW · 0.08</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mockupType === 'medistock') {
    return (
      <div className="mockup-shell mockup-shell--medistock" style={{ '--mockup-accent': accent }}>
        <div className="mockup-topbar">
          <div className="mockup-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mockup-badge-title">MEDISTOCK // INVENTORY</span>
          <span className="mockup-status-pill">FEFO ACTIVE</span>
        </div>

        <div className="mockup-kpi-strip">
          <div className="mockup-mini-card">
            <span className="mockup-kicker">ACTIVE SKUS</span>
            <strong>1,248</strong>
          </div>
          <div className="mockup-mini-card">
            <span className="mockup-kicker">EXPIRING &lt; 30D</span>
            <strong style={{ color: '#ffd98e' }}>14</strong>
          </div>
          <div className="mockup-mini-card">
            <span className="mockup-kicker">LOW STOCK</span>
            <strong style={{ color: '#ff8e8e' }}>06</strong>
          </div>
        </div>

        <div className="mockup-panel" style={{ marginTop: '10px' }}>
          <div className="mockup-list">
            <div className="mockup-list-row">
              <span>Amoxicillin 500mg · B-402</span>
              <span className="mockup-pill mockup-pill--ok">420 Units</span>
            </div>
            <div className="mockup-list-row">
              <span>Insulin Glargine · B-119</span>
              <span className="mockup-pill mockup-pill--warn">Exp 18d</span>
            </div>
            <div className="mockup-list-row">
              <span>Paracetamol 650mg · B-880</span>
              <span className="mockup-pill mockup-pill--danger">Reorder</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mockupType === 'agriyield') {
    return (
      <div className="mockup-shell mockup-shell--agriyield" style={{ '--mockup-accent': accent }}>
        <div className="mockup-topbar">
          <div className="mockup-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mockup-badge-title">AGRIYIELD // FIELD ANALYTICS</span>
          <span className="mockup-status-pill mockup-status-pill--live">ZONE A-04</span>
        </div>

        <div className="mockup-trace-grid">
          <div className="mockup-panel">
            <span className="mockup-kicker">PROJECTED YIELD</span>
            <div className="mockup-metric-row">
              <strong className="mockup-metric-lg">4.8 t/ha</strong>
              <span className="mockup-delta mockup-delta--good">+18.4%</span>
            </div>
            <div className="mockup-progress-group">
              <div className="mockup-progress-item">
                <span>Soil Moisture</span>
                <div className="mockup-bar"><i style={{ width: '74%', background: accent }} /></div>
              </div>
              <div className="mockup-progress-item">
                <span>NDVI Health</span>
                <div className="mockup-bar"><i style={{ width: '86%', background: accent }} /></div>
              </div>
            </div>
          </div>

          <div className="mockup-panel">
            <span className="mockup-kicker">SENSOR TELEMETRY</span>
            <div className="mockup-list">
              <div className="mockup-list-row">
                <span>Soil pH</span>
                <span className="mockup-pill mockup-pill--ok">6.5 Optimal</span>
              </div>
              <div className="mockup-list-row">
                <span>Nitrogen (N)</span>
                <span className="mockup-pill">142 kg/ha</span>
              </div>
              <div className="mockup-list-row">
                <span>Irrigation</span>
                <span className="mockup-pill mockup-pill--warn">Scheduled 06:00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mockupType === 'pulsedocs') {
    return (
      <div className="mockup-shell" style={{ '--mockup-accent': accent }}>
        <div className="mockup-topbar">
          <div className="mockup-dots"><span /><span /><span /></div>
          <span className="mockup-badge-title">PULSEDOCS // WORKSPACE</span>
          <span className="mockup-status-pill">3 EDITORS</span>
        </div>
        <div className="mockup-panel" style={{ flex: 1, justifyContent: 'space-between' }}>
          <div className="mockup-list">
            <div className="mockup-list-row">
              <span style={{ color: '#fff', fontWeight: 600 }}># System Architecture RFC</span>
              <span className="mockup-pill mockup-pill--ok">Synced</span>
            </div>
            <div className="mockup-list-row">
              <span>• Eventual consistency via CRDT deltas</span>
            </div>
            <div className="mockup-list-row">
              <span>• Cmd+K quick switcher &amp; outline tree</span>
            </div>
          </div>
          <div className="mockup-code-line">
            <span>const sync = createChannel(&apos;rfc-04&apos;);</span>
          </div>
        </div>
      </div>
    );
  }

  if (mockupType === 'edgegate') {
    return (
      <div className="mockup-shell" style={{ '--mockup-accent': accent }}>
        <div className="mockup-topbar">
          <div className="mockup-dots"><span /><span /><span /></div>
          <span className="mockup-badge-title">EDGEGATE // PROXY</span>
          <span className="mockup-status-pill mockup-status-pill--live">99.98% UP</span>
        </div>
        <div className="mockup-kpi-strip">
          <div className="mockup-mini-card">
            <span className="mockup-kicker">P95 LATENCY</span>
            <strong>14ms</strong>
          </div>
          <div className="mockup-mini-card">
            <span className="mockup-kicker">REQ / SEC</span>
            <strong>4.2k</strong>
          </div>
          <div className="mockup-mini-card">
            <span className="mockup-kicker">THROTTLED</span>
            <strong style={{ color: accent }}>0.4%</strong>
          </div>
        </div>
        <div className="mockup-panel" style={{ marginTop: '10px' }}>
          <div className="mockup-list">
            <div className="mockup-list-row">
              <span>/api/v1/payments · 100 rpm</span>
              <span className="mockup-pill mockup-pill--ok">200 OK</span>
            </div>
            <div className="mockup-list-row">
              <span>/api/v1/auth · 20 rpm</span>
              <span className="mockup-pill mockup-pill--warn">429 Guard</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mockupType === 'campusos') {
    return (
      <div className="mockup-shell" style={{ '--mockup-accent': accent }}>
        <div className="mockup-topbar">
          <div className="mockup-dots"><span /><span /><span /></div>
          <span className="mockup-badge-title">ANUGOONJ // CULTURAL FEST</span>
          <span className="mockup-status-pill mockup-status-pill--live">ANUGOONJ.COM</span>
        </div>
        <div className="mockup-panel" style={{ flex: 1 }}>
          <span className="mockup-kicker">CONTRIBUTED MODULES &amp; PAGES</span>
          <div className="mockup-list" style={{ marginTop: '8px' }}>
            <div className="mockup-list-row">
              <span>Main Stage &amp; Event Schedule</span>
              <span className="mockup-pill mockup-pill--ok">Responsive</span>
            </div>
            <div className="mockup-list-row">
              <span>Figma UI to Modular Components</span>
              <span className="mockup-pill">HTML5 · CSS3</span>
            </div>
            <div className="mockup-list-row">
              <span>Cross-Browser &amp; Accessible Layout</span>
              <span className="mockup-pill mockup-pill--warn">Live</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mockup-shell" style={{ '--mockup-accent': accent }}>
      <div className="mockup-topbar">
        <div className="mockup-dots"><span /><span /><span /></div>
        <span className="mockup-badge-title">AETHERUI // DESIGN SYSTEM</span>
        <span className="mockup-status-pill">WAI-ARIA</span>
      </div>
      <div className="mockup-panel" style={{ flex: 1, justifyContent: 'space-between' }}>
        <div className="mockup-ui-tokens">
          <span className="mockup-token-chip" style={{ borderColor: accent, color: accent }}>Button</span>
          <span className="mockup-token-chip">Dialog</span>
          <span className="mockup-token-chip">Combobox</span>
          <span className="mockup-token-chip">Tabs</span>
        </div>
        <div className="mockup-list">
          <div className="mockup-list-row">
            <span>Focus Trap &amp; Roving Tabindex</span>
            <span className="mockup-pill mockup-pill--ok">Tested</span>
          </div>
          <div className="mockup-list-row">
            <span>Bundle Size (ESM Tree-shaken)</span>
            <span className="mockup-pill">4.1 kB</span>
          </div>
        </div>
      </div>
    </div>
  );
}
