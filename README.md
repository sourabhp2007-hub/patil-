# Paperclip UI — Vercel Deploy Folder

This folder contains the prebuilt static Paperclip frontend (`index.html`, `assets/`, `brands/`, `fonts/`, icons, `sw.js`) and `vercel.json`. No build step is needed on Vercel.

## Deploy to Vercel

### Option A: Vercel CLI
```powershell
cd "d:\dowlaods\paperclip-master\vercel-deploy"
npx vercel --prod
```
When prompted for build settings, accept **Other** / leave Build Command empty and Output Directory as `.`.

### Option B: Push to Git / Upload
Upload this folder (`vercel-deploy/`) as the project root in Vercel with:
- **Framework Preset:** Other
- **Build Command:** *(empty)*
- **Output Directory:** `.`

## Important: Backend Requirement

Only the **UI** can run on Vercel. Paperclip's backend (`paperclip-master/server/`) is a stateful Node.js/Express server requiring:
- A persistent **PostgreSQL** database
- **WebSockets** (`/api/companies/<companyId>/events/ws`)
- Continuous **background workers / schedulers / agent subprocesses**

Vercel serverless functions cannot host the backend. To make the deployed UI functional:
1. Host `paperclip-master/server/` (e.g., using its `Dockerfile` on Railway, Render, Fly.io, or a VPS) with a managed PostgreSQL database.
2. Add an API rewrite **before** the SPA fallback in `vercel.json`:
   ```json
   {
     "source": "/api/:path*",
     "destination": "https://YOUR-BACKEND-HOST/api/:path*"
   }
   ```
   *(Note: Vercel HTTP rewrites do not proxy WebSockets; for live WebSocket updates, serve the UI and API behind the same reverse proxy/domain.)*
3. Allow your Vercel domain on the backend via `PAPERCLIP_ALLOWED_HOSTNAMES=your-app.vercel.app` and run the backend in `authenticated` mode.

