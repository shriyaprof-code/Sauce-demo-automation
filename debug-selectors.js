const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // Go to login
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.waitForURL('**/inventory.html');
  
  // Check product selectors
  console.log('=== PRODUCT NAME SELECTORS ===');
  const nameCount1 = await page.locator('[data-test="inventory-item-name"]').count();
  const nameCount2 = await page.locator('.inventory-item-name').count();
  const nameCount3 = await page.locator('.inventory_item_name').count();
  console.log('data-test="inventory-item-name":', nameCount1);
  console.log('.inventory-item-name:', nameCount2);
  console.log('.inventory_item_name:', nameCount3);
  
  console.log('\n=== PRODUCT PRICE SELECTORS ===');
  const priceCount1 = await page.locator('[data-test="inventory-item-price"]').count();
  const priceCount2 = await page.locator('.inventory-item-price').count();
  const priceCount3 = await page.locator('.inventory_item_price').count();
  console.log('data-test="inventory-item-price":', priceCount1);
  console.log('.inventory-item-price:', priceCount2);
  console.log('.inventory_item_price:', priceCount3);
  
  console.log('\n=== HTML SAMPLE ===');
  const html = await page.locator('.inventory_list').first().innerHTML();
  console.log(html.substring(0, 500));
  
  await browser.close();
})();
