import { test, expect } from '@playwright/test';
import { PetApi } from '../api/petApi.js';
import { StoreApi } from '../api/storeApi.js';
import { generatePet, generateOrder } from '../utils/dataFactory.js';

let createdPetIds = []
let createdOrderIds = []


test.afterAll(async ({ request }) => {

    const petApi = new PetApi(request);
    const storeApi = new StoreApi(request);
    // Delete orders first
    for (const orderId of createdOrderIds) {
        const deleteOrderResponse = await storeApi.deleteOrder(orderId);
        expect(deleteOrderResponse.status()).toBe(200);
    }

    for (const id of createdPetIds) {
      const deleteResponse = await petApi.deletePet(id);
      expect(deleteResponse.status()).toBe(200);
    }
  
});

test.describe('Store API - Orders', () => {

  test('Should create orders for 5 created available pets', async ({ request }) => {

    const petApi = new PetApi(request);
    const storeApi = new StoreApi(request);

    //Create 5 available pets
    for (let i = 0; i < 5; i++) {

      const pet = generatePet('available');

      const createResponse = await petApi.createPet(pet);
      expect(createResponse.status()).toBe(200);
      
      const createdPet = await createResponse.json();
      expect(createdPet.status).toBe('available');
      createdPetIds.push(createdPet.id);
    }

    // Create order
    for (let i = 0; i < createdPetIds.length; i++) {
      const pet = createdPetIds[i];
      const order = generateOrder(pet);

      const orderResponse = await storeApi.createOrder(order);
      expect(orderResponse.status()).toBe(200);

      const orderBody = await orderResponse.json();
      createdOrderIds.push(orderBody.id)

      expect(orderBody.petId).toBe(pet);
      expect(orderBody.status).toBe('placed');
      expect(orderBody.complete).toBeTruthy();

      console.log(`
        Order #${i + 1} created:
        `, orderBody)
    }

  });

});
