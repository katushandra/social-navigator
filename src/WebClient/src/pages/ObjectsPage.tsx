import React from 'react';
import { Typography, Box, Button, Grid, Card, CardContent } from '@mui/material';
import { AddLocation, FilterList, Sort } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout/Layout';

export const ObjectsPage: React.FC = () => {
  return (
    <Layout>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.dark' }}>
          Все объекты
        </Typography>
        
        <Button
          variant="contained"
          color="secondary"
          startIcon={<AddLocation />}
          component={Link}
          to="/add-object"
        >
          Добавить объект
        </Button>
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button startIcon={<FilterList />} variant="outlined">
                  Фильтры
                </Button>
                <Button startIcon={<Sort />} variant="outlined">
                  Сортировка
                </Button>
              </Box>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Typography align="right" color="textSecondary">
                Найдено объектов: 0
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h5" color="textSecondary" gutterBottom>
          Объекты не найдены
        </Typography>
        <Typography color="textSecondary" paragraph>
          Здесь будут отображаться все объекты доступности
        </Typography>
        <Button
          variant="contained"
          color="primary"
          component={Link}
          to="/add-object"
          sx={{ mt: 2 }}
        >
          Добавить первый объект
        </Button>
      </Box>
    </Layout>
  );
};