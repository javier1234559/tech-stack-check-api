import { logger } from '../lib/logger.js';

export async function simpleAnalyze(url) {
  const { default: Wappalyzer } = await import('wappalyzer');
  const w = new Wappalyzer({});
  try {
    await w.init();
    const site = await w.open(url, {}, { local: {}, session: {} });
    const results = await site.analyze();
    await w.destroy();
    const count = (results.technologies || []).length;
    logger.info({ url, count }, 'analyze done');
    return { url, technologies: results.technologies || [] };
  } catch (err) {
    try {
      await w.destroy();
    } catch {}
    logger.error({ err, url }, 'analyze failed');
    throw err;
  }
}

function parseOptions(body) {
  const opts = {};
  const q = body || {};
  if (q.batchSize != null) opts.batchSize = parseInt(q.batchSize, 10);
  if (q.debug != null) opts.debug = q.debug === true || q.debug === 'true' || q.debug === '1';
  if (q.delay != null) opts.delay = parseInt(q.delay, 10);
  if (q.htmlMaxCols != null) opts.htmlMaxCols = parseInt(q.htmlMaxCols, 10);
  if (q.htmlMaxRows != null) opts.htmlMaxRows = parseInt(q.htmlMaxRows, 10);
  if (q.maxDepth != null) opts.maxDepth = parseInt(q.maxDepth, 10);
  if (q.maxUrls != null) opts.maxUrls = parseInt(q.maxUrls, 10);
  if (q.maxWait != null) opts.maxWait = parseInt(q.maxWait, 10);
  if (q.recursive != null) opts.recursive = q.recursive === true || q.recursive === 'true' || q.recursive === '1';
  if (q.noScripts != null) opts.noScripts = q.noScripts === true || q.noScripts === 'true' || q.noScripts === '1';
  if (q.noRedirect != null) opts.noRedirect = q.noRedirect === true || q.noRedirect === 'true' || q.noRedirect === '1';
  if (q.extended != null) opts.extended = q.extended === true || q.extended === 'true' || q.extended === '1';
  if (q.fast != null) opts.fast = q.fast === true || q.fast === 'true' || q.fast === '1';
  if (q.userAgent != null) opts.userAgent = String(q.userAgent);
  if (q.proxy != null) opts.proxy = String(q.proxy);
  if (q.probe != null) {
    const v = String(q.probe).toLowerCase();
    opts.probe = v === 'basic' ? 'basic' : v === 'full' ? 'full' : v === 'true' || v === '1' ? 'full' : false;
  }
  if (q.headers != null) opts.headers = typeof q.headers === 'object' ? q.headers : {};
  if (q.localStorage != null) opts.localStorage = typeof q.localStorage === 'object' ? q.localStorage : {};
  if (q.sessionStorage != null) opts.sessionStorage = typeof q.sessionStorage === 'object' ? q.sessionStorage : {};
  return opts;
}

export async function deepAnalyze(url, body) {
  const opts = parseOptions(body);
  const headers = opts.headers || {};
  const storage = { local: opts.localStorage || {}, session: opts.sessionStorage || {} };
  delete opts.headers;
  delete opts.localStorage;
  delete opts.sessionStorage;

  const { default: Wappalyzer } = await import('wappalyzer');
  const w = new Wappalyzer(opts);
  try {
    await w.init();
    const site = await w.open(url, headers, storage);
    const results = await site.analyze();
    await w.destroy();
    logger.info({ url, technologies: (results.technologies || []).length }, 'deep-analyze done');
    return { url, ...results };
  } catch (err) {
    try {
      await w.destroy();
    } catch {}
    logger.error({ err, url }, 'deep-analyze failed');
    throw err;
  }
}
