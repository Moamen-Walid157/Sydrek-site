const statuses = ["Initialising core", "Wiring systems", "Calibrating signal", "Ready"];

export function BootScreen() {
  return (
    <div id="boot" className="boot" role="status" aria-live="polite" aria-label="Loading Sydrek">
      <div className="boot-stars" aria-hidden />
      <div className="boot-stars is-far" aria-hidden />
      <div className="boot-grid" aria-hidden />
      <div className="boot-horizon" aria-hidden>
        <span className="boot-horizon-glow" />
        <span className="boot-horizon-arc" />
      </div>

      <div className="boot-hud" aria-hidden>
        <span className="is-tl">Sydrek / Systems studio</span>
        <span className="is-tr">
          <i />
          Online
        </span>
        <span className="is-bl">Websites · CRM · ERP · Apps</span>
        <span className="is-br">© {new Date().getFullYear()}</span>
      </div>

      <div className="boot-stage">
        <div className="boot-emblem">
          <span className="boot-halo" aria-hidden />
          <span className="boot-orbit" aria-hidden>
            <span />
          </span>
          <span className="boot-orbit is-second" aria-hidden>
            <span />
          </span>
          <span className="boot-floor" aria-hidden />
          <div className="boot-mark">
            <img src="/brand/symbol.svg" alt="" width={460} height={284} className="boot-piece is-left" />
            <img src="/brand/symbol.svg" alt="" width={460} height={284} className="boot-piece is-core" />
            <img src="/brand/symbol.svg" alt="" width={460} height={284} className="boot-piece is-right" />
            <span className="boot-sheen" aria-hidden />
          </div>
        </div>
        <p className="boot-word" aria-hidden>
          sydre<span className="boot-k">k</span>
        </p>
        <p className="boot-kicker">Software · AI · Automation</p>

        <div className="boot-meter" aria-hidden>
          <div className="boot-meter-row">
            <span className="boot-status">
              <span>
                {statuses.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </span>
            </span>
            <span className="boot-count" />
          </div>
          <span className="boot-bar">
            <span />
            <i />
          </span>
        </div>
      </div>
    </div>
  );
}
