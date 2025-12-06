import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  Link,
  Alert,
  Grid,
  IconButton,
  InputAdornment,
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Visibility, VisibilityOff, Person, Email, Lock } from '@mui/icons-material';
import { Layout } from '../components/Layout/Layout';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    login: '',
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Валидация
    if (formData.password !== formData.confirmPassword) {
      setError('Пароли не совпадают');
      return;
    }
    
    if (formData.password.length < 8) {
      setError('Пароль должен содержать минимум 8 символов');
      return;
    }

    setLoading(true);

    try {
      // TODO: Заменить на реальный вызов API
      // await authApi.register(formData);
      
      // Имитация успешной регистрации
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Переходим на страницу входа
      navigate('/login', { 
        state: { message: 'Регистрация успешна! Теперь войдите в систему.' } 
      });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка регистрации');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Box sx={{ maxWidth: 800, mx: 'auto' }}>
        <Typography variant="h3" align="center" gutterBottom sx={{ fontWeight: 700, color: 'primary.dark' }}>
          Регистрация в Социальном навигаторе
        </Typography>
        
        <Typography variant="body1" align="center" color="textSecondary" paragraph sx={{ mb: 4 }}>
          Присоединяйтесь к сообществу и помогайте создавать карту доступности
        </Typography>

        <Grid container spacing={4}>
          {/* Левая колонка - форма */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5" align="center" gutterBottom>
                  Создать аккаунт
                </Typography>

                {error && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                  </Alert>
                )}

                <form onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="ФИО"
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    margin="normal"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person />
                        </InputAdornment>
                      ),
                    }}
                  />
                  
                  <TextField
                    fullWidth
                    label="Логин"
                    value={formData.login}
                    onChange={(e) => setFormData({...formData, login: e.target.value})}
                    margin="normal"
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person />
                        </InputAdornment>
                      ),
                    }}
                  />
                  
                  <TextField
                    fullWidth
                    label="Email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    margin="normal"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Email />
                        </InputAdornment>
                      ),
                    }}
                  />
                  
                  <TextField
                    fullWidth
                    label="Пароль"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    margin="normal"
                    required
                    helperText="Минимум 8 символов"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                  
                  <TextField
                    fullWidth
                    label="Подтвердите пароль"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                    margin="normal"
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            edge="end"
                          >
                            {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />

                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    color="primary"
                    size="large"
                    sx={{ mt: 3, mb: 2 }}
                    disabled={loading}
                  >
                    {loading ? 'Регистрация...' : 'Зарегистрироваться'}
                  </Button>
                </form>

                <Box textAlign="center">
                  <Typography variant="body2" color="textSecondary">
                    Уже есть аккаунт?{' '}
                    <Link component={RouterLink} to="/login" sx={{ fontWeight: 500 }}>
                      Войти
                    </Link>
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Правая колонка - информация */}
          <Grid item xs={12} md={6}>
            <Card sx={{ backgroundColor: 'primary.light', color: 'white', height: '100%' }}>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
                  Преимущества регистрации
                </Typography>
                
                <Box sx={{ mt: 3 }}>
                  <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box component="span" sx={{ 
                      backgroundColor: 'white', 
                      color: 'primary.main',
                      borderRadius: '50%',
                      width: 30,
                      height: 30,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mr: 2,
                      fontWeight: 'bold'
                    }}>
                      1
                    </Box>
                    Добавляйте объекты
                  </Typography>
                  <Typography variant="body2" sx={{ ml: 7, mb: 3 }}>
                    Помогите другим найти доступные места в городе
                  </Typography>

                  <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box component="span" sx={{ 
                      backgroundColor: 'white', 
                      color: 'primary.main',
                      borderRadius: '50%',
                      width: 30,
                      height: 30,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mr: 2,
                      fontWeight: 'bold'
                    }}>
                      2
                    </Box>
                    Оставляйте отзывы
                  </Typography>
                  <Typography variant="body2" sx={{ ml: 7, mb: 3 }}>
                    Делитесь своим опытом посещения объектов
                  </Typography>

                  <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box component="span" sx={{ 
                      backgroundColor: 'white', 
                      color: 'primary.main',
                      borderRadius: '50%',
                      width: 30,
                      height: 30,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mr: 2,
                      fontWeight: 'bold'
                    }}>
                      3
                    </Box>
                    Получайте репутацию
                  </Typography>
                  <Typography variant="body2" sx={{ ml: 7, mb: 3 }}>
                    Чем больше вы помогаете, тем выше ваш статус в сообществе
                  </Typography>

                  <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box component="span" sx={{ 
                      backgroundColor: 'white', 
                      color: 'primary.main',
                      borderRadius: '50%',
                      width: 30,
                      height: 30,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mr: 2,
                      fontWeight: 'bold'
                    }}>
                      4
                    </Box>
                    Станьте модератором
                  </Typography>
                  <Typography variant="body2" sx={{ ml: 7 }}>
                    Активные пользователи могут получить права модератора
                  </Typography>
                </Box>

                <Box sx={{ mt: 4, p: 2, backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: 2 }}>
                  <Typography variant="body2" align="center">
                    Регистрируясь, вы соглашаетесь с нашими правилами и политикой конфиденциальности
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Layout>
  );
};