import styled from '@emotion/styled';
import { theme } from '../styles/theme';
import { useCartStore } from '../store/cartStore';
import { Select } from './ui/Select';

const SelectorContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  color: ${theme.colors.textSecondary};
  font-size: 14px;
`;

const itemsPerPageOptions = [
  { value: '5', label: '5' },
  { value: '10', label: '10' },
  { value: '20', label: '20' },
];

export const ItemsPerPageSelector = () => {
  const { itemsPerPage, setItemsPerPage } = useCartStore();

  return (
    <SelectorContainer>
      <span>Показывать:</span>
      <Select
        value={itemsPerPage.toString()}
        onChange={(value) => setItemsPerPage(parseInt(value))}
        options={itemsPerPageOptions}
      />
    </SelectorContainer>
  );
};
