import styled from '@emotion/styled';
import { theme } from '../styles/theme';
import { ProductItem } from './ProductItem';
import { useUpdateCart } from '../hooks/useCarts';
import type { Cart, UpdateCartRequest } from '../types';

const DetailContainer = styled.div`
  max-width: 900px;
  margin: 0 auto;
`;

const DetailHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.lg};
  padding-bottom: ${theme.spacing.lg};
  border-bottom: 1px solid ${theme.colors.border};
`;

const DetailTitle = styled.h2`
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: ${theme.colors.text};
`;

const DetailInfo = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.lg};
`;

const InfoCard = styled.div`
  background: ${theme.colors.surfaceLight};
  padding: ${theme.spacing.md};
  border-radius: ${theme.borderRadius.md};
  border: 1px solid ${theme.colors.border};
`;

const InfoLabel = styled.span`
  display: block;
  font-size: 12px;
  color: ${theme.colors.textSecondary};
  margin-bottom: ${theme.spacing.xs};
`;

const InfoValue = styled.span`
  font-size: 18px;
  font-weight: 600;
  color: ${theme.colors.text};
`;

const ProductsSection = styled.div`
  margin-bottom: ${theme.spacing.lg};
`;

const SectionTitle = styled.h3`
  margin-bottom: ${theme.spacing.md};
  font-size: 20px;
  font-weight: 600;
  color: ${theme.colors.text};
`;

const ProductsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

const TotalSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${theme.spacing.lg};
  background: ${theme.colors.surfaceLight};
  border-radius: ${theme.borderRadius.lg};
  border: 1px solid ${theme.colors.border};
`;

const TotalLabel = styled.span`
  font-size: 18px;
  font-weight: 600;
  color: ${theme.colors.text};
`;

const TotalAmount = styled.span`
  font-size: 28px;
  font-weight: 700;
  color: ${theme.colors.primary};
`;

interface CartDetailProps {
  cart: Cart;
}

export const CartDetail = ({ cart }: CartDetailProps) => {
  const { mutate: updateCart } = useUpdateCart();

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) return;

    const updatedProducts = cart.products.map((p) =>
      p.id === productId ? { ...p, quantity: newQuantity } : { ...p }
    );

    updateCart({
      id: cart.id,
      data: {
        merge: true,
        products: updatedProducts,
      } as UpdateCartRequest,
    });
  };

  const handleRemoveProduct = (productId: number) => {
    const updatedProducts = cart.products.map((p) =>
      p.id === productId ? { ...p, quantity: 0 } : { ...p }
    );

    updateCart({
      id: cart.id,
      data: {
        merge: true,
        products: updatedProducts,
      } as UpdateCartRequest,
    });
  };

  return (
    <DetailContainer>
      <DetailHeader>
        <DetailTitle>Корзина #{cart.id}</DetailTitle>
      </DetailHeader>
      <DetailInfo>
        <InfoCard>
          <InfoLabel>ID пользователя</InfoLabel>
          <InfoValue>{cart.userId}</InfoValue>
        </InfoCard>
        <InfoCard>
          <InfoLabel>Количество товаров</InfoLabel>
          <InfoValue>{cart.totalProducts}</InfoValue>
        </InfoCard>
        <InfoCard>
          <InfoLabel>Единиц</InfoLabel>
          <InfoValue>{cart.totalQuantity}</InfoValue>
        </InfoCard>
        <InfoCard>
          <InfoLabel>Скидка</InfoLabel>
          <InfoValue>{cart.discountedTotal.toFixed(2)} ₽</InfoValue>
        </InfoCard>
      </DetailInfo>

      <ProductsSection>
        <SectionTitle>Товары ({cart.products.length})</SectionTitle>
        <ProductsList>
          {cart.products.map((product) => (
            <ProductItem
              key={product.id}
              product={product}
              onQuantityChange={handleQuantityChange}
              onRemove={handleRemoveProduct}
            />
          ))}
        </ProductsList>
      </ProductsSection>

      <TotalSection>
        <TotalLabel>Общая сумма</TotalLabel>
        <TotalAmount>{(cart.total - cart.discountedTotal).toFixed(2)} ₽</TotalAmount>
      </TotalSection>
    </DetailContainer>
  );
};
