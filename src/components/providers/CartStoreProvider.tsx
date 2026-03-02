import { useEffect } from 'react';
import { useCartStore } from '../../store/cartStore';

export const CartStoreProvider = ({ children }: { children: React.ReactNode }) => {
  const store = useCartStore();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set('page', store.currentPage.toString());
    params.set('limit', store.itemsPerPage.toString());
    params.set('sortBy', store.sortBy);
    params.set('sortOrder', store.sortOrder);
    window.history.replaceState({}, '', `?${params.toString()}`);
  }, [store.currentPage, store.itemsPerPage, store.sortBy, store.sortOrder]);

  return <>{children}</>;
};
