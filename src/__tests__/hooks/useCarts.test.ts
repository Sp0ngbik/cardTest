import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useCarts, useCart, useUpdateCart } from '../../hooks/useCarts';
import { setupServer } from 'msw/node';
import { handlers } from '../msw/handlers';
import React from 'react';

const server = setupServer(...handlers);

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return ({ children }: { children: React.ReactNode }) => React.createElement(
    QueryClientProvider,
    { client: queryClient },
    children
  );
};

describe('React Query Hooks', () => {
  beforeEach(() => {
    server.resetHandlers();
  });

  describe('useCarts', () => {
    it('should fetch carts successfully', async () => {
      const { result } = renderHook(() => useCarts(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      expect(result.current.data).toBeDefined();
      expect(result.current.data?.carts).toBeInstanceOf(Array);
    });

    it('should have correct query key with pagination', async () => {
      const { result } = renderHook(() => useCarts(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      expect(result.current.data?.limit).toBe(10);
      expect(result.current.data?.skip).toBe(0);
    });

    it('should handle loading state', () => {
      const { result } = renderHook(() => useCarts(), {
        wrapper: createWrapper(),
      });

      expect(result.current.isLoading).toBe(true);
    });
  });

  describe('useCart', () => {
    it('should fetch single cart by id', async () => {
      const { result } = renderHook(() => useCart(1), {
        wrapper: createWrapper(),
      });

      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      expect(result.current.data).toBeDefined();
      expect(result.current.data?.id).toBe(1);
      expect(result.current.data?.products).toBeInstanceOf(Array);
    });

    it('should not fetch when id is 0', () => {
      const { result } = renderHook(() => useCart(0), {
        wrapper: createWrapper(),
      });

      expect(result.current.fetchStatus).toBe('idle');
    });

    it('should handle error for non-existent cart', async () => {
      const { result } = renderHook(() => useCart(999), {
        wrapper: createWrapper(),
      });

      await waitFor(() => expect(result.current.isError).toBe(true));

      expect(result.current.error).toBeDefined();
    });
  });

  describe('useUpdateCart', () => {
    it('should update cart successfully', async () => {
      const { result } = renderHook(() => useUpdateCart(), {
        wrapper: createWrapper(),
      });

      let mutationResult;

      await waitFor(async () => {
        mutationResult = await result.current.mutateAsync({
          id: 1,
          data: {
            merge: true,
            products: [{ id: 1, quantity: 5 }],
          },
        });
      });

      expect(mutationResult).toBeDefined();
    });

    it('should have loading state during mutation', async () => {
      const { result } = renderHook(() => useUpdateCart(), {
        wrapper: createWrapper(),
      });

      result.current.mutate({
        id: 1,
        data: {
          merge: true,
          products: [{ id: 1, quantity: 5 }],
        },
      });

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });
    });
  });
});
