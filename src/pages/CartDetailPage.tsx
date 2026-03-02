import styled from '@emotion/styled';
import { theme } from '../styles/theme';
import { useCart } from '../hooks/useCarts';
import { CartDetail } from '../components/CartDetail';
import { Loader } from '../components/ui/Loader';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { Button } from '../components/ui/Button';
import { useNavigate, useParams } from 'react-router-dom';

const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing.xl};
`;

const Header = styled.div`
  margin-bottom: ${theme.spacing.lg};
`;

export const CartDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const cartId = id ? parseInt(id) : 0;
  const { data: cart, isLoading, error, refetch } = useCart(cartId);

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <PageContainer>
        <ErrorMessage message={error.message} onRetry={() => refetch()} />
        <Header>
          <Button variant="secondary" onClick={() => navigate('/')}>
            ← Назад к списку
          </Button>
        </Header>
      </PageContainer>
    );
  }

  if (!cart) {
    return null;
  }

  return (
    <PageContainer>
      <Header>
        <Button variant="secondary" onClick={() => navigate('/')}>
          ← Назад к списку
        </Button>
      </Header>

      <CartDetail cart={cart} />
    </PageContainer>
  );
};
