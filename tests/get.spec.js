const { test, expect } = require('@playwright/test');

test('GET API Testing', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/users/1'
    );

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.id).toBe(1);
    expect(data.name).toBeTruthy();
    expect(data.email).toBeTruthy();

    console.log(data);

});