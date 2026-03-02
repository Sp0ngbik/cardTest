import { axiosInstance } from './axios';
import type { Cart, CartsResponse, UpdateCartRequest } from '../types';

export const api = {
  async getCarts(
    limit: number = 10,
    skip: number = 0,
    signal?: AbortSignal
  ): Promise<CartsResponse> {
    const response = await axiosInstance.get('/carts', {
      params: {limit, skip},
      signal,
    });
    return response.data;
  },

  async getCartById(id: number): Promise<Cart> {
    const response = await axiosInstance.get(`/carts/${id}`);
    return response.data;
  },

  async updateCart(id: number, data: UpdateCartRequest): Promise<Cart> {
    const response = await axiosInstance.put(`/carts/${id}`, data);
    return response.data;
  },
};
