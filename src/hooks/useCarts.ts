import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import {api} from '../services/api';
import {useCartStore} from '../store/cartStore';
import type {Cart, CartsResponse, UpdateCartRequest} from '../types';

export const useCarts = () => {
  const {currentPage, itemsPerPage, sortBy, sortOrder} = useCartStore();

  return useQuery({
    queryKey: ['carts', currentPage, itemsPerPage, sortBy, sortOrder],
    queryFn: ({signal}) => api.getCarts(itemsPerPage, currentPage * itemsPerPage, signal),
    staleTime: 5 * 60 * 1000,
  });
};

export const useCart = (id: number) => {
  return useQuery({
    queryKey: ['cart', id],
    queryFn: () => api.getCartById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

export const useUpdateCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({id, data}: { id: number; data: UpdateCartRequest }) =>
      api.updateCart(id, data),

    onMutate: async ({id, data}) => {
      await queryClient.cancelQueries({queryKey: ['cart', id]});

      const previousCart = queryClient.getQueryData<Cart>(['cart', id]);

      queryClient.setQueryData<Cart>(['cart', id], (old) => {
        if (!old) return old;

        const productsMap = new Map<number, number>();
        data.products.forEach((product) => {
          productsMap.set(product.id, product.quantity);
        });

        const updatedProducts = old.products.flatMap((product) => {
          const newQuantity = productsMap.get(product.id);
          if (newQuantity === undefined || newQuantity <= 0) {
            return [];
          }
          return [{
            ...product,
            quantity: newQuantity,
          }];
        });

        const total = updatedProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0);
        const discountedTotal = updatedProducts.reduce((sum, p) => {
          const productTotal = p.price * p.quantity;
          const productDiscount = productTotal * (p.discountPercentage / 100);
          return sum + productDiscount;
        }, 0);
        const totalQuantity = updatedProducts.reduce((sum, p) => sum + p.quantity, 0);
        const totalProducts = updatedProducts.length;
        return {
          ...old,
          products: updatedProducts,
          totalProducts,
          totalQuantity,
          total,
          discountedTotal,
        };
      });

      return {previousCart};
    },

    onError: (_, variables, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(['cart', variables.id], context.previousCart);
      }
    },

    onSuccess: (updatedCart, {id}) => {
      const cacheData = queryClient.getQueryCache().findAll({queryKey: ['carts']});
      cacheData.forEach((query) => {
        const data = query.state.data as CartsResponse | undefined;
        if (data) {
          queryClient.setQueryData(query.queryKey, {
            ...data,
            carts: data.carts.map((cart) =>
              cart.id === id ? updatedCart : cart
            ),
          });
        }
      });
    },

    onSettled: () => {
    },
  });
};
