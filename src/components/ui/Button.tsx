import styled from '@emotion/styled';
import { theme } from '../../styles/theme';

const StyledButton = styled.button<{ variant?: 'primary' | 'secondary' | 'danger' }>`
  padding: 10px 20px;
  border: none;
  border-radius: ${theme.borderRadius.md};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  
  ${props => {
    switch (props.variant) {
      case 'primary':
        return `
          background: linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.primaryHover});
          color: white;
          box-shadow: 0 4px 12px ${theme.colors.shadow};
          
          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 16px ${theme.colors.shadow};
          }
        `;
      case 'secondary':
        return `
          background: ${theme.colors.surfaceLight};
          color: ${theme.colors.text};
          border: 1px solid ${theme.colors.border};
          
          &:hover {
            background: ${theme.colors.surface};
            border-color: ${theme.colors.primary};
          }
        `;
      case 'danger':
        return `
          background: ${theme.colors.error};
          color: white;
          
          &:hover {
            background: #dc2626;
          }
        `;
      default:
        return '';
    }
  }}
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export const Button = ({ children, variant = 'primary', disabled, onClick, type = 'button' }: ButtonProps) => {
  return (
    <StyledButton variant={variant} disabled={disabled} onClick={onClick} type={type}>
      {children}
    </StyledButton>
  );
};
