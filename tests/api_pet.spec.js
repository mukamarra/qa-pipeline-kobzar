const { test, expect } = require('@playwright/test');

test.describe('API: Модуль /pet (Swagger Petstore)', () => {

  // ТЕСТ 5: Повний цикл CRUD улюбленця (POST -> GET -> PUT -> GET -> DELETE -> GET 404)
  test('Повний життєвий цикл улюбленця (CRUD)', async ({ request }) => {
    const petId = Math.floor(100000 + Math.random() * 899999);
    console.log(`Починаємо CRUD-тест для улюбленця з ID: ${petId}`);

    // 1. CREATE (POST /pet)
    const createResponse = await request.post('pet', {
      data: {
        id: petId,
        name: 'Nazar-QA-Cat',
        photoUrls: ['https://example.com/cat.jpg'],
        status: 'available',
      },
    });
    expect(createResponse.status()).toBe(200);
    const createdPet = await createResponse.json();
    expect(createdPet.id).toBe(petId);
    expect(createdPet.name).toBe('Nazar-QA-Cat');
    console.log(`Створено улюбленця ID=${petId}`);

    // 2. READ (GET /pet/{petId})
    const getResponse = await request.get(`pet/${petId}`);
    expect(getResponse.status()).toBe(200);
    const fetchedPet = await getResponse.json();
    expect(fetchedPet.name).toBe('Nazar-QA-Cat');

    // 3. UPDATE (PUT /pet)
    const updateResponse = await request.put('pet', {
      data: {
        id: petId,
        name: 'Nazar-QA-Cat-Updated',
        photoUrls: ['https://example.com/cat.jpg'],
        status: 'sold',
      },
    });
    expect(updateResponse.status()).toBe(200);
    const updatedPet = await updateResponse.json();
    expect(updatedPet.name).toBe('Nazar-QA-Cat-Updated');
    expect(updatedPet.status).toBe('sold');

    // === Для експерименту синхронізації зі Swagger тимчасово закоментуйте кроки 4 та 5 ===
    // 4. DELETE (DELETE /pet/{petId})
    const deleteResponse = await request.delete(`pet/${petId}`);
    expect(deleteResponse.status()).toBe(200);

    // 5. VERIFY DELETED (GET /pet/{petId} -> 404)
    const verifyDelete = await request.get(`pet/${petId}`);
    expect(verifyDelete.status()).toBe(404);
    console.log(`Видалення підтверджено: GET /pet/${petId} повернув 404`);
  });

  // ТЕСТ 6: Пошук за статусом GET /pet/findByStatus + негативна перевірка 404
  test('Пошук улюбленців за статусом available та негативна перевірка 404', async ({ request }) => {
    const statusResponse = await request.get('pet/findByStatus?status=available');
    expect(statusResponse.status()).toBe(200);

    const pets = await statusResponse.json();
    expect(Array.isArray(pets)).toBeTruthy();
    expect(pets.length).toBeGreaterThan(0);
    expect(pets[0].status).toBe('available');

    // Негативна перевірка неіснуючого ID
    const notFoundResponse = await request.get('pet/999999999888');
    expect(notFoundResponse.status()).toBe(404);
    const errorBody = await notFoundResponse.json();
    expect(errorBody.message).toBe('Pet not found');
  });

});
