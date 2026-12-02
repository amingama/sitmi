import { ShieldCheck } from 'lucide-react';

/**
 * Portal footer displaying Ministry name, current year, and portal version.
 */
export default function Footer({ portal }) {
  const currentYear = new Date().getFullYear();
  const ministry = portal?.ministry || 'Ministériu do Interior — Repúblika Demokrátika Timor-Leste';
  const version = portal?.version || '1.0.0';

  return (
    <footer className="portal-footer glass-panel">
      <div className="footer-left">
        <ShieldCheck size={16} className="footer-icon" aria-hidden="true" />
        <span>
          &copy; {currentYear} {ministry}. Direitu hotu-hotu protejidu.
        </span>
      </div>
      <div className="footer-right">
        <span className="footer-badge">Portál v{version}</span>
        <span className="footer-divider" aria-hidden="true">•</span>
        <span className="footer-env">Portál Intranet Governu</span>
      </div>
    </footer>
  );
}
