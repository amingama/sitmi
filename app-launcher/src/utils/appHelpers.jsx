import {
  AppWindow,
  BarChart3,
  Briefcase,
  Building2,
  Database,
  FileText,
  FolderKanban,
  Globe,
  Landmark,
  Layers,
  Settings,
  Shield,
  ShoppingCart,
  Users,
  Wallet,
} from 'lucide-react';

const ICON_MAP = {
  landmark: Landmark,
  wallet: Wallet,
  'shopping-cart': ShoppingCart,
  users: Users,
  building: Building2,
  shield: Shield,
  database: Database,
  'file-text': FileText,
  globe: Globe,
  'bar-chart': BarChart3,
  briefcase: Briefcase,
  folder: FolderKanban,
  layers: Layers,
  settings: Settings,
};

/**
 * Resolve a Lucide icon component from the JSON icon key.
 */
export function getAppIcon(iconKey) {
  const normalized = String(iconKey || '').trim().toLowerCase();
  return ICON_MAP[normalized] || AppWindow;
}

/**
 * Resolve a public asset path relative to Vite's configured base URL.
 */
export function resolveAssetUrl(rawPath) {
  if (typeof rawPath !== 'string') return '';
  const trimmed = rawPath.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('data:')) {
    return trimmed;
  }
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = trimmed.replace(/^\.?\//, '');
  return `${normalizedBase}${cleanPath}`;
}

/**
 * Determine whether an application entry is active.
 */
export function isAppActive(app) {
  return String(app?.status || '').trim().toLowerCase() === 'active';
}

/**
 * Resolve an application URL so localhost/127.0.0.1 targets automatically match
 * the host (localhost or LAN IP address) used to access the portal.
 */
export function resolveAppUrl(rawUrl) {
  if (typeof rawUrl !== 'string') {
    return null;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return null;
  }

  const currentHost =
    typeof window !== 'undefined' && window.location?.hostname
      ? window.location.hostname
      : 'localhost';
  const currentProtocol =
    typeof window !== 'undefined' && window.location?.protocol
      ? window.location.protocol
      : 'http:';

  if (trimmed.startsWith('/')) {
    try {
      return new URL(`${currentProtocol}//${currentHost}${trimmed}`).href;
    } catch {
      return null;
    }
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }

    const hostLower = parsed.hostname.toLowerCase();
    if (hostLower === 'localhost' || hostLower === '127.0.0.1' || hostLower === '::1') {
      parsed.hostname = currentHost;
    }

    return parsed.href;
  } catch {
    return null;
  }
}

/**
 * Validate and normalize an external or localhost HTTP(S) application URL.
 */
export function validateAppUrl(rawUrl) {
  return resolveAppUrl(rawUrl);
}

/**
 * Safely navigate to an application URL using the chosen open mode.
 */
export function launchApplication(rawUrl, openMode = 'newTab') {
  const safeUrl = validateAppUrl(rawUrl);
  if (!safeUrl) {
    return {
      ok: false,
      error: 'URL aplikasaun la válidu ka la hetan suporta.',
    };
  }

  if (openMode === 'sameTab') {
    window.location.assign(safeUrl);
    return { ok: true };
  }

  const openedWindow = window.open(safeUrl, '_blank', 'noopener,noreferrer');
  if (!openedWindow) {
    return {
      ok: false,
      error: 'Navegadór blokeia janela foun (popup). Favór permite popup ba localhost:3000 ka muda ba modu Aba Hanesan.',
    };
  }

  return { ok: true };
}
