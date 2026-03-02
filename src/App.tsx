import styled from '@emotion/styled';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CartsListPage } from './pages/CartsListPage';
import { CartDetailPage } from './pages/CartDetailPage';
import { CartStoreProvider } from './components/providers/CartStoreProvider';
import { theme } from './styles/theme';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const AppContainer = styled.div`
  min-height: 100vh;
  background: ${theme.colors.background};
  color: ${theme.colors.text};
  font-family: ${theme.fonts.primary};
`;

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <CartStoreProvider>
          <AppContainer>
            <Routes>
              <Route path="/" element={<CartsListPage />} />
              <Route path="/carts/:id" element={<CartDetailPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AppContainer>
        </CartStoreProvider>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
