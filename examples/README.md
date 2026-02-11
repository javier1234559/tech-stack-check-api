# Deep-analyze request examples

## Best-practice example (best tech detection)

Use **`deep-analyze-best-practice.json`** when you want the most accurate and complete tech stack detection.

| Field | Value | Why |
|-------|--------|-----|
| **url** | `https://...` | Use HTTPS when possible. Required. |
| **output** | Hostname-safe string | Optional. Saves HTML and headers to `output/<output>.html` and `_headers.json` for later inspection. Use a name like `example_com`. |
| **headers** | `{}` | Set only if the site needs cookies or auth to reveal tech (e.g. logged-in dashboard). |
| **localStorage** / **sessionStorage** | `{}` | Set only if the app needs specific storage to render (e.g. feature flags, theme). |
| **batchSize** | `5` | Links per batch when crawling. Default; keeps concurrency reasonable. |
| **delay** | `500` | Ms between requests when recursive. Avoids hammering the server. |
| **maxDepth** | `2` | How deep to follow links (1 = homepage + direct links). 2–3 is enough for good coverage. |
| **maxUrls** | `15` | Cap total URLs analyzed. Balances coverage vs time. |
| **maxWait** | `30000` | Page load timeout (ms). 30s helps slow or heavy SPAs. |
| **recursive** | `true` | Follow links to detect tech across multiple pages (recommended for best results). |
| **probe** | `"full"` | Fetches robots.txt, DNS records, and technology-specific probe paths. Best detection. Use `"basic"` for only robots + DNS. |
| **noScripts** | `false` | Keep JavaScript enabled. Many frameworks and libs are detected via JS; disabling reduces detections. |
| **noRedirect** | `false` | Follow redirects so the final target (e.g. www, CDN) is analyzed. |
| **extended** | `false` | Set `true` only if you need detection pattern details in the response (heavier payload). |
| **fast** | `false` | Keep `false` for accuracy; `true` shortens timeouts and can miss tech. |
| **userAgent** | (omit) | Default browser UA is fine. Set only to mimic a specific client. |
| **proxy** | (omit) | Set only if requests must go through a proxy. |
| **debug** | `false` | Set `true` only when debugging Wappalyzer. |
| **htmlMaxCols** / **htmlMaxRows** | `2000` / `3000` | Driver defaults. Enough for most pages; increase only for very large HTML. |

### Minimal request (single page, no crawl)

For a quick single-URL check without crawling or probe:

```json
{
  "url": "https://example.com"
}
```

### Quick test (single page + probe, no save)

```json
{
  "url": "https://example.com",
  "probe": "full"
}
```
