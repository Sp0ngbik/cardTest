import styled from '@emotion/styled';
import { theme } from '../../styles/theme';

const ErrorWrapper = styled.div`
  padding: ${theme.spacing.lg};
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid ${theme.colors.error};
  border-radius: ${theme.borderRadius.md};
  color: ${theme.colors.error};
  text-align: center;
`;

const Message = styled.p`
  margin: 0;
  font-size: 14px;
`;

const RetryButton = styled.button`
  margin-top: ${theme.spacing.md};
  padding: 8px 16px;
  background: ${theme.colors.error};
  color: white;
  border: none;
  border-radius: ${theme.borderRadius.sm};
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
  
  &:hover {
    background: #dc2626;
  }
`;

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => {
  return (
    <ErrorWrapper>
      <Message>{message}</Message>
      {onRetry && <RetryButton onClick={onRetry}>Повторить</RetryButton>}
    </ErrorWrapper>
  );
};
