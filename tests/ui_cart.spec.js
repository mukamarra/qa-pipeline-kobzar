const { test, expect } = require('@playwright/test');

test.describe('UI: Картка товару та керування кошиком (AcademyBugs)', () => {

  // ТЕСТ 1 (UC-01 / TC-01): Успішний перехід на сторінку товару DNK Yellow Shoes
  test('Перевірка успішного переходу на сторінку товару DNK Yellow Shoes', async ({ page }) => {
    await page.goto('https://academybugs.com/find-bugs/');
    await page.getByRole('link', { name: 'DNK Yellow Shoes' }).first().click();

    const pageTitle = page.locator('h1').first();
    await expect(pageTitle).toHaveText('DNK Yellow Shoes', { timeout: 15000 });
  });

  // ТЕСТ 2 (UC-02 / TC-03): Успішне додавання товару Blue Tshirt у кошик
  test('Перевірка додавання товару Blue Tshirt у кошик', async ({ page }) => {
    await page.goto('https://academybugs.com/store/blue-tshirt/');

    const acceptCookies = page.getByRole('button', { name: 'Accept cookies' });
    if (await acceptCookies.isVisible()) {
      await acceptCookies.click();
    }

    await page.getByRole('button', { name: 'ADD TO CART' }).click();

    await expect(page).toHaveURL(/.*my-cart/, { timeout: 15000 });
    const productInCart = page.getByRole('link', { name: /Blue Tshirt/i }).first();
    await expect(productInCart).toBeVisible({ timeout: 15000 });
  });

});
