const { test, expect } = require('@playwright/test');

test.describe('API: Модуль /store (Swagger Petstore)', () => {

  // ТЕСТ 7: Життєвий цикл замовлення (POST -> GET -> DELETE -> GET 404)
  test('Життєвий цикл замовлення в магазині (POST -> GET -> DELETE)', async ({ request }) => {
    const orderId = Math.floor(1000 + Math.random() * 8999);
    console.log(`Тестування замовлення з ID: ${orderId}`);

    // 1. CREATE ORDER (POST /store/order)
    const createOrder = await request.post('store/order', {
      data: {
        id: orderId,
        petId: 122026,
        quantity: 2,
        shipDate: new Date().toISOString(),
        status: 'placed',
        complete: true,
      },
    });
    expect(createOrder.status()).toBe(200);
    const createdBody = await createOrder.json();
    expect(createdBody.id).toBe(orderId);
    expect(createdBody.status).toBe('placed');

    // 2. GET ORDER (GET /store/order/{orderId})
    const getOrder = await request.get(`store/order/${orderId}`);
    expect(getOrder.status()).toBe(200);
    const fetchedBody = await getOrder.json();
    expect(fetchedBody.id).toBe(orderId);
    expect(fetchedBody.quantity).toBe(2);

    // 3. DELETE ORDER (DELETE /store/order/{orderId})
    const deleteOrder = await request.delete(`store/order/${orderId}`);
    expect(deleteOrder.status()).toBe(200);

    // 4. VERIFY DELETED (GET -> 404)
    const verifyDeleted = await request.get(`store/order/${orderId}`);
    expect(verifyDeleted.status()).toBe(404);
  });

  // ТЕСТ 8: Перевірка залишків інвентарю (GET /store/inventory)
  test('Перевірка залишків інвентарю магазину (GET /store/inventory)', async ({ request }) => {
    const response = await request.get('store/inventory');
    expect(response.status()).toBe(200);

    const inventory = await response.json();
    expect(typeof inventory).toBe('object');
    expect(inventory).not.toBeNull();

    const keys = Object.keys(inventory);
    expect(keys.length).toBeGreaterThan(0);
    for (const key of keys) {
      expect(typeof inventory[key]).toBe('number');
    }
  });

});
