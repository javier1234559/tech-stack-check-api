import * as wappalyzerService from '../services/wappalyzerService.js';
import { logger } from '../lib/logger.js';
import { logRequest } from '../lib/requestLogger.js';

export async function analyze(req, res) {
  logRequest(req, 'analyze request');
  const rawUrl = req.query.url;
  if (!rawUrl) {
    logger.warn({ rawUrl }, 'analyze called without url');
    return res.status(400).json({ error: 'Missing query parameter: url' });
  }
  const url = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
  try {
    const result = await wappalyzerService.simpleAnalyze(url);
    logger.debug({ url, count: result.technologies.length }, 'analyze done');
    return res.status(200).json(result);
  } catch (err) {
    logger.error({ err, url }, 'analyze error');
    return res.status(500).json({ error: err.message });
  }
}
