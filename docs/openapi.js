/**
 * @swagger
 * /api/analyze:
 *   get:
 *     summary: Simple tech stack analysis
 *     parameters:
 *       - in: query
 *         name: url
 *         required: true
 *         schema: { type: string }
 *         description: URL or hostname to analyze (https added if missing)
 *     responses:
 *       200:
 *         description: { url, technologies }
 *       400:
 *         description: Missing query parameter url
 */

/**
 * @swagger
 * /api/deep-analyze:
 *   post:
 *     summary: Full Wappalyzer analysis (all CLI options)
 *     description: |
 *       Send a JSON body. **Only `url` is required.** All other fields are optional.
 *       Unknown keys are rejected (400). Types are validated (string/number/boolean/object as per schema).
 *       See each property below for meaning and defaults.
 *     requestBody:
 *       required: true
 *       description: JSON object. Required field `url`. All other fields optional; see property list for types and meanings.
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [url]
 *             properties:
 *               url:
 *                 type: string
 *                 description: URL or hostname to analyze. Required.
 *               output:
 *                 type: string
 *                 description: Optional. Base filename for saving HTML and response headers to output/<output>.html and output/<output>_headers.json. Overwrites if exists.
 *               headers:
 *                 type: object
 *                 description: Optional. HTTP headers to send with requests (e.g. Cookie, Authorization).
 *               localStorage:
 *                 type: object
 *                 description: Optional. Key-value object to inject into browser localStorage before load.
 *               sessionStorage:
 *                 type: object
 *                 description: Optional. Key-value object to inject into browser sessionStorage before load.
 *               batchSize:
 *                 type: integer
 *                 description: Optional. Number of links to process per batch when recursive. Default 5.
 *               delay:
 *                 type: integer
 *                 description: Optional. Delay in ms between requests when recursive. Default 500.
 *               maxDepth:
 *                 type: integer
 *                 description: Optional. Maximum link depth when recursive. Default 3.
 *               maxUrls:
 *                 type: integer
 *                 description: Optional. Stop after analyzing this many URLs. Default 10.
 *               maxWait:
 *                 type: integer
 *                 description: Optional. Page load timeout in ms. Default 30000.
 *               recursive:
 *                 type: boolean
 *                 description: Optional. Follow links and analyze multiple pages. Default false.
 *               probe:
 *                 type: string
 *                 enum: [basic, full]
 *                 description: Optional. basic = fetch robots.txt + DNS; full = basic + technology-specific probe paths. Default false.
 *               noScripts:
 *                 type: boolean
 *                 description: Optional. Disable JavaScript on pages (faster, fewer detections). Default false.
 *               noRedirect:
 *                 type: boolean
 *                 description: Optional. Do not follow cross-domain redirects. Default false.
 *               extended:
 *                 type: boolean
 *                 description: Optional. Include detection patterns in response. Default false.
 *               fast:
 *                 type: boolean
 *                 description: Optional. Prefer speed over accuracy (shorter timeouts). Default false.
 *               userAgent:
 *                 type: string
 *                 description: Optional. Custom User-Agent string for requests.
 *               proxy:
 *                 type: string
 *                 description: Optional. Proxy URL (e.g. http://user:pass@host:8080).
 *               debug:
 *                 type: boolean
 *                 description: Optional. Enable Wappalyzer debug logs. Default false.
 *               htmlMaxCols:
 *                 type: integer
 *                 description: Optional. Max characters per HTML line to process. Default 2000.
 *               htmlMaxRows:
 *                 type: integer
 *                 description: Optional. Max HTML lines to process. Default 3000.
 *           example:
 *             url: "https://coraltriangle.io"
 *             output: "coraltriangle_io"
 *             headers: {}
 *             localStorage: {}
 *             sessionStorage: {}
 *             batchSize: 5
 *             delay: 500
 *             maxDepth: 2
 *             maxUrls: 15
 *             maxWait: 30000
 *             recursive: true
 *             probe: "full"
 *             noScripts: false
 *             noRedirect: false
 *             extended: false
 *             fast: false
 *             debug: false
 *             htmlMaxCols: 2000
 *             htmlMaxRows: 3000
 *     responses:
 *       200:
 *         description: Full result (urls, technologies, patterns if extended, saved if output set)
 *       400:
 *         description: Validation error (missing url, unknown field, or wrong type). Response body has an "error" string.
 */

/**
 * @swagger
 * /api/dom:
 *   get:
 *     summary: Fetch page HTML via Puppeteer
 *     parameters:
 *       - in: query
 *         name: url
 *         required: true
 *         schema: { type: string }
 *         description: URL or hostname to fetch (https added if missing)
 *     responses:
 *       200:
 *         description: JSON with url and html (raw page HTML)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 url: { type: string }
 *                 html: { type: string }
 *       400:
 *         description: Missing query parameter url
 */
