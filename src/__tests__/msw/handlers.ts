import { http, HttpResponse } from 'msw';
import type { Cart, CartsResponse } from '../../types';

const mockCart: Cart = {
  id: 1,
  userId: 5,
  products: [
    {
      id: 1,
      title: 'iPhone 9',
      price: 549,
      quantity: 1,
      total: 549,
      discountPercentage: 12.96,
      discountedPrice: 478,
      thumbnail: 'https://i.dummyjson.com/data/products/1/thumbnail.jpg',
    },
    {
      id: 2,
      title: 'iPhone X',
      price: 899,
      quantity: 2,
      total: 1798,
      discountPercentage: 17.94,
      discountedPrice: 737,
      thumbnail: 'https://i.dummyjson.com/data/products/2/thumbnail.jpg',
    },
  ],
  total: 2347,
  discountedTotal: 1215,
  totalProducts: 2,
  totalQuantity: 3,
};

const mockCartsResponse: CartsResponse = {
  carts: [
    mockCart,
    {
      ...mockCart,
      id: 2,
      userId: 3,
      total: 1500,
      discountedTotal: 800,
    },
    {
      ...mockCart,
      id: 3,
      userId: 7,
      total: 3500,
      discountedTotal: 2000,
    },
  ],
  total: 30,
  skip: 0,
  limit: 10,
};

export const handlers = [
  http.get('https://dummyjson.com/carts', ({ request }) => {
    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get('limit') || '10');
    const skip = parseInt(url.searchParams.get('skip') || '0');

    return HttpResponse.json({
      ...mockCartsResponse,
      skip,
      limit,
    });
  }),

  http.get('https://dummyjson.com/carts/:id', ({ params }) => {
    const id = parseInt(params.id as string);

    if (id === 1) {
      return HttpResponse.json(mockCart);
    }

    return HttpResponse.json(
      { message: 'Cart not found' },
      { status: 404 }
    );
  }),

  http.put('https://dummyjson.com/carts/:id', async ({ params }) => {
    const id = parseInt(params.id as string);

    if (id === 1) {
      return HttpResponse.json(mockCart);
    }

    return HttpResponse.json(
      { message: 'Failed to update cart' },
      { status: 500 }
    );
  }),
];
