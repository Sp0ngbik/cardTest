import { create } from 'zustand';
import type { SortField, SortOrder } from '../types';

interface CartStoreState {
  currentPage: number;
  itemsPerPage: number;
  sortBy: SortField;
  sortOrder: SortOrder;
}

interface CartStoreActions {
  setPage: (page: number) => void;
  setItemsPerPage: (limit: number) => void;
  setSortBy: (field: SortField) => void;
  setSortOrder: (order: SortOrder) => void;
  resetPagination: () => void;
  initializeFromURL: () => void;
}

interface CartStore extends CartStoreState, CartStoreActions {}

const getInitialState = () => {
  const params = new URLSearchParams(window.location.search);
  return {
    currentPage: parseInt(params.get('page') || '0'),
    itemsPerPage: parseInt(params.get('limit') || '10'),
    sortBy: (params.get('sortBy') as SortField) || 'id',
    sortOrder: (params.get('sortOrder') as SortOrder) || 'asc',
  };
};

export const useCartStore = create<CartStore>((set) => ({
  ...getInitialState(),

  // Actions
  setPage: (page) => set({ currentPage: page }),
  setItemsPerPage: (limit) => set({ itemsPerPage: limit, currentPage: 0 }),
  setSortBy: (field) => set({ sortBy: field }),
  setSortOrder: (order) => set({ sortOrder: order }),
  resetPagination: () => set({ currentPage: 0 }),
  initializeFromURL: () => set(getInitialState()),
}));
