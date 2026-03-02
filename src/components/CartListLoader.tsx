import styled from '@emotion/styled';
import { theme } from '../styles/theme';
import { useCartStore } from '../store/cartStore';

const LoaderGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: ${theme.spacing.lg};
  margin-bottom: ${theme.spacing.xl};
`;

const SkeletonCard = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing.lg};
  height: 200px;
  animation: pulse 1.5s ease-in-out infinite;

  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
`;

export const CartListLoader = () => {
  const { itemsPerPage } = useCartStore();

  return (
    <LoaderGrid>
      {Array.from({ length: itemsPerPage }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </LoaderGrid>
  );
};
