import { ENV } from '../config/env.js';

export class StoreApi {
  constructor(request) {
    this.request = request;
  }

  async createOrder(orderData) {
    const url = `${ENV.BASE_URL}/store/order`;
    return this.request.post(url, {
      headers: {
        api_key: ENV.API_KEY
      },
      data: orderData
    });
  }

  async deleteOrder(orderId) {
    const url = `${ENV.BASE_URL}/store/order/${orderId}`;
    return this.request.delete(url, {
      headers: {
        api_key: ENV.API_KEY
      }
    });
  }
  
}
