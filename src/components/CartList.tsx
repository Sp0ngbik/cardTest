import styled from '@emotion/styled';
import { theme } from '../styles/theme';
import { CartCard } from './CartCard';
import { sortCarts } from '../utils/sort';
import { useCartStore } from '../store/cartStore';
import type { Cart } from '../types';

const ListContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: ${theme.spacing.lg};
  margin-bottom: ${theme.spacing.xl};
`;

interface CartListProps {
  carts: Cart[];
  onViewDetails: (id: number) => void;
}

export const CartList = ({ carts, onViewDetails }: CartListProps) => {
  const { sortBy, sortOrder } = useCartStore();
  const sortedCarts = sortCarts(carts, sortBy, sortOrder);
  return (
    <ListContainer>
      {sortedCarts.map((cart) => (
        <CartCard key={cart.id} cart={cart} onViewDetails={onViewDetails} />
      ))}
    </ListContainer>
  );
};
