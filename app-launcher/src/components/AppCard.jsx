import { useRef, useState } from 'react';
import { AppWindow, ArrowUpRight, ExternalLink, Lock } from 'lucide-react';
import { getAppIcon, isAppActive, resolveAppUrl, resolveAssetUrl } from '../utils/appHelpers';

/**
 * 3D Glassmorphism application launcher card.
 */
export default function AppCard({ app, openMode, onLaunch, index }) {
  const active = isAppActive(app);
  const IconComponent = getAppIcon(app.icon);
  const resolvedUrl = resolveAppUrl(app.url) || app.url;
  const cardRef = useRef(null);
  const [imgError, setImgError] = useState(false);
  const [tiltStyle, setTiltStyle] = useState({});

  const handleMouseMove = (event) => {
    if (!active || !cardRef.current) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`,
      '--glare-x': `${glareX.toFixed(1)}%`,
      '--glare-y': `${glareY.toFixed(1)}%`,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({});
  };

  const handleCardClick = () => {
    if (!active) return;
    onLaunch(app);
  };

  const handleButtonClick = (event) => {
    event.stopPropagation();
    if (!active) return;
    onLaunch(app);
  };

  return (
    <article
      ref={cardRef}
      className={`app-card glass-panel ${active ? 'is-active' : 'is-inactive'}`}
      style={{
        ...tiltStyle,
        '--card-index': index,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      data-status={active ? 'active' : 'inactive'}
    >
      <div className="card-glare" aria-hidden="true" />

      <div className="card-media">
        {!imgError && app.image ? (
          <img
            src={resolveAssetUrl(app.image)}
            alt={`${app.name} ilustrasaun 3D`}
            className="card-illustration"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="card-illustration-fallback">
            <IconComponent size={48} />
          </div>
        )}

        <div className="card-media-overlay" />

        <div className="card-top-badges">
          <div className="app-icon-badge" aria-hidden="true">
            <IconComponent size={20} />
          </div>

          <span className={`status-badge ${active ? 'status-active' : 'status-inactive'}`}>
            <span className="status-dot" />
            <span>{active ? 'ATIVU' : 'LA ATIVU'}</span>
          </span>
        </div>
      </div>

      <div className="card-body">
        <div className="card-content">
          <h2 className="app-name">{app.name}</h2>
          <p className="app-description">{app.description}</p>
        </div>

        {!active && (
          <div className="unavailable-banner" role="status">
            <Lock size={14} aria-hidden="true" />
            <span>APLIKASAUN ATUALMENTE LA DISPONÍVEL</span>
          </div>
        )}

        <div className="card-footer">
          <button
            type="button"
            className={`launch-btn ${active ? 'launch-btn-active' : 'launch-btn-disabled'}`}
            disabled={!active}
            aria-disabled={!active}
            onClick={handleButtonClick}
          >
            <span>LOKE APLIKASAUN</span>
            {active ? (
              <span className="launch-btn-icon" aria-hidden="true">
                {openMode === 'newTab' ? <ExternalLink size={16} /> : <AppWindow size={16} />}
                <ArrowUpRight size={14} className="arrow-accent" />
              </span>
            ) : (
              <Lock size={15} aria-hidden="true" />
            )}
          </button>

          <div className="card-url-hint" title={resolvedUrl}>
            <span className="url-label">
              {active
                ? openMode === 'newTab'
                  ? 'Loke iha aba foun'
                  : 'Loke iha aba hanesan'
                : 'Asesu xave tiha'}
            </span>
            <span className="url-value">{resolvedUrl}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
