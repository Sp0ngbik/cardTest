import styled from '@emotion/styled';
import { theme } from '../styles/theme';
import { useCarts } from '../hooks/useCarts';
import { useCartStore } from '../store/cartStore';
import { SortControls } from '../components/SortControls';
import { CartList } from '../components/CartList';
import { Pagination } from '../components/Pagination';
import { CartListLoader } from '../components/CartListLoader';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { useNavigate } from 'react-router-dom';

const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing.xl};
`;

const PageHeader = styled.div`
  margin-bottom: ${theme.spacing.xl};
`;

const PageTitle = styled.h1`
  margin: 0;
  font-size: 32px;
  font-weight: 700;
  color: ${theme.colors.text};
`;

export const CartsListPage = () => {
  const navigate = useNavigate();
  const { data, isLoading, error, refetch } = useCarts();
  const { itemsPerPage } = useCartStore();

  if (error) {
    return (
      <PageContainer>
        <ErrorMessage message={error.message} onRetry={() => refetch()} />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Корзины пользователей</PageTitle>
      </PageHeader>

      <SortControls />

      {isLoading ? (
        <CartListLoader />
      ) : (
        data && <CartList carts={data.carts} onViewDetails={(id) => navigate(`/carts/${id}`)} />
      )}

      <Pagination total={data?.total || 0} limit={itemsPerPage} />
    </PageContainer>
  );
};
