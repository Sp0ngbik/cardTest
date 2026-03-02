import styled from '@emotion/styled';
import { theme } from '../styles/theme';
import { useCartStore } from '../store/cartStore';
import type { SortField } from '../types';
import { Select } from './ui/Select';
import { Button } from './ui/Button';
import { ItemsPerPageSelector } from './ItemsPerPageSelector';

const SortContainer = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: ${theme.spacing.lg};
`;

const Label = styled.span`
  color: ${theme.colors.textSecondary};
  font-size: 14px;
`;

const sortOptions = [
  { value: 'id', label: 'ID' },
  { value: 'total', label: 'Сумма' },
  { value: 'productsCount', label: 'Кол-во товаров' },
  { value: 'userId', label: 'ID пользователя' },
];

export const SortControls = () => {
  const { sortBy, sortOrder, setSortBy, setSortOrder } = useCartStore();

  return (
    <SortContainer>
      <Label>Сортировка:</Label>
      <Select
        value={sortBy}
        onChange={(value) => setSortBy(value as SortField)}
        options={sortOptions}
      />
      <Button variant="secondary" onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}>
        {sortOrder === 'asc' ? '↑ По возрастанию' : '↓ По убыванию'}
      </Button>
      <ItemsPerPageSelector />
    </SortContainer>
  );
};
