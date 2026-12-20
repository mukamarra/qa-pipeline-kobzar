const { test, expect } = require('@playwright/test');

test.describe('UI: Каталог товарів та сортування (AcademyBugs)', () => {

  // ТЕСТ 3 (UC-03 / TC-05): Сортування каталогу за зростанням ціни (Price Low-High)
  test('Перевірка сортування каталогу за зростанням ціни (Price Low-High)', async ({ page }) => {
    await page.goto('https://academybugs.com/find-bugs/', { waitUntil: 'domcontentloaded' });

    const sortSelect = page.locator('#sortfield');
    await expect(sortSelect).toBeVisible();

    const lowHighValue = await sortSelect
      .locator('option', { hasText: /Price Low/i })
      .first()
      .getAttribute('value');
    await sortSelect.selectOption(lowHighValue);
    await page.waitForLoadState('domcontentloaded');

    const firstProductTitle = page.locator('#ec_store_product_list .ec_product_title_type1').first();
    await expect(firstProductTitle).toContainText(/Flamingo Tshirt/i);
  });

  // ТЕСТ 4 (UC-04 / TC-07): Відображення всіх 18 товарів у режимі View 25 за замовчуванням
  test('Перевірка відображення каталогу за замовчуванням (View 25 — 18 товарів)', async ({ page }) => {
    await page.goto('https://academybugs.com/find-bugs/', { waitUntil: 'domcontentloaded' });

    await expect(page.getByText('Showing all 18 results')).toBeVisible();
    const productCards = page.locator('#ec_store_product_list > li.ec_product_li');
    await expect(productCards).toHaveCount(18);
  });

});
