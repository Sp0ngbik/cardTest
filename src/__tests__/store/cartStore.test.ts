import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCartStore } from '../../store/cartStore';

describe('Cart Store', () => {
  beforeEach(() => {
    const { result } = renderHook(() => useCartStore());
    act(() => {
      result.current.resetPagination();
      result.current.setItemsPerPage(10);
      result.current.setSortBy('id');
      result.current.setSortOrder('asc');
    });
  });

  it('should have default state', () => {
    const { result } = renderHook(() => useCartStore());

    expect(result.current.currentPage).toBe(0);
    expect(result.current.itemsPerPage).toBe(10);
    expect(result.current.sortBy).toBe('id');
    expect(result.current.sortOrder).toBe('asc');
  });

  it('should set current page', () => {
    const { result } = renderHook(() => useCartStore());

    act(() => {
      result.current.setPage(2);
    });

    expect(result.current.currentPage).toBe(2);
  });

  it('should set items per page and reset current page', () => {
    const { result } = renderHook(() => useCartStore());

    act(() => {
      result.current.setPage(5);
    });

    act(() => {
      result.current.setItemsPerPage(20);
    });

    expect(result.current.itemsPerPage).toBe(20);
    expect(result.current.currentPage).toBe(0);
  });

  it('should set sort by field', () => {
    const { result } = renderHook(() => useCartStore());

    act(() => {
      result.current.setSortBy('total');
    });

    expect(result.current.sortBy).toBe('total');
  });

  it('should set sort order', () => {
    const { result } = renderHook(() => useCartStore());

    act(() => {
      result.current.setSortOrder('desc');
    });

    expect(result.current.sortOrder).toBe('desc');
  });

  it('should reset pagination', () => {
    const { result } = renderHook(() => useCartStore());

    act(() => {
      result.current.setPage(10);
      result.current.setItemsPerPage(20);
    });

    act(() => {
      result.current.resetPagination();
    });

    expect(result.current.currentPage).toBe(0);
    expect(result.current.itemsPerPage).toBe(20);
  });

  it('should persist state across hook instances', () => {
    const { result: result1 } = renderHook(() => useCartStore());
    const { result: result2 } = renderHook(() => useCartStore());

    act(() => {
      result1.current.setPage(3);
    });

    expect(result2.current.currentPage).toBe(3);
  });
});
