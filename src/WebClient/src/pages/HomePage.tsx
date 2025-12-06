import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Chip,
  Paper,
  Button,
  CircularProgress,
  IconButton,
} from '@mui/material';
import { 
  Search, 
  FilterList, 
  LocationOn, 
  Accessible, 
  Visibility,
  Hearing,
  RecordVoiceOver,
  Psychology,
  SentimentSatisfied,
  DirectionsWalk,
  ZoomIn,
  ZoomOut,
  MyLocation,
} from '@mui/icons-material';
import { Layout } from '../components/Layout/Layout';

// Импорты Leaflet
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Фиксим иконки для Leaflet (важно!)
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Компонент для управления картой
const MapController = ({ center, zoom }: { center: [number, number], zoom: number }) => {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  
  return null;
};

// Компонент для контролов карты
const MapControls = ({ onZoomIn, onZoomOut, onLocate }: { 
  onZoomIn: () => void, 
  onZoomOut: () => void,
  onLocate: () => void 
}) => {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: 10,
        right: 10,
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
        backgroundColor: 'white',
        borderRadius: 1,
        boxShadow: 3,
        p: 1,
      }}
    >
      <IconButton onClick={onZoomIn} size="small">
        <ZoomIn />
      </IconButton>
      <IconButton onClick={onZoomOut} size="small">
        <ZoomOut />
      </IconButton>
      <IconButton onClick={onLocate} size="small">
        <MyLocation />
      </IconButton>
    </Box>
  );
};

// Типы и мок-данные
interface AccessibilityObject {
  id: string;
  title: string;
  description?: string;
  address: string;
  latitude: number;
  longitude: number;
  typeId: string;
  typeName: string;
  visionImpaired: boolean;
  hearingImpaired: boolean;
  speechImpaired: boolean;
  mobilityImpaired: boolean;
  mentalImpaired: boolean;
  behaviorImpaired: boolean;
  wheelchair: boolean;
  status: string;
  averageRating: number;
  createdAt: Date;
}

const mockObjects: AccessibilityObject[] = [
  {
    id: '1',
    title: 'Аптека №1',
    description: 'Аптека с доступом для колясочников, широкие двери, пандус',
    address: 'ул. Тестовая, 1, Санкт-Петербург',
    latitude: 59.939,
    longitude: 30.315,
    typeId: '1',
    typeName: 'Аптека',
    visionImpaired: true,
    hearingImpaired: false,
    speechImpaired: false,
    mobilityImpaired: true,
    mentalImpaired: false,
    behaviorImpaired: false,
    wheelchair: true,
    status: 'approved',
    averageRating: 4.5,
    createdAt: new Date(),
  },
  {
    id: '2',
    title: 'Супермаркет "Продукты"',
    description: 'Крупный супермаркет с доступной средой, лифты, специальные тележки',
    address: 'ул. Примерная, 15, Санкт-Петербург',
    latitude: 59.941,
    longitude: 30.320,
    typeId: '2',
    typeName: 'Магазин',
    visionImpaired: false,
    hearingImpaired: true,
    speechImpaired: false,
    mobilityImpaired: true,
    mentalImpaired: false,
    behaviorImpaired: false,
    wheelchair: true,
    status: 'approved',
    averageRating: 4.2,
    createdAt: new Date(),
  },
  {
    id: '3',
    title: 'Кафе "Уют"',
    description: 'Кафе с доступом для всех категорий маломобильности',
    address: 'пр. Главный, 25, Санкт-Петербург',
    latitude: 59.935,
    longitude: 30.305,
    typeId: '3',
    typeName: 'Кафе',
    visionImpaired: true,
    hearingImpaired: true,
    speechImpaired: true,
    mobilityImpaired: true,
    mentalImpaired: true,
    behaviorImpaired: true,
    wheelchair: true,
    status: 'approved',
    averageRating: 4.8,
    createdAt: new Date(),
  },
];

// Иконки для разных типов объектов
const getObjectIcon = (typeName: string) => {
  const iconColor = getObjectColor(typeName);
  
  return L.divIcon({
    html: `
      <div style="
        background-color: ${iconColor};
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 5px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 12px;
      ">
        ${typeName.charAt(0)}
      </div>
    `,
    iconSize: [30, 30],
    className: 'custom-marker-icon',
  });
};

