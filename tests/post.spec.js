
const { test, expect } = require('@playwright/test');

test('PATCH API Testing', async ({ request }) => {

    const response = await request.patch(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            data: {
                title: 'Updated API Testing'
            }
        }
    );

    // Validate status code
    expect(response.status()).toBe(200);

    // Get response body
    const data = await response.json();

    // Validate response
    expect(data.title).toBe('Updated API Testing');

    console.log('Status Code:', response.status());
    console.log('Response:', data);

});
