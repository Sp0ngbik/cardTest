import styled from '@emotion/styled';
import { theme } from '../../styles/theme';

const StyledSelect = styled.select`
  padding: 10px 16px;
  background: ${theme.colors.surfaceLight};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.md};
  color: ${theme.colors.text};
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px ${theme.colors.shadow};
  }
  
  &:hover {
    border-color: ${theme.colors.primary};
  }
  
  option {
    background: ${theme.colors.surface};
    color: ${theme.colors.text};
  }
`;

interface SelectProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: Array<{ value: T; label: string }>;
}

export const Select = <T extends string>({ value, onChange, options }: SelectProps<T>) => {
  return (
    <StyledSelect value={value} onChange={(e) => onChange(e.target.value as T)}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </StyledSelect>
  );
};
