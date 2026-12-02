import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Landmark } from 'lucide-react';
import appsConfig from './config/apps.json';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import AppGrid from './components/AppGrid';
import Footer from './components/Footer';
import WelcomeModal from './components/WelcomeModal';
import WelcomeMarquee from './components/WelcomeMarquee';
import CelebrationOverlay from './components/CelebrationOverlay';
import { isAppActive, launchApplication } from './utils/appHelpers';

const OPEN_MODE_STORAGE_KEY = 'ministry_portal_open_mode';

export default function App() {
  const portal = appsConfig?.portal || {};
  const settings = appsConfig?.settings || {};
  const allApplications = useMemo(
    () => (Array.isArray(appsConfig?.applications) ? appsConfig.applications : []),
    []
  );

  const showInactive = settings.showInactive !== false;
  const defaultOpenMode = settings.openMode === 'sameTab' ? 'sameTab' : 'newTab';

  const [isLoading, setIsLoading] = useState(true);
  const [showWelcome, setShowWelcome] = useState(true);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [openMode, setOpenMode] = useState(() => {
    try {
      const saved = window.localStorage.getItem(OPEN_MODE_STORAGE_KEY);
      if (saved === 'sameTab' || saved === 'newTab') {
        return saved;
      }
    } catch {
      // Ignore storage restrictions and fall back to JSON default.
    }
    return defaultOpenMode;
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 550);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleOpenModeChange = (mode) => {
    setOpenMode(mode);
    try {
      window.localStorage.setItem(OPEN_MODE_STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  };

  const visibleBaseApps = useMemo(() => {
    if (showInactive) {
      return allApplications;
    }
    return allApplications.filter((app) => isAppActive(app));
  }, [allApplications, showInactive]);

  const counts = useMemo(() => {
    const total = visibleBaseApps.length;
    const active = visibleBaseApps.filter((app) => isAppActive(app)).length;
    return {
      total,
      active,
      inactive: total - active,
    };
  }, [visibleBaseApps]);

  const filteredApplications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return visibleBaseApps.filter((app) => {
      const active = isAppActive(app);
      if (statusFilter === 'active' && !active) return false;
      if (statusFilter === 'inactive' && active) return false;

      if (!query) return true;
      const nameMatch = String(app.name || '').toLowerCase().includes(query);
      const descMatch = String(app.description || '').toLowerCase().includes(query);
      return nameMatch || descMatch;
    });
  }, [visibleBaseApps, searchQuery, statusFilter]);

  const handleLaunch = (app) => {
    const result = launchApplication(app.url, openMode);
    if (!result.ok) {
      setToast({
        type: 'error',
        message: result.error,
      });
      return;
    }

    if (openMode === 'newTab') {
      setToast({
        type: 'success',
        message: `Loke hela ${app.name} iha aba foun...`,
      });
    }
  };

  const handleEnterPortal = useCallback(() => {
    setShowWelcome(false);
    setIsCelebrating(true);
  }, []);

  const handleCelebrationComplete = useCallback(() => {
    setIsCelebrating(false);
  }, []);

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
  };

  return (
    <div className="portal-shell">
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-orb orb-navy" />
        <div className="ambient-orb orb-cyan" />
        <div className="ambient-orb orb-gold" />
        <div className="grid-overlay" />
      </div>

      {isLoading && (
        <div className="portal-loader" role="status" aria-label="Karrega hela Portál">
          <div className="loader-card glass-panel">
            <div className="loader-ring">
              <Landmark size={28} />
            </div>
            <p className="loader-title">{portal.title || 'PORTÁL APLIKASAUN DIJITÁL MINISTÉRIU'}</p>
            <div className="loader-bar">
              <span className="loader-bar-fill" />
            </div>
          </div>
        </div>
      )}

      <div className={`portal-container ${isLoading ? 'is-hidden' : 'is-ready'}`}>
        <Header portal={portal} />

        <main className="portal-main">
          <WelcomeMarquee message={portal.welcomeMessage} />

          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            openMode={openMode}
            onOpenModeChange={handleOpenModeChange}
            counts={counts}
          />

          <AppGrid
            applications={filteredApplications}
            openMode={openMode}
            onLaunch={handleLaunch}
            onResetFilters={handleResetFilters}
          />
        </main>

        <Footer portal={portal} />
      </div>

      {!isLoading && (
        <WelcomeModal
          isOpen={showWelcome}
          portal={portal}
          onClose={() => setShowWelcome(false)}
          onEnterPortal={handleEnterPortal}
        />
      )}

      <CelebrationOverlay
        active={isCelebrating}
        onComplete={handleCelebrationComplete}
      />

      {toast && (
        <div className={`portal-toast glass-panel toast-${toast.type}`} role="status" aria-live="polite">
          {toast.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
