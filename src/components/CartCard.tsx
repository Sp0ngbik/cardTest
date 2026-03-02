import styled from '@emotion/styled';
import { theme } from '../styles/theme';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import type { Cart } from '../types';

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.md};
`;

const CardTitle = styled.h3`
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: ${theme.colors.text};
`;

const CardId = styled.span`
  background: ${theme.colors.surfaceLight};
  padding: 4px 8px;
  border-radius: ${theme.borderRadius.sm};
  font-size: 12px;
  color: ${theme.colors.primary};
`;

const CartInfo = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.md};
`;

const InfoItem = styled.div`
  font-size: 14px;
  color: ${theme.colors.textSecondary};
`;

const InfoValue = styled.span`
  color: ${theme.colors.text};
  font-weight: 500;
`;

const Total = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: ${theme.colors.primary};
  margin-bottom: ${theme.spacing.md};
`;

interface CartCardProps {
  cart: Cart;
  onViewDetails: (id: number) => void;
}

export const CartCard = ({ cart, onViewDetails }: CartCardProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Корзина #{cart.id}</CardTitle>
        <CardId>ID: {cart.id}</CardId>
      </CardHeader>
      <CartInfo>
        <InfoItem>User ID: <InfoValue>{cart.userId}</InfoValue></InfoItem>
        <InfoItem>Товаров: <InfoValue>{cart.totalProducts}</InfoValue></InfoItem>
        <InfoItem>Единиц: <InfoValue>{cart.totalQuantity}</InfoValue></InfoItem>
      </CartInfo>
      <Total>{cart.total.toFixed(2)} ₽</Total>
      <Button onClick={() => onViewDetails(cart.id)}>
        Подробнее
      </Button>
    </Card>
  );
};
