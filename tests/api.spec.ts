import { test, expect } from '@playwright/test';

test('User can perform CRUD operations', async ({ request }) => {

     const createResponse = await request.post('https://api.restful-api.dev/objects',
        {
        data: {
            name: 'QA Assessment Laptop',
            data: {
            year: 2026,
            price: 50000
            }
        }
        }
    );

    // Verify post response status code
    expect(createResponse.status()).toBe(200);

    const responseBody = await createResponse.json();

    // Store the generated object ID for CRUD operations
    const objectId = responseBody.id;
    //Expected behavior for response body
    expect(responseBody.id).toBeTruthy();
    expect(responseBody.name).toBe('QA Assessment Laptop');
    expect(responseBody.data.year).toBe(2026);
    expect(responseBody.data.price).toBe(50000);
    

    
    
    //GET request
    const getResponse = await request.get(
  `https://api.restful-api.dev/objects/${objectId}`
);
    
    expect(getResponse.status()).toBe(200);
    const getResponseBody = await getResponse.json();
    //Expected behavior for GET response body
    expect(getResponseBody.id).toBe(objectId);
    expect(getResponseBody.name).toBe('QA Assessment Laptop');
    expect(getResponseBody.data.year).toBe(2026);
    expect(getResponseBody.data.price).toBe(50000);

    
    
    //PUT request
    const putResponse = await request.put(
        `https://api.restful-api.dev/objects/${objectId}`,
        {
            data: {
                name: 'QA Assessment Laptop Edited',
                data: {
                    year: 2027,
                    price: 60000
                }
            }
        }
    );

    expect(putResponse.status()).toBe(200);
    const putResponseBody = await putResponse.json();
    //Expected behavior for PUT response body
    expect(putResponseBody.id).toBe(objectId);
    expect(putResponseBody.name).toBe('QA Assessment Laptop Edited');
    expect(putResponseBody.data.year).toBe(2027);
    expect(putResponseBody.data.price).toBe(60000);



    //DELETE request
    const deleteResponse = await request.delete(
        `https://api.restful-api.dev/objects/${objectId}`
    );
    expect(deleteResponse.status()).toBe(200);

    // Get request to verify deletion
        const verifyDeleteResponse = await request.get(
    `https://api.restful-api.dev/objects/${objectId}`
    );


    expect(verifyDeleteResponse.status()).toBe(404);
    const verifyDeleteBody = await verifyDeleteResponse.json();
    expect(verifyDeleteBody.error).toContain('not found');

});