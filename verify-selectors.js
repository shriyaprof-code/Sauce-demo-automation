const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.waitForURL('**/inventory.html');
  
  console.log('Product name text:', await page.locator('.inventory_item_name').first().textContent());
  console.log('Product price text:', await page.locator('.inventory_item_price').first().textContent());
  console.log('Product desc text:', await page.locator('.inventory_item_desc').first().textContent());
  
  await browser.close();
})();
