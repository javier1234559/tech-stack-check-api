# Tech Stack Check API

API for tech detection (Wappalyzer) and page HTML (Puppeteer). Endpoints: `GET /api/analyze?url=`, `POST /api/deep-analyze`, `GET /api/dom?url=`. Docs: `/api` or `/api/docs`.

---

## Docker Compose (recommended)

**Step 1.** Open a terminal in the project folder:
```bash
cd tech-stack-check-api
```

**Step 2.** Start (build + run in one go):
```bash
docker compose up -d
```

**Step 3.** Use the API: open **http://localhost:3999/api** in the browser (Swagger docs).

- **Stop:** `docker compose down`
- **Rebuild after code change:** `docker compose up -d --build`
- Saved files (deep-analyze with `output`) are in `./output` on your machine.

---

## Deploy with Coolify

Easiest: use the **Docker Compose** build pack (repo already has `docker-compose.yml`).

1. In Coolify: **New Resource** → **Application** (or **Public Repository** if you use a public Git URL).
2. **Repository:** paste your Git URL (e.g. `https://github.com/javier1234559/tech-stack-check-api`).
3. **Build pack:** choose **Docker Compose**.
4. **Base directory:** `/` (root). **Docker Compose file:** `docker-compose.yml` (default).
5. **Deploy.** Coolify will build from the Dockerfile and run the Compose stack. Expose the service (e.g. port 3999 or via Coolify’s proxy) and open `/api` for docs.

6. **Optional:** Set env **`BASE_URL`** to your public URL (e.g. `https://techstack.coraltriangle.dev`) so Swagger’s “Try it out” calls your domain instead of localhost. In Coolify: Application → Environment → add `BASE_URL=https://your-domain`.

No extra config needed; the Dockerfile already sets Linux (Debian), Node, and Chromium.

---

## Local install (Node + Chrome)

**Step 1.** Install Node.js 18+ and go to the project folder:
```bash
cd tech-stack-check-api
```

**Step 2.** Install dependencies (skip Puppeteer’s Chrome):
```bash
PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=1 yarn install
```

**Step 3.** If the app can’t find Chrome, set the path and start:
```bash
CHROME_PATH=/usr/bin/chromium yarn start
```
(Find your path with `which chromium` or `which chromium-browser`.)

**Step 4.** Open **http://localhost:3999/api**.
