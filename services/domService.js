import { CHROMIUM_BIN } from '../config/index.js';
import { logger } from '../lib/logger.js';

export async function getPageHtml(url) {
  const puppeteer = (await import('puppeteer')).default;
  const browser = await puppeteer.launch({
    executablePath: CHROMIUM_BIN,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(30000);
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 2000));
    const html = await page.content();
    logger.debug({ url }, 'dom fetched');
    return html;
  } finally {
    await browser.close().catch(() => {});
  }
}
