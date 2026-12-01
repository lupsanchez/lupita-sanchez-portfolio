import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1400, height: 900 });
  await page.goto('https://gleaming-sundae-7ffc62.netlify.app/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'client/public/project-images/sigart-landing.png', fullPage: false });
  await browser.close();
  console.log('Screenshot saved');
})();
