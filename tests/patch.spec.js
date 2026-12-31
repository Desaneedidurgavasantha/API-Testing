const { test, expect } = require('@playwright/test');
test('PATCH API Testing', async ({ request }) => {

    const response = await request.patch(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            data: {
                title: 'New Title'
            }
        }
    );

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.title).toBe('New Title');

});