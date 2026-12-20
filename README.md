# Комплексний QA-конвеєр (ПЗ 13–20)

**Автор:** Кобзар Назар Броніславович, група ІПЗ-4.03  
**Дисципліна:** Якість програмного забезпечення та тестування  

## Склад проєкту
- `tests/ui_cart.spec.js` — 2 UI-автотести для AcademyBugs (картка товару DNK Yellow Shoes та кошик Blue Tshirt)
- `tests/ui_catalog.spec.js` — 2 UI-автотести для AcademyBugs (сортування Price Low-High та каталог View 25)
- `tests/api_pet.spec.js` — 2 API-автотести для Swagger Petstore `/pet` (CRUD та findByStatus + 404)
- `tests/api_store.spec.js` — 2 API-автотести для Swagger Petstore `/store` (CRUD замовлення та inventory)
- `load-test.yml` / `load-test-stress.yml` — сценарії навантажувального тестування Artillery (5 RPS та 50 RPS)
- `.github/workflows/playwright.yml` — CI/CD конвеєр GitHub Actions
- `dashboard.html` — інтерактивний фінальний QA-дашборд (Chart.js, 4 віджети)

## Швидкий запуск
```bash
npm install
npx playwright install chromium
npx playwright test
npx playwright show-report
npx artillery run load-test.yml
npx artillery run load-test-stress.yml
```





