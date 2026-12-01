const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1200, height: 800 });
  await page.goto('https://gleaming-sundae-7ffc62.netlify.app/', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'client/public/project-images/sigart.png', fullPage: false });
  await browser.close();
  console.log('Screenshot saved to client/public/project-images/sigart.png');
})();
