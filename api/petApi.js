import { ENV } from '../config/env.js';
import fs from 'fs';
import path from 'path';

export class PetApi {
    constructor(request) {
      this.request = request;
    }
  
    async createPet(petData) {
        const url = `${ENV.BASE_URL}/pet`;
        return this.request.post(url, {
            headers: {
                api_key: ENV.API_KEY
          },
          data: petData
        });
    }
      
  
    async getPetById(petId) {
        const url = `${ENV.BASE_URL}/pet/${petId}`;
        return this.request.get(url, {
            headers: {
                api_key: ENV.API_KEY
            }
        });
    }

    async findByStatus(status) {
        const url = `${ENV.BASE_URL}/pet/findByStatus?status=${status}`;
        return this.request.get(url, {
            headers: {
                api_key: ENV.API_KEY
        }
    });
    }

    async deletePet(petId) {
        const url = `${ENV.BASE_URL}/pet/${petId}`
        return this.request.delete(url, {
            headers: {
                api_key: ENV.API_KEY
            }
        });
        }
      

    async uploadImage(petId, fileName) {
        const url = `${ENV.BASE_URL}/pet/${petId}/uploadImage`;
        const filePath = path.resolve(`assets/${fileName}`);

        return this.request.post(url, {
            headers: {
            api_key: ENV.API_KEY
            },
            multipart: {
                additionalMetadata: `Upload for pet ${petId}`,
                file: {
                    name: fileName,
                    mimeType: 'image/jpeg',
                    buffer: fs.readFileSync(filePath)
                }
            }
        });
    }
}