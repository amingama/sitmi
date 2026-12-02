import {
  AppWindow,
  CheckCircle2,
  ExternalLink,
  Layers,
  Search,
  X,
  XCircle,
} from 'lucide-react';

/**
 * Toolbar containing search input, status filter pills, open mode switch, and app counters.
 */
export default function SearchBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  openMode,
  onOpenModeChange,
  counts,
}) {
  const filterOptions = [
    { key: 'all', label: 'HOTU', count: counts.total },
    { key: 'active', label: 'ATIVU', count: counts.active },
    { key: 'inactive', label: 'LA ATIVU', count: counts.inactive },
  ];

  return (
    <section className="toolbar-section glass-panel" aria-label="Kontrolu Aplikasaun">
      <div className="toolbar-top">
        <div className="search-field-wrap">
          <Search size={18} className="search-icon" aria-hidden="true" />
          <input
            type="search"
            className="search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buka aplikasaun tuir naran..."
            aria-label="Buka aplikasaun tuir naran"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onSearchChange('')}
              aria-label="Hamoos buka"
              title="Hamoos buka"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="open-mode-control" role="group" aria-label="Modu loke aplikasaun">
          <span className="control-label">MODU LOKE</span>
          <div className="segmented-control">
            <button
              type="button"
              className={`segment-btn ${openMode === 'sameTab' ? 'active' : ''}`}
              onClick={() => onOpenModeChange('sameTab')}
              aria-pressed={openMode === 'sameTab'}
            >
              <AppWindow size={14} />
              <span>LOKE IHA ABA HANESAN</span>
            </button>
            <button
              type="button"
              className={`segment-btn ${openMode === 'newTab' ? 'active' : ''}`}
              onClick={() => onOpenModeChange('newTab')}
              aria-pressed={openMode === 'newTab'}
            >
              <ExternalLink size={14} />
              <span>LOKE IHA ABA FOUN</span>
            </button>
          </div>
        </div>
      </div>

      <div className="toolbar-bottom">
        <div className="filter-pills" role="group" aria-label="Filtra aplikasaun tuir estadu">
          {filterOptions.map((opt) => (
            <button
              key={opt.key}
              type="button"
              className={`filter-pill ${statusFilter === opt.key ? 'active' : ''} filter-${opt.key}`}
              onClick={() => onStatusFilterChange(opt.key)}
              aria-pressed={statusFilter === opt.key}
            >
              <span>{opt.label}</span>
              <span className="filter-count">{opt.count}</span>
            </button>
          ))}
        </div>

        <div className="app-counters" aria-label="Estatístika aplikasaun">
          <div className="counter-chip">
            <Layers size={14} className="counter-icon total" />
            <span>Totál Aplikasaun:</span>
            <strong>{counts.total}</strong>
          </div>
          <div className="counter-chip">
            <CheckCircle2 size={14} className="counter-icon active" />
            <span>Ativu:</span>
            <strong>{counts.active}</strong>
          </div>
          {counts.inactive > 0 && (
            <div className="counter-chip">
              <XCircle size={14} className="counter-icon inactive" />
              <span>La Ativu:</span>
              <strong>{counts.inactive}</strong>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
