import { useEffect, useState } from 'react';
import { Calendar, Clock, Landmark, ShieldCheck, UserCheck } from 'lucide-react';
import { resolveAssetUrl } from '../utils/appHelpers';

const TETUM_DAYS = [
  'Domingu',
  'Segunda',
  'Tersa',
  'Kuarta',
  'Kinta',
  'Sesta',
  'Sábadu',
];

const TETUM_MONTHS = [
  'Janeiru',
  'Fevereiru',
  'Marsu',
  'Abríl',
  'Maiu',
  'Juñu',
  'Jullu',
  'Agostu',
  'Setembru',
  'Outubru',
  'Novembru',
  'Dezembru',
];

function formatTetumDate(date) {
  const dayName = TETUM_DAYS[date.getDay()];
  const dayNum = String(date.getDate()).padStart(2, '0');
  const monthName = TETUM_MONTHS[date.getMonth()];
  const year = date.getFullYear();
  return `${dayName}, ${dayNum} ${monthName} ${year}`;
}

/**
 * Portal header featuring Ministry emblem, title, live date/time, and user session info.
 */
export default function Header({ portal }) {
  const [now, setNow] = useState(() => new Date());
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const title = portal?.title || 'PORTÁL APLIKASAUN DIJITÁL MINISTÉRIU';
  const subtitle = portal?.subtitle || 'Asesu Sentralizadu ba Aplikasaun Governu';
  const ministry = portal?.ministry || 'Ministériu do Interior';
  const logoSrc = resolveAssetUrl(portal?.logo || '/images/logo-mi.png');
  const user = portal?.user;

  const formattedDate = formatTetumDate(now);

  const formattedTime = now.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  return (
    <header className="portal-header glass-panel">
      <div className="header-brand">
        <div className="ministry-emblem-wrap" aria-hidden="true">
          {!logoError ? (
            <img
              src={logoSrc}
              alt="Logo Ministériu"
              className="ministry-emblem-img"
              onError={() => setLogoError(true)}
            />
          ) : (
            <Landmark className="ministry-emblem-fallback" size={32} />
          )}
        </div>

        <div className="header-titles">
          <div className="ministry-kicker">
            <ShieldCheck size={14} className="kicker-icon" />
            <span>{ministry}</span>
          </div>
          <h1 className="portal-title">{title}</h1>
          <p className="portal-subtitle">{subtitle}</p>
        </div>
      </div>

      <div className="header-meta">
        <div className="meta-pill datetime-pill" aria-label="Data no oras atuál">
          <div className="datetime-row">
            <Calendar size={15} className="meta-icon" />
            <span className="meta-date">{formattedDate}</span>
          </div>
          <div className="datetime-row time-highlight">
            <Clock size={15} className="meta-icon" />
            <span className="meta-time" data-testid="live-clock">
              {formattedTime}
            </span>
          </div>
        </div>

        {user && user.authenticated !== false && (
          <div className="meta-pill user-pill" title={user.role || 'Sesaun Autentikadu'}>
            <div className="user-avatar">
              <UserCheck size={17} />
            </div>
            <div className="user-details">
              <span className="user-name">{user.name || 'Funsionáriu Ministériu'}</span>
              <span className="user-role">
                <span className="user-online-dot" />
                {user.role || 'Asesu Autorizadu'}
              </span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
