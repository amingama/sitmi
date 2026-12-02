import { SearchX } from 'lucide-react';
import AppCard from './AppCard';

/**
 * Responsive grid of application launcher cards with empty-state handling.
 */
export default function AppGrid({ applications, openMode, onLaunch, onResetFilters }) {
  if (!applications.length) {
    return (
      <section className="empty-state glass-panel" aria-live="polite">
        <div className="empty-state-icon">
          <SearchX size={36} />
        </div>
        <h2 className="empty-state-title">La Hetan Aplikasaun</h2>
        <p className="empty-state-desc">
          Laiha aplikasaun ida ne’ebé koresponde ho liafuan buka ka filtru estadu atuál.
        </p>
        <button type="button" className="reset-filter-btn" onClick={onResetFilters}>
          Hamoos Buka no Filtru
        </button>
      </section>
    );
  }

  return (
    <section className="app-grid" aria-label="Aplikasaun Dijitál Ministériu">
      {applications.map((app, index) => (
        <AppCard
          key={app.id ?? app.name}
          app={app}
          openMode={openMode}
          onLaunch={onLaunch}
          index={index}
        />
      ))}
    </section>
  );
}
