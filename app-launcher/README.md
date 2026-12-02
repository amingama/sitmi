# Ministry Digital Application Portal (App Launcher)

Centralized Government Application Access portal built with **React + Vite**, featuring a **Modern 3D Glassmorphism** UI and dynamic JSON application management.

## Running Locally (`http://localhost:3000`)

```bash
cd app-launcher
npm install
npm run dev
```

Or on Windows PowerShell (if `.ps1` execution policy is restricted):

```powershell
npm.cmd run dev
```

The development server runs explicitly on `http://localhost:3000`.

## Dynamic Configuration (`src/config/apps.json`)

Edit `src/config/apps.json` to add, remove, or update portal settings and applications without modifying React components:

- `portal.title`, `portal.subtitle`, `portal.ministry`, `portal.version`, `portal.logo`, `portal.user`
- `settings.openMode`: `"newTab"` or `"sameTab"`
- `settings.showInactive`: `true` or `false`
- `applications[]`: `id`, `name`, `description`, `url`, `icon`, `image`, `status` (`"active"` | `"inactive"`)
