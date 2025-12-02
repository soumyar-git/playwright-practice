// const { test } = require('@playwright/test');

// test ( 'first test', async ({page})=>
// {
//     // const context = browser.newContext();
//     // await context.context.newPage();
//     await page.goto('https://navian.ai');

// })
// tests/navian.spec.js
const { test, expect } = require('@playwright/test');

test.only('first test', async ({ page }) => {
  await page.goto('https://navian.ai', { waitUntil: 'networkidle' });
  await expect(page).toHaveTitle('Navian.ai');


});



