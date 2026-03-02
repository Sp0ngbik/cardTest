import styled from '@emotion/styled';
import { theme } from '../../styles/theme';

const StyledCard = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing.lg};
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
  
  &:hover {
    border-color: ${theme.colors.primary};
    box-shadow: 0 8px 30px ${theme.colors.shadow};
    transform: translateY(-2px);
  }
`;

interface CardProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export const Card = ({ children, onClick }: CardProps) => {
  return <StyledCard onClick={onClick}>{children}</StyledCard>;
};
