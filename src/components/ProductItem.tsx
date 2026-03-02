import styled from '@emotion/styled';
import { theme } from '../styles/theme';
import type { Product } from '../types';

const ProductContainer = styled.div`
  display: grid;
  grid-template-columns: 80px 1fr auto;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.md};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.md};
  background: ${theme.colors.surfaceLight};
  transition: all 0.2s ease;
  
  &:hover {
    border-color: ${theme.colors.primary};
    background: ${theme.colors.surface};
  }
`;

const ProductImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: ${theme.borderRadius.sm};
`;

const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

const ProductTitle = styled.h4`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: ${theme.colors.text};
`;

const ProductPrice = styled.span`
  font-size: 14px;
  color: ${theme.colors.textSecondary};
`;

const ProductTotal = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${theme.colors.primary};
`;

const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
`;

const QuantityValue = styled.span`
  width: 40px;
  text-align: center;
  font-weight: 600;
  color: ${theme.colors.text};
`;

const QuantityButton = styled.button`
  width: 32px;
  height: 32px;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.sm};
  background: ${theme.colors.surface};
  color: ${theme.colors.text};
  cursor: pointer;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  
  &:hover {
    background: ${theme.colors.primary};
    border-color: ${theme.colors.primary};
    color: white;
  }
  
  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
`;

const RemoveButton = styled.button`
  padding: 8px 12px;
  background: ${theme.colors.error};
  color: white;
  border: none;
  border-radius: ${theme.borderRadius.sm};
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  margin-left: ${theme.spacing.sm};
  transition: background 0.2s;
  
  &:hover {
    background: #dc2626;
  }
`;

interface ProductItemProps {
  product: Product;
  onQuantityChange: (productId: number, newQuantity: number) => void;
  onRemove: (productId: number) => void;
}

export const ProductItem = ({ product, onQuantityChange, onRemove }: ProductItemProps) => {
  return (
    <ProductContainer>
      <ProductImage src={product.thumbnail} alt={product.title} />
      <ProductInfo>
        <ProductTitle>{product.title}</ProductTitle>
        <ProductPrice>{product.price.toFixed(2)} ₽</ProductPrice>
        <ProductTotal>Скидка: {product.discountPercentage}%</ProductTotal>
        <ProductTotal>
          Итого: {((product.price * product.quantity * (1 - product.discountPercentage / 100))).toFixed(2)} ₽
        </ProductTotal>
      </ProductInfo>
      <QuantityControl>
        <QuantityButton 
          onClick={() => onQuantityChange(product.id, product.quantity - 1)}
          disabled={product.quantity <= 1}
        >
          −
        </QuantityButton>
        <QuantityValue>{product.quantity}</QuantityValue>
        <QuantityButton onClick={() => onQuantityChange(product.id, product.quantity + 1)}>
          +
        </QuantityButton>
        <RemoveButton onClick={() => onRemove(product.id)}>
          Удалить
        </RemoveButton>
      </QuantityControl>
    </ProductContainer>
  );
};
