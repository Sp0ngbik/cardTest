import styled from '@emotion/styled';
import { theme } from '../styles/theme';
import { Button } from './ui/Button';
import { useCartStore } from '../store/cartStore';

const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.xl};
  flex-wrap: wrap;
`;

const PageInfo = styled.span`
  color: ${theme.colors.textSecondary};
  font-size: 14px;
  margin: 0 ${theme.spacing.md};
`;

interface PaginationProps {
  total: number;
  limit: number;
}

export const Pagination = ({ total, limit }: PaginationProps) => {
  const { currentPage, setPage } = useCartStore();
  const totalPages = Math.ceil(total / limit);
  const startPage = Math.max(0, currentPage - 2);
  const endPage = Math.min(totalPages - 1, currentPage + 2);

  if (totalPages <= 1) return null;

  return (
    <PaginationContainer>
      <Button 
        variant="secondary" 
        onClick={() => setPage(currentPage - 1)}
        disabled={currentPage === 0}
      >
        ← Назад
      </Button>
      
      {startPage > 0 && (
        <>
          <Button variant="secondary" onClick={() => setPage(0)}>1</Button>
          {startPage > 1 && <span>...</span>}
        </>
      )}

      {Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i).map((page) => (
        <Button
          key={page}
          variant={page === currentPage ? 'primary' : 'secondary'}
          onClick={() => setPage(page)}
        >
          {page + 1}
        </Button>
      ))}

      {endPage < totalPages - 1 && (
        <>
          {endPage < totalPages - 2 && <span>...</span>}
          <Button variant="secondary" onClick={() => setPage(totalPages - 1)}>
            {totalPages}
          </Button>
        </>
      )}

      <Button 
        variant="secondary" 
        onClick={() => setPage(currentPage + 1)}
        disabled={currentPage === totalPages - 1}
      >
        Вперёд →
      </Button>
      
      <PageInfo>
        Страница {currentPage + 1} из {totalPages}
      </PageInfo>
    </PaginationContainer>
  );
};
