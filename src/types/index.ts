export interface Product {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
  discountPercentage: number;
  discountedPrice: number;
  thumbnail: string;
}

export interface Cart {
  id: number;
  userId: number;
  products: Product[];
  total: number;
  discountedTotal: number;
  totalProducts: number;
  totalQuantity: number;
}

export interface CartsResponse {
  carts: Cart[];
  total: number;
  skip: number;
  limit: number;
}

export interface UpdateCartRequest {
  merge: boolean;
  products: Array<{
    id: number;
    quantity: number;
  }>;
}

export type SortField = 'id' | 'total' | 'productsCount' | 'userId' | 'date';
export type SortOrder = 'asc' | 'desc';
