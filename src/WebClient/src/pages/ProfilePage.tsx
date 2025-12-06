import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Avatar,
  Button,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  Divider,
} from '@mui/material';
import {
  Person,
  Email,
  CalendarToday,
  Star,
  AddLocation,
  RateReview,
  AdminPanelSettings,
  Edit,
} from '@mui/icons-material';
import { Layout } from '../components/Layout/Layout';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

export const ProfilePage: React.FC = () => {
  const [tabValue, setTabValue] = React.useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  // Временные данные
  const user = {
    name: 'Иван Иванов',
    login: 'ivanov',
    email: 'ivanov@example.com',
    role: 'user',
    registrationDate: '2024-01-10',
    reputation: 150,
    objectsAdded: 5,
    reviewsWritten: 12,
    avatarColor: '#01939A',
  };

  const userObjects = [
    { id: 1, title: 'Аптека №1', status: 'approved', date: '2024-01-15' },
    { id: 2, title: 'Супермаркет', status: 'pending', date: '2024-01-18' },
    { id: 3, title: 'Кафе "Уют"', status: 'approved', date: '2024-01-20' },
  ];

  const userReviews = [
    { id: 1, object: 'Аптека №1', rating: 5, date: '2024-01-16' },
    { id: 2, object: 'Парк Горького', rating: 4, date: '2024-01-19' },
  ];

  return (
    <Layout>
      <Typography variant="h3" gutterBottom sx={{ fontWeight: 700, color: 'primary.dark' }}>
        Личный кабинет
      </Typography>

      <Grid container spacing={3}>
        {/* Левая колонка - профиль */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Avatar
                sx={{
                  width: 100,
                  height: 100,
                  bgcolor: user.avatarColor,
                  fontSize: 40,
                  fontWeight: 'bold',
                  mx: 'auto',
                  mb: 2,
                }}
              >
                {user.name.charAt(0)}
              </Avatar>
              
              <Typography variant="h5" gutterBottom>
                {user.name}
              </Typography>
              
              <Chip
                label={user.role === 'admin' ? 'Администратор' : 'Пользователь'}
                color={user.role === 'admin' ? 'secondary' : 'primary'}
                size="small"
                sx={{ mb: 2 }}
              />
              
              <List dense>
                <ListItem>
                  <ListItemIcon>
                    <Person />
                  </ListItemIcon>
                  <ListItemText primary="Логин" secondary={user.login} />
                </ListItem>
                
                <ListItem>
                  <ListItemIcon>
                    <Email />
                  </ListItemIcon>
                  <ListItemText primary="Email" secondary={user.email} />
                </ListItem>
                
                <ListItem>
                  <ListItemIcon>
                    <CalendarToday />
                  </ListItemIcon>
                  <ListItemText primary="Дата регистрации" secondary={user.registrationDate} />
                </ListItem>
                
                <ListItem>
                  <ListItemIcon>
                    <Star />
                  </ListItemIcon>
                  <ListItemText primary="Репутация" secondary={user.reputation} />
                </ListItem>
              </List>
              
              <Divider sx={{ my: 2 }} />
              
              <Grid container spacing={1} sx={{ mb: 2 }}>
                <Grid item xs={6}>
                  <Card variant="outlined">
                    <CardContent sx={{ py: 1, textAlign: 'center' }}>
                      <Typography variant="h6" color="primary">
                        {user.objectsAdded}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        Объектов
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                
                <Grid item xs={6}>
                  <Card variant="outlined">
                    <CardContent sx={{ py: 1, textAlign: 'center' }}>
                      <Typography variant="h6" color="secondary">
                        {user.reviewsWritten}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        Отзывов
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
              
              <Button
                variant="outlined"
                fullWidth
                startIcon={<Edit />}
              >
                Редактировать профиль
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Правая колонка - активность */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={tabValue} onChange={handleTabChange}>
                  <Tab label="Мои объекты" icon={<AddLocation />} iconPosition="start" />
                  <Tab label="Мои отзывы" icon={<RateReview />} iconPosition="start" />
                  {user.role === 'admin' && (
                    <Tab label="Администрирование" icon={<AdminPanelSettings />} iconPosition="start" />
                  )}
                </Tabs>
              </Box>

              <TabPanel value={tabValue} index={0}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6">
                    Добавленные объекты
                  </Typography>
                  <Button
                    variant="contained"
                    color="secondary"
                    startIcon={<AddLocation />}
                    href="/add-object"
                  >
                    Добавить объект
                  </Button>
                </Box>
                
                {userObjects.length > 0 ? (
                  <List>
                    {userObjects.map((obj) => (
                      <ListItem
                        key={obj.id}
                        secondaryAction={
                          <Chip
                            label={
                              obj.status === 'approved' ? 'Одобрено' :
                              obj.status === 'pending' ? 'На модерации' : 'Отклонено'
                            }
                            color={
                              obj.status === 'approved' ? 'success' :
                              obj.status === 'pending' ? 'warning' : 'error'
                            }
                            size="small"
                          />
                        }
                      >
                        <ListItemText
                          primary={obj.title}
                          secondary={`Добавлено: ${obj.date}`}
                        />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <Typography color="textSecondary" gutterBottom>
                      Вы еще не добавили объектов
                    </Typography>
                    <Button
                      variant="contained"
                      color="primary"
                      href="/add-object"
                      sx={{ mt: 1 }}
                    >
                      Добавить первый объект
                    </Button>
                  </Box>
                )}
              </TabPanel>

              <TabPanel value={tabValue} index={1}>
                <Typography variant="h6" gutterBottom>
                  Написанные отзывы
                </Typography>
                
                {userReviews.length > 0 ? (
                  <List>
                    {userReviews.map((review) => (
                      <ListItem key={review.id}>
                        <ListItemIcon>
                          <Star sx={{ color: 'warning.main' }} />
                        </ListItemIcon>
                        <ListItemText
                          primary={review.object}
                          secondary={`Оценка: ${review.rating} ⭐ | Дата: ${review.date}`}
                        />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <Typography color="textSecondary">
                      Вы еще не оставляли отзывов
                    </Typography>
                  </Box>
                )}
              </TabPanel>

              {user.role === 'admin' && (
                <TabPanel value={tabValue} index={2}>
                  <Typography variant="h6" gutterBottom>
                    Панель администратора
                  </Typography>
                  <Typography color="textSecondary">
                    Здесь будут инструменты администрирования
                  </Typography>
                </TabPanel>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Layout>
  );
};