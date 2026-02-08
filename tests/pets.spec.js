import { test, expect } from '@playwright/test';
import { PetApi } from '../api/petApi.js';
import { generatePet } from '../utils/dataFactory.js';

let createdPetIds = []

test.afterAll(async ({ request }) => {

    const petApi = new PetApi(request);
  
    for (const id of createdPetIds) {
      const deleteResponse = await petApi.deletePet(id);
      expect(deleteResponse.status()).toBe(200);
    }
  
});
  

test.describe('Pet API - Creation and Retrieval', () => {

  test('Should create pets and retrieve sold pet', async ({ request }) => {

    const petApi = new PetApi(request);
    const createdPets = [];
    

    // Create 5 available
    for (let i = 0; i < 5; i++) {
      const pet = generatePet('available');
      const response = await petApi.createPet(pet);
      expect(response.status()).toBe(200);

      const body = await response.json();
      expect(body.status).toBe('available');

      createdPets.push(body);
      createdPetIds.push(body.id);
    }

    // Create 4 pending
    for (let i = 0; i < 4; i++) {
      const pet = generatePet('pending');
      const response = await petApi.createPet(pet);
      expect(response.status()).toBe(200);

      const body = await response.json();
      expect(body.status).toBe('pending');

      createdPets.push(body);
      createdPetIds.push(body.id);
    }

    // Create 1 sold
    const soldPet = generatePet('sold');
    const soldResponse = await petApi.createPet(soldPet);
    expect(soldResponse.status()).toBe(200);

    const soldBody = await soldResponse.json();
    expect(soldBody.status).toBe('sold');

    createdPets.push(soldBody);
    createdPetIds.push(soldBody.id);

    for (let i = 0; i < createdPetIds.length; i++) {
      const pet = createdPetIds[i];
      const fileName = `dog${i + 1}.jpg`;

      // Upload image
      const uploadResponse = await petApi.uploadImage(pet, fileName);
      expect(uploadResponse.status()).toBe(200);

      const uploadBody = await uploadResponse.json();
      expect(uploadBody.message).toContain('uploaded');

      console.log(
        `Uploaded Photo:
         
        Pet ${pet} - ${fileName} → ${uploadBody.message}
        `
      );
      
    }

    const soldListResponse = await petApi.findByStatus('sold');
    expect(soldListResponse.status()).toBe(200);

    const soldPets = await soldListResponse.json();

    const soldPetMatched = soldPets.filter(p =>
        createdPetIds.includes(p.id)
    );

    console.log(`All sold pet info
`, soldPetMatched)

  });

});
