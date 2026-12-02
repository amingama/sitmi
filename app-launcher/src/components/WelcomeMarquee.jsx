import { Megaphone } from 'lucide-react';

/**
 * Continuous white marquee banner displayed inside the dashboard.
 */
export default function WelcomeMarquee({ message }) {
  const text =
    message || 'Benvindu Mai iha Sistema Digital Integradu Ministerio do Interior -SITMI';

  return (
    <div className="marquee-banner glass-panel" role="region" aria-label="Anúnsiu Portál">
      <div className="marquee-label" aria-hidden="true">
        <Megaphone size={15} />
        <span>SITMI</span>
      </div>

      <div className="marquee-viewport">
        <div className="marquee-track">
          <span className="marquee-item">{text}</span>
          <span className="marquee-item" aria-hidden="true">
            {text}
          </span>
        </div>
      </div>
    </div>
  );
}
