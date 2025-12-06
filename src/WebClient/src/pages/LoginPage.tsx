import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { LoginForm } from '../components/Auth/LoginForm';
import { Layout } from '../components/Layout/Layout';
import { Box, Typography, Alert } from '@mui/material';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, error, clearError } = useAuthStore();
  
  const message = location.state?.message;

  // Если уже авторизован - редирект на главную
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  // Очищаем ошибку при размонтировании
  useEffect(() => {
    return () => {
      clearError();
    };
  }, [clearError]);

  return (
    <Layout>
      <Box sx={{ maxWidth: 400, mx: 'auto', mt: 4 }}>
        <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 700, color: 'primary.dark' }}>
          Вход в систему
        </Typography>
        
        <Typography variant="body1" align="center" color="textSecondary" paragraph sx={{ mb: 3 }}>
          Введите ваши учетные данные для доступа к карте доступности
        </Typography>

        {message && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {message}
          </Alert>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <LoginForm />
      </Box>
    </Layout>
  );
};