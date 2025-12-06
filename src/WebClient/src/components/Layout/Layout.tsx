import React from 'react';
import { Container } from '@mui/material';
import { Header } from './Header';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Header />
      <Container maxWidth="xl" sx={{ mt: 3, mb: 3, minHeight: 'calc(100vh - 64px - 48px)' }}>
        {children}
      </Container>
    </>
  );
};