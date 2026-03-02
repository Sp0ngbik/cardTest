import { describe, it, expect } from 'vitest';
import { sortCarts } from '../../utils/sort';
import type { Cart } from '../../types';

const mockCarts: Cart[] = [
  {
    id: 3,
    userId: 7,
    products: [],
    total: 3500,
    discountedTotal: 2000,
    totalProducts: 5,
    totalQuantity: 10,
  },
  {
    id: 1,
    userId: 5,
    products: [],
    total: 2347,
    discountedTotal: 1215,
    totalProducts: 2,
    totalQuantity: 3,
  },
  {
    id: 2,
    userId: 3,
    products: [],
    total: 1500,
    discountedTotal: 800,
    totalProducts: 3,
    totalQuantity: 7,
  },
];

describe('Sort Carts', () => {
  it('should sort by id ascending', () => {
    const result = sortCarts(mockCarts, 'id', 'asc');

    expect(result[0].id).toBe(1);
    expect(result[1].id).toBe(2);
    expect(result[2].id).toBe(3);
  });

  it('should sort by id descending', () => {
    const result = sortCarts(mockCarts, 'id', 'desc');

    expect(result[0].id).toBe(3);
    expect(result[1].id).toBe(2);
    expect(result[2].id).toBe(1);
  });

  it('should sort by total ascending', () => {
    const result = sortCarts(mockCarts, 'total', 'asc');

    expect(result[0].total).toBe(1500);
    expect(result[1].total).toBe(2347);
    expect(result[2].total).toBe(3500);
  });

  it('should sort by total descending', () => {
    const result = sortCarts(mockCarts, 'total', 'desc');

    expect(result[0].total).toBe(3500);
    expect(result[1].total).toBe(2347);
    expect(result[2].total).toBe(1500);
  });

  it('should sort by products count ascending', () => {
    const result = sortCarts(mockCarts, 'productsCount', 'asc');

    expect(result[0].totalProducts).toBe(2);
    expect(result[1].totalProducts).toBe(3);
    expect(result[2].totalProducts).toBe(5);
  });

  it('should sort by products count descending', () => {
    const result = sortCarts(mockCarts, 'productsCount', 'desc');

    expect(result[0].totalProducts).toBe(5);
    expect(result[1].totalProducts).toBe(3);
    expect(result[2].totalProducts).toBe(2);
  });

  it('should sort by userId ascending', () => {
    const result = sortCarts(mockCarts, 'userId', 'asc');

    expect(result[0].userId).toBe(3);
    expect(result[1].userId).toBe(5);
    expect(result[2].userId).toBe(7);
  });

  it('should handle empty array', () => {
    const result = sortCarts([], 'id', 'asc');

    expect(result).toEqual([]);
  });

  it('should handle single item array', () => {
    const singleItem = [mockCarts[0]];
    const result = sortCarts(singleItem, 'id', 'asc');

    expect(result).toEqual(singleItem);
  });

  it('should not mutate original array', () => {
    const original = [...mockCarts];
    sortCarts(mockCarts, 'total', 'desc');

    expect(mockCarts).toEqual(original);
  });
});
