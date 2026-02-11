import path from 'path';
import { mkdir, writeFile, access } from 'fs/promises';
import { OUTPUT_DIR } from '../config/index.js';
import { logger } from '../lib/logger.js';

function safeName(name) {
  return (name || '').replace(/[^a-z0-9._-]/gi, '_').slice(0, 200) || 'page';
}

export async function savePageHtmlAndHeaders(url, outputBase) {
  const base = safeName(outputBase);
  const puppeteer = (await import('puppeteer')).default;
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROMIUM_BIN,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(30000);
    let response = null;
    try {
      response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await new Promise((r) => setTimeout(r, 3000));
    } catch {
      // keep going with current content
    }
    const html = await page.content();
    const headers = response ? response.headers() : {};

    await mkdir(OUTPUT_DIR, { recursive: true });
    const htmlPath = path.join(OUTPUT_DIR, `${base}.html`);
    const headersPath = path.join(OUTPUT_DIR, `${base}_headers.json`);

    const existed = { html: false, headers: false };
    try {
      await access(htmlPath);
      existed.html = true;
    } catch {}
    try {
      await access(headersPath);
      existed.headers = true;
    } catch {}

    await writeFile(htmlPath, html, 'utf8');
    await writeFile(headersPath, JSON.stringify({ url, headers: Object.fromEntries(Object.entries(headers)) }, null, 2), 'utf8');
    logger.info({ url, htmlPath, headersPath, existed }, 'saved page and headers');
    return { htmlPath, headersPath, existed };
  } finally {
    await browser.close().catch(() => {});
  }
}
