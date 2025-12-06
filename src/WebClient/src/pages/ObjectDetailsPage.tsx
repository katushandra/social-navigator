import React from 'react';
import { useParams } from 'react-router-dom';
import { 
  Typography, 
  Box, 
  Grid, 
  Card, 
  CardContent, 
  Chip, 
  Button, 
  Rating,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { 
  LocationOn, 
  Accessible, 
  Visibility, 
  Hearing,
  RecordVoiceOver,
  Psychology,
  SentimentSatisfied,
  DirectionsWalk,
  Star,
  Comment,
  Share,
  Edit,
} from '@mui/icons-material';
import { Layout } from '../components/Layout/Layout';

export const ObjectDetailsPage: React.FC = () => {
  const { id } = useParams();
  
  // Временные данные
  const object = {
    id: id || '1',
    title: 'Аптека №1',
    description: 'Аптека с полным доступом для маломобильных групп населения. Широкие двери, пандус, низкие прилавки, таблички Брайля.',
    address: 'ул. Тестовая, 1, Санкт-Петербург',
    latitude: 59.939,
    longitude: 30.315,
    typeName: 'Аптека',
    visionImpaired: true,
    hearingImpaired: false,
    speechImpaired: false,
    mobilityImpaired: true,
    mentalImpaired: false,
    behaviorImpaired: false,
    wheelchair: true,
    averageRating: 4.5,
    status: 'approved',
    createdAt: '2024-01-15',
  };

  const reviews = [
    { id: 1, user: 'Анна С.', rating: 5, comment: 'Отличная доступность, удобный пандус', date: '2024-01-20' },
    { id: 2, user: 'Иван П.', rating: 4, comment: 'Хорошо, но нет табличек Брайля на всех полках', date: '2024-01-18' },
  ];

  const accessibilityFeatures = [
    { key: 'wheelchair', label: 'Для колясок', icon: <Accessible />, enabled: object.wheelchair },
    { key: 'vision', label: 'Для слабовидящих', icon: <Visibility />, enabled: object.visionImpaired },
    { key: 'hearing', label: 'Для слабослышащих', icon: <Hearing />, enabled: object.hearingImpaired },
    { key: 'speech', label: 'Для людей с нарушениями речи', icon: <RecordVoiceOver />, enabled: object.speechImpaired },
    { key: 'mobility', label: 'Для маломобильных', icon: <DirectionsWalk />, enabled: object.mobilityImpaired },
    { key: 'mental', label: 'Для людей с ментальными нарушениями', icon: <Psychology />, enabled: object.mentalImpaired },
    { key: 'behavior', label: 'Для людей с нарушениями поведения', icon: <SentimentSatisfied />, enabled: object.behaviorImpaired },
  ];

  return (
    <Layout>
      <Grid container spacing={3}>
        {/* Основная информация */}
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Box>
                  <Typography variant="h4" gutterBottom>
                    {object.title}
                  </Typography>
                  
                  <Typography color="textSecondary" sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <LocationOn sx={{ mr: 1 }} />
                    {object.address}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button startIcon={<Edit />} variant="outlined" size="small">
                    Редактировать
                  </Button>
                  <Button startIcon={<Share />} variant="outlined" size="small">
                    Поделиться
                  </Button>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Chip
                  label={object.typeName}
                  sx={{
                    backgroundColor: '#FF5252',
                    color: 'white',
                    fontWeight: 'medium',
                    mr: 2,
                  }}
                />
                
                <Rating value={object.averageRating} precision={0.5} readOnly />
                <Typography sx={{ ml: 1, fontWeight: 'medium' }}>
                  {object.averageRating}
                </Typography>
                <Typography color="textSecondary" sx={{ ml: 1 }}>
                  ({reviews.length} отзывов)
                </Typography>
              </Box>

              <Typography variant="body1" paragraph>
                {object.description}
              </Typography>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom>
                Доступность
              </Typography>
              
              <Grid container spacing={2}>
                {accessibilityFeatures.map((feature) => (
                  <Grid item xs={6} sm={4} key={feature.key}>
                    <Card 
                      variant="outlined" 
                      sx={{ 
                        height: '100%',
                        borderColor: feature.enabled ? 'primary.main' : 'grey.300',
                        backgroundColor: feature.enabled ? 'primary.50' : 'transparent',
                      }}
                    >
                      <CardContent sx={{ textAlign: 'center', py: 2 }}>
                        <Box sx={{ 
                          color: feature.enabled ? 'primary.main' : 'text.secondary',
                          mb: 1 
                        }}>
                          {feature.icon}
                        </Box>
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            fontWeight: feature.enabled ? 'medium' : 'normal',
                            color: feature.enabled ? 'primary.main' : 'text.secondary',
                          }}
                        >
                          {feature.label}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>

          {/* Отзывы */}
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6">
                  Отзывы ({reviews.length})
                </Typography>
                <Button startIcon={<Comment />} variant="contained" color="primary">
                  Оставить отзыв
                </Button>
              </Box>

              {reviews.length > 0 ? (
                <List>
                  {reviews.map((review) => (
                    <React.Fragment key={review.id}>
                      <ListItem alignItems="flex-start">
                        <ListItemIcon>
                          <Star sx={{ color: 'warning.main' }} />
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                              <Typography fontWeight="medium">
                                {review.user}
                              </Typography>
                              <Rating value={review.rating} size="small" readOnly />
                            </Box>
                          }
                          secondary={
                            <>
                              <Typography variant="body2" color="text.primary">
                                {review.comment}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {review.date}
                              </Typography>
                            </>
                          }
                        />
                      </ListItem>
                      <Divider variant="inset" component="li" />
                    </React.Fragment>
                  ))}
                </List>
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography color="textSecondary" gutterBottom>
                    Пока нет отзывов
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                        Будьте первым, кто оставит отзыв об этом объекте
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Боковая панель */}
        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Контакты
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  startIcon={<LocationOn />}
                  sx={{ mb: 1 }}
                >
                  Показать на карте
                </Button>
                
                <Button
                  variant="outlined"
                  color="primary"
                  fullWidth
                  startIcon={<Edit />}
                >
                  Сообщить об ошибке
                </Button>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Typography variant="body2" color="textSecondary" gutterBottom>
                Статус:
              </Typography>
              <Chip 
                label="Одобрено" 
                color="success" 
                size="small"
                sx={{ mb: 2 }}
              />

              <Typography variant="body2" color="textSecondary" gutterBottom>
                Добавлено:
              </Typography>
              <Typography variant="body2">
                {object.createdAt}
              </Typography>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Похожие объекты
              </Typography>
              
              <Typography color="textSecondary">
                Здесь будут похожие объекты
              </Typography>
              
              <Button
                variant="text"
                color="primary"
                fullWidth
                sx={{ mt: 2 }}
              >
                Показать все похожие
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Layout>
  );
};