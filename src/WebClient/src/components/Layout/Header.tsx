import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Chip,
} from '@mui/material';
import { Menu as MenuIcon, Map as MapIcon, AddLocation, AccountCircle } from '@mui/icons-material';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleClose();
    navigate('/login');
  };

  const getUserInitials = () => {
    if (!user?.fullName) return user?.login?.charAt(0).toUpperCase() || 'П';
    return user.fullName
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase();
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: 'primary.main' }}>
      <Toolbar>
        <IconButton 
          edge="start" 
          color="inherit" 
          sx={{ mr: 2 }}
          component={Link}
          to="/"
        >
          <MapIcon />
        </IconButton>
        
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
          Социальный навигатор
        </Typography>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, alignItems: 'center' }}>
          <Button 
            color="inherit" 
            component={Link} 
            to="/"
            sx={{ fontWeight: 500 }}
          >
            Карта
          </Button>
          
          <Button 
            color="inherit" 
            component={Link} 
            to="/objects"
            sx={{ fontWeight: 500 }}
          >
            Объекты
          </Button>
          
          {isAuthenticated ? (
            <>
              <Button 
                variant="contained" 
                color="secondary"
                startIcon={<AddLocation />}
                component={Link}
                to="/add-object"
                sx={{ ml: 2 }}
              >
                Добавить объект
              </Button>
              
              <Box sx={{ display: 'flex', alignItems: 'center', ml: 1 }}>
                {user?.role === 'moderator' && (
                  <Chip
                    label="Модератор"
                    size="small"
                    color="warning"
                    sx={{ mr: 1, color: 'white' }}
                  />
                )}
                {user?.role === 'admin' && (
                  <Chip
                    label="Администратор"
                    size="small"
                    color="error"
                    sx={{ mr: 1, color: 'white' }}
                  />
                )}
                
                <IconButton
                  onClick={handleMenu}
                  color="inherit"
                >
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: 'secondary.main',
                      fontSize: 14,
                    }}
                  >
                    {getUserInitials()}
                  </Avatar>
                </IconButton>
              </Box>
              
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem disabled sx={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                  <Typography variant="subtitle2">{user?.fullName || user?.login}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {user?.email}
                  </Typography>
                </MenuItem>
                <Divider />
                <MenuItem component={Link} to="/profile" onClick={handleClose}>
                  Профиль
                </MenuItem>
                <MenuItem component={Link} to="/my-objects" onClick={handleClose}>
                  Мои объекты
                </MenuItem>
                {user?.role === 'moderator' && (
                  <MenuItem component={Link} to="/moderation" onClick={handleClose}>
                    Модерация
                  </MenuItem>
                )}
                {user?.role === 'admin' && (
                  <MenuItem component={Link} to="/admin" onClick={handleClose}>
                    Администрирование
                  </MenuItem>
                )}
                <Divider />
                <MenuItem onClick={handleLogout}>Выйти</MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button 
                color="inherit" 
                component={Link} 
                to="/login"
                sx={{ fontWeight: 500 }}
              >
                Вход
              </Button>
              
              <Button 
                variant="contained" 
                color="secondary"
                component={Link}
                to="/register"
                sx={{ ml: 2 }}
              >
                Регистрация
              </Button>
            </>
          )}
        </Box>

        {/* Мобильное меню */}
        <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
          <IconButton
            color="inherit"
            onClick={handleMenu}
          >
            <MenuIcon />
          </IconButton>
          
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem component={Link} to="/" onClick={handleClose}>Карта</MenuItem>
            <MenuItem component={Link} to="/objects" onClick={handleClose}>Объекты</MenuItem>
            {isAuthenticated ? (
              <>
                <MenuItem component={Link} to="/add-object" onClick={handleClose}>
                  Добавить объект
                </MenuItem>
                <MenuItem component={Link} to="/profile" onClick={handleClose}>
                  Профиль
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleLogout}>Выйти</MenuItem>
              </>
            ) : (
              <>
                <MenuItem component={Link} to="/login" onClick={handleClose}>Вход</MenuItem>
                <MenuItem component={Link} to="/register" onClick={handleClose}>Регистрация</MenuItem>
              </>
            )}
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};