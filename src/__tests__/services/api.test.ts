import { describe, it, expect, beforeEach } from 'vitest';
import { api } from '../../services/api';
import { setupServer } from 'msw/node';
import { handlers } from '../msw/handlers';

const server = setupServer(...handlers);

describe('API Service', () => {
  beforeEach(() => {
    server.resetHandlers();
  });

  describe('getCarts', () => {
    it('should return carts list', async () => {
      const result = await api.getCarts(10, 0);

      expect(result).toHaveProperty('carts');
      expect(result).toHaveProperty('total');
      expect(result.carts).toBeInstanceOf(Array);
      expect(result.carts.length).toBeGreaterThan(0);
    });

    it('should handle pagination parameters', async () => {
      const result = await api.getCarts(5, 10);

      expect(result.limit).toBe(5);
      expect(result.skip).toBe(10);
    });

    it('should handle large pagination', async () => {
      const result = await api.getCarts(9999, 9999);

      expect(result).toHaveProperty('carts');
      expect(result.carts).toEqual([]);
    });
  });

  describe('getCartById', () => {
    it('should return cart by id', async () => {
      const result = await api.getCartById(1);

      expect(result).toHaveProperty('id');
      expect(result).toHaveProperty('products');
      expect(result).toHaveProperty('total');
      expect(result.id).toBe(1);
    });

    it('should throw 404 error for non-existent cart', async () => {
      await expect(api.getCartById(999)).rejects.toThrow();
    });
  });

  describe('updateCart', () => {
    it('should update cart successfully', async () => {
      const data = {
        merge: true,
        products: [
          { id: 1, quantity: 5 },
        ],
      };

      const result = await api.updateCart(1, data);

      expect(result).toHaveProperty('id');
    });

    it('should throw error on update failure', async () => {
      const data = {
        merge: true,
        products: [],
      };

      await expect(api.updateCart(999, data)).rejects.toThrow();
    });
  });
});
