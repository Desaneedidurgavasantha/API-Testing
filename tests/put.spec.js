const { test, expect } = require('@playwright/test');
test('PUT API Testing', async ({ request }) => {

    const response = await request.put(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            data: {
                id: 1,
                title: 'Updated Title',
                body: 'Updated Body',
                userId: 1
            }
        }
    );

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.title).toBe('Updated Title');

});