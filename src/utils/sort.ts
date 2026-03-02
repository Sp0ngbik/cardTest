import type {Cart, SortField, SortOrder} from '../types';

export const sortCarts = (
  carts: Cart[],
  sortBy: SortField,
  sortOrder: SortOrder
): Cart[] => {
  return [...carts].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'id':
        comparison = a.id - b.id;
        break;
      case 'total':
        comparison = a.total - b.total;
        break;
      case 'productsCount':
        comparison = a.totalProducts - b.totalProducts;
        break;
      case 'userId':
        comparison = a.userId - b.userId;
        break;
      case 'date':
        comparison = a.id - b.id;
        break;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });
};