const getObjectColor = (typeName: string) => {
  switch (typeName) {
    case 'Аптека': return '#FF5252';
    case 'Магазин': return '#4CAF50';
    case 'Кафе': return '#FF9800';
    case 'Больница': return '#2196F3';
    case 'Парк': return '#8BC34A';
    case 'Банк': return '#9C27B0';
    default: return '#607D8B';
  }
};

const getAccessibilityIcon = (type: string) => {
  switch (type) {
    case 'wheelchair': return <Accessible />;
    case 'vision': return <Visibility />;
    case 'hearing': return <Hearing />;
    case 'speech': return <RecordVoiceOver />;
    case 'mental': return <Psychology />;
    case 'behavior': return <SentimentSatisfied />;
    case 'mobility': return <DirectionsWalk />;
    default: return <Accessible />;
  }
};

export const HomePage: React.FC = () => {
  const [objects, setObjects] = useState<AccessibilityObject[]>(mockObjects);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    typeId: '',
    wheelchair: false,
    visionImpaired: false,
    hearingImpaired: false,
    mobilityImpaired: false,
    speechImpaired: false,
    mentalImpaired: false,
    behaviorImpaired: false,
  });
  
  const [selectedObject, setSelectedObject] = useState<AccessibilityObject | null>(mockObjects[0]);
  const [mapCenter, setMapCenter] = useState<[number, number]>([59.939, 30.315]);
  const [mapZoom, setMapZoom] = useState(13);
  const mapRef = useRef<any>(null);

  // Загрузка объектов
  const loadObjects = async () => {
    try {
      setLoading(true);
      // TODO: Заменить на реальный вызов API
      setTimeout(() => {
        setObjects(mockObjects);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading objects:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadObjects();
  }, []);

  const filteredObjects = objects.filter(obj => {
    const matchesSearch = obj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         obj.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         obj.description?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilters = 
      (!filters.typeId || obj.typeId === filters.typeId) &&
      (!filters.wheelchair || obj.wheelchair) &&
      (!filters.visionImpaired || obj.visionImpaired) &&
      (!filters.hearingImpaired || obj.hearingImpaired) &&
      (!filters.mobilityImpaired || obj.mobilityImpaired) &&
      (!filters.speechImpaired || obj.speechImpaired) &&
      (!filters.mentalImpaired || obj.mentalImpaired) &&
      (!filters.behaviorImpaired || obj.behaviorImpaired);

    return matchesSearch && matchesFilters;
  });

  const handleObjectClick = (obj: AccessibilityObject) => {
    setSelectedObject(obj);
    setMapCenter([obj.latitude, obj.longitude]);
    setMapZoom(16);
  };

  const handleZoomIn = () => {
    setMapZoom(prev => Math.min(prev + 1, 18));
  };

  const handleZoomOut = () => {
    setMapZoom(prev => Math.max(prev - 1, 10));
  };

  const handleLocate = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setMapCenter([position.coords.latitude, position.coords.longitude]);
          setMapZoom(15);
        },
        (error) => {
          console.error('Geolocation error:', error);
          alert('Не удалось получить местоположение');
        }
      );
    }
  };

  const accessibilityFilters = [
    { key: 'wheelchair', label: 'Для колясок', icon: <Accessible /> },
    { key: 'visionImpaired', label: 'Для слабовидящих', icon: <Visibility /> },
    { key: 'hearingImpaired', label: 'Для слабослышащих', icon: <Hearing /> },
    { key: 'mobilityImpaired', label: 'Для маломобильных', icon: <DirectionsWalk /> },
  ];

  return (
    <Layout>
      <Typography variant="h2" gutterBottom sx={{ fontWeight: 700, color: 'primary.dark' }}>
        Карта доступности
      </Typography>

      <Typography variant="body1" color="textSecondary" paragraph>
        Найдите доступные объекты инфраструктуры для маломобильных групп населения
      </Typography>

      <Grid container spacing={3}>
        {/* Левая колонка - фильтры и список */}
        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <TextField
                fullWidth
                placeholder="Поиск объектов, адресов..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 2 }}
              />

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <FilterList sx={{ mr: 1, color: 'text.secondary' }} />
                <Typography variant="subtitle1" fontWeight="medium">
                  Фильтры
                </Typography>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Тип объекта</InputLabel>
                    <Select
                      value={filters.typeId}
                      label="Тип объекта"
                      onChange={(e) => setFilters({...filters, typeId: e.target.value})}
                    >
                      <MenuItem value="">Все типы</MenuItem>
                      <MenuItem value="1">Аптека</MenuItem>
                      <MenuItem value="2">Магазин</MenuItem>
                      <MenuItem value="3">Кафе</MenuItem>
                      <MenuItem value="4">Больница</MenuItem>
                      <MenuItem value="5">Парк</MenuItem>
                      <MenuItem value="6">Банк</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="subtitle2" gutterBottom>
                    Доступность:
                  </Typography>
                  <Grid container spacing={1}>
                    {accessibilityFilters.map((filter) => (
                      <Grid item xs={6} key={filter.key}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={filters[filter.key as keyof typeof filters] as boolean}
                              onChange={(e) => setFilters({
                                ...filters, 
                                [filter.key]: e.target.checked
                              })}
                              size="small"
                            />
                          }
                          label={
                            <Box sx={{ display: 'flex', alignItems: 'center', fontSize: '0.875rem' }}>
                              {filter.icon}
                              <Box component="span" sx={{ ml: 0.5 }}>
                                {filter.label}
                              </Box>
                            </Box>
                          }
                        />
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Список объектов */}
          <Paper sx={{ maxHeight: '500px', overflow: 'auto', borderRadius: 2 }}>
            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                <CircularProgress />
              </Box>
            ) : filteredObjects.length === 0 ? (
              <Box sx={{ p: 3, textAlign: 'center' }}>
                <Typography color="textSecondary">
                  Объекты не найдены
                </Typography>
                <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                  Попробуйте изменить параметры поиска
                </Typography>
              </Box>
            ) : (
              filteredObjects.map((obj) => (
                <Card
                  key={obj.id}
                  sx={{
                    mb: 1,
                    mx: 1,
                    mt: 1,
                    cursor: 'pointer',
                    borderLeft: `4px solid ${getObjectColor(obj.typeName)}`,
                    '&:hover': {
                      backgroundColor: 'action.hover',
                      transform: 'translateY(-2px)',
                      transition: 'transform 0.2s',
                    },
                    ...(selectedObject?.id === obj.id && {
                      backgroundColor: 'primary.light',
                      '& .MuiTypography-root': {
                        color: 'white',
                      },
                    }),
                  }}
                  onClick={() => handleObjectClick(obj)}
                >
                  <CardContent sx={{ py: 1.5, px: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle1" fontWeight="medium" noWrap>
                          {obj.title}
                        </Typography>
                        
                        <Typography variant="body2" color="textSecondary" sx={{ mb: 1, fontSize: '0.75rem' }}>
                          <LocationOn sx={{ fontSize: 12, verticalAlign: 'middle', mr: 0.5 }} />
                          {obj.address}
                        </Typography>

                        <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 0.5 }}>
                          <Chip
                            label={obj.typeName}
                            size="small"
                            sx={{
                              backgroundColor: getObjectColor(obj.typeName),
                              color: 'white',
                              fontSize: '0.65rem',
                              height: 20,
                            }}
                          />
                          
                          {obj.wheelchair && (
                            <Chip
                              icon={<Accessible />}
                              label=""
                              size="small"
                              sx={{ height: 20, width: 30 }}
                            />
                          )}
                          
                          {obj.visionImpaired && (
                            <Chip
                              icon={<Visibility />}
                              label=""
                              size="small"
                              sx={{ height: 20, width: 30 }}
                            />
                          )}
                          
                          {obj.averageRating > 0 && (
                            <Chip
                              label={`${obj.averageRating} ⭐`}
                              size="small"
                              sx={{ 
                                fontSize: '0.65rem',
                                height: 20,
                                backgroundColor: 'warning.light',
                                color: 'warning.contrastText',
                              }}
                            />
                          )}
                        </Box>
                      </Box>
                      
                      <Button
                        variant="text"
                        size="small"
                        sx={{ 
                          minWidth: 'auto',
                          color: selectedObject?.id === obj.id ? 'white' : 'primary.main',
                        }}
                      >
                        →
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              ))
            )}
          </Paper>
          
          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Button 
              variant="contained" 
              color="secondary" 
              fullWidth
              startIcon={<LocationOn />}
              component="a"
              href="/add-object"
            >
              Добавить новый объект
            </Button>
          </Box>
        </Grid>

        {/* Правая колонка - карта */}
        <Grid item xs={12} md={8}>
          <Card sx={{ height: '600px', overflow: 'hidden' }}>
            <CardContent sx={{ height: '100%', p: 0, position: 'relative' }}>
              <MapContainer
                center={mapCenter}
                zoom={mapZoom}
                style={{ height: '100%', width: '100%' }}
                ref={mapRef}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                
                <MapController center={mapCenter} zoom={mapZoom} />
                
                {filteredObjects.map((obj) => (
                  <Marker
                    key={obj.id}
                    position={[obj.latitude, obj.longitude]}
                    icon={getObjectIcon(obj.typeName)}
                    eventHandlers={{
                      click: () => handleObjectClick(obj),
                    }}
                  >
                    <Popup>
                      <Box sx={{ p: 1, minWidth: 250 }}>
                        <Typography variant="h6" gutterBottom>
                          {obj.title}
                        </Typography>
                        <Typography variant="body2" color="textSecondary" gutterBottom>
                          {obj.address}
                        </Typography>
                        <Typography variant="body2" paragraph>
                          {obj.description}
                        </Typography>
                        
                        <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 2 }}>
                          <Chip
                            label={obj.typeName}
                            size="small"
                            sx={{
                              backgroundColor: getObjectColor(obj.typeName),
                              color: 'white',
                            }}
                          />
                          
                          {obj.wheelchair && (
                            <Chip label="Для колясок" size="small" color="primary" variant="outlined" />
                          )}
                          {obj.visionImpaired && (
                            <Chip label="Для слабовидящих" size="small" color="secondary" variant="outlined" />
                          )}
                        </Box>
                        
                        <Button
                          variant="contained"
                          color="primary"
                          fullWidth
                          size="small"
                          href={`/objects/${obj.id}`}
                        >
                          Подробнее
                        </Button>
                      </Box>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
              
              <MapControls
                onZoomIn={handleZoomIn}
                onZoomOut={handleZoomOut}
                onLocate={handleLocate}
              />
            </CardContent>
          </Card>

          {/* Информация о выбранном объекте */}
          {selectedObject && (
            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={8}>
                    <Typography variant="h5" gutterBottom>
                      {selectedObject.title}
                    </Typography>
                    
                    <Typography color="textSecondary" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                      <LocationOn sx={{ mr: 1 }} />
                      {selectedObject.address}
                    </Typography>

                    <Typography variant="body1" paragraph>
                      {selectedObject.description}
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                      <Chip
                        label={selectedObject.typeName}
                        sx={{
                          backgroundColor: getObjectColor(selectedObject.typeName),
                          color: 'white',
                          fontWeight: 'medium',
                        }}
                      />
                      
                      {selectedObject.wheelchair && (
                        <Chip
                          icon={<Accessible />}
                          label="Для колясок"
                          color="primary"
                          variant="outlined"
                        />
                      )}
                      
                      {selectedObject.visionImpaired && (
                        <Chip
                          icon={<Visibility />}
                          label="Для слабовидящих"
                          color="secondary"
                          variant="outlined"
                        />
                      )}
                      
                      {selectedObject.hearingImpaired && (
                        <Chip
                          icon={<Hearing />}
                          label="Для слабослышащих"
                          variant="outlined"
                        />
                      )}
                      
                      {selectedObject.averageRating > 0 && (
                        <Chip
                          label={`Рейтинг: ${selectedObject.averageRating} ⭐`}
                          sx={{
                            backgroundColor: 'warning.light',
                            color: 'warning.contrastText',
                          }}
                        />
                      )}
                    </Box>
                  </Grid>
                  
                  <Grid item xs={12} md={4}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, height: '100%', justifyContent: 'center' }}>
                      <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        size="large"
                        href={`/objects/${selectedObject.id}`}
                      >
                        Подробная информация
                      </Button>
                      
                      <Button
                        variant="outlined"
                        color="primary"
                        fullWidth
                        size="large"
                        startIcon={<LocationOn />}
                        onClick={() => {
                          setMapCenter([selectedObject.latitude, selectedObject.longitude]);
                          setMapZoom(16);
                        }}
                      >
                        Показать на карте
                      </Button>
                      
                      <Button
                        variant="text"
                        color="secondary"
                        fullWidth
                        size="large"
                      >
                        Оставить отзыв
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>
    </Layout>
  );
};