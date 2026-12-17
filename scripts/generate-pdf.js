const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const jobs = [
  { html: 'resume-en.html', pdf: 'resume-en.pdf' },
  { html: 'resume-es.html', pdf: 'resume-es.pdf' },
];

(async () => {
  const launchOptions = process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : {};
  const browser = await chromium.launch(launchOptions);
  const page = await browser.newPage();

  for (const job of jobs) {
    const htmlPath = path.resolve(process.cwd(), job.html);
    const pdfPath = path.resolve(process.cwd(), job.pdf);
    await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle' });
    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
    });
    console.log(`Generated ${job.pdf}`);
  }

  await browser.close();
})();