import { useEffect, useState } from 'react';
import { ArrowRight, Landmark, ShieldCheck, X } from 'lucide-react';
import { resolveAssetUrl } from '../utils/appHelpers';

/**
 * Welcome dialog displayed when first entering the portal dashboard.
 */
export default function WelcomeModal({ isOpen, portal, onClose, onEnterPortal }) {
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const welcomeMessage =
    portal?.welcomeMessage ||
    'Benvindu Mai iha Sistema Digital Integradu Ministerio do Interior -SITMI';
  const ministry = portal?.ministry || 'Ministériu do Interior — Repúblika Demokrátika Timor-Leste';
  const logoSrc = resolveAssetUrl(portal?.logo || '/images/logo-mi.png');

  return (
    <div
      className="welcome-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
      onClick={onClose}
    >
      <div
        className="welcome-modal-card glass-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="welcome-close-btn"
          onClick={onClose}
          aria-label="Taka mensajen bem-vindu"
          title="Taka"
        >
          <X size={18} />
        </button>

        <div className="welcome-emblem">
          {!logoError ? (
            <img
              src={logoSrc}
              alt="Logo Ministériu"
              className="welcome-emblem-img"
              onError={() => setLogoError(true)}
            />
          ) : (
            <Landmark size={36} className="welcome-emblem-fallback" />
          )}
        </div>

        <div className="welcome-badge">
          <ShieldCheck size={14} aria-hidden="true" />
          <span>{ministry}</span>
        </div>

        <h2 id="welcome-modal-title" className="welcome-message-text">
          {welcomeMessage}
        </h2>

        <p className="welcome-subtext">
          Portál sentrál ba asesu aplikasaun dijitál sira iha ambiente Ministériu do Interior.
        </p>

        <button
          type="button"
          className="welcome-confirm-btn"
          onClick={() => (onEnterPortal ? onEnterPortal() : onClose())}
          autoFocus
        >
          <span>Tama ba Portál</span>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
