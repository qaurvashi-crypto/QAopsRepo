const {test} = require ('@playwright/test');

test.only('First Test', async ({browser, page}) => {

//const context= await browser.newContext();

//const page= await context.newPage();
await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/");

await page.locator('button').filter({ hasText: 'ADD TO CART' }).first().click();
await expect(page).toHaveTitle ('Rahul Shetty Academy - Login page');


import { chromium, Page } from '@playwright/test';

async function fetchFirstCarListing(): Promise<void> {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
      '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    locale: 'en-IN',
    extraHTTPHeaders: { 'Accept-Language': 'en-IN,en;q=0.9' },
  });

  const page: Page = await context.newPage();

  try {
    console.log('Navigating to amazon.in/cars...');
    await page.goto('https://www.amazon.in/cars', {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    });

    // Handle cookie/sign-in popups if they appear
    const dismissSelectors = [
      '#sp-cc-accept',           // cookie consent
      'button[data-action="a-popover-close"]',
    ];
    for (const sel of dismissSelectors) {
      const el = page.locator(sel);
      if (await el.isVisible({ timeout: 2000 }).catch(() => false)) {
        await el.click();
      }
    }

    // Primary selectors for Amazon product cards (in priority order)
    const cardSelectors = [
      '[data-component-type="s-search-result"]',   // standard search result
      '.s-result-item[data-asin]',                  // ASIN-tagged items
      '.a-carousel-card',                           // carousel tiles
      '.octopus-pc-item',                           // category page tiles
      '.a-section.a-spacing-base',                  // generic section cards
    ];

    let firstCard = null;
    let usedSelector = '';

    for (const selector of cardSelectors) {
      const cards = page.locator(selector);
      const count = await cards.count();
      if (count > 0) {
        firstCard = cards.first();
        usedSelector = selector;
        console.log(`Found ${count} items using selector: ${selector}`);
        break;
      }
    }

    if (!firstCard) {
      throw new Error('No product cards found on the page.');
    }

    // Extract details from the first card
    const cardText   = await firstCard.innerText().catch(() => '');
    const cardHTML   = await firstCard.innerHTML().catch(() => '');

    // Try to extract specific fields gracefully
    const title = await firstCard
      .locator('h2 span, .a-size-medium, .a-size-base-plus, .a-text-normal')
      .first()
      .innerText()
      .catch(() => 'N/A');

    const price = await firstCard
      .locator('.a-price .a-offscreen, .a-price-whole, span[aria-label*="₹"]')
      .first()
      .innerText()
      .catch(() => 'N/A');

    const rating = await firstCard
      .locator('.a-icon-star-small .a-icon-alt, [aria-label*="stars"]')
      .first()
      .getAttribute('aria-label')
      .catch(() => 'N/A');

    const imageUrl = await firstCard
      .locator('img.s-image, img.a-dynamic-image')
      .first()
      .getAttribute('src')
      .catch(() => 'N/A');

    const link = await firstCard
      .locator('a.a-link-normal[href*="/dp/"], h2 a')
      .first()
      .getAttribute('href')
      .catch(() => 'N/A');

    console.log('\n========== FIRST LISTING ==========');
    console.log('Selector used :', usedSelector);
    console.log('Title         :', title.trim());
    console.log('Price         :', price.trim());
    console.log('Rating        :', rating);
    console.log('Image URL     :', imageUrl);
    console.log('Product Link  :', link ? `https://www.amazon.in${link}` : 'N/A');
    console.log('====================================\n');

    // Take a screenshot for visual verification
    await page.screenshot({ path: 'amazon_cars_first_item.png', fullPage: false });
    console.log('Screenshot saved → amazon_cars_first_item.png');

  } catch (error) {
    console.error('Error during scraping:', error);
    await page.screenshot({ path: 'amazon_cars_error.png' });
  } finally {
    await browser.close();
  }
}

fetchFirstCarListing();




}


);
