import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Stepper,
  Step,
  StepLabel,
  Alert,
  CircularProgress,
} from '@mui/material';
import { 
  LocationOn, 
  Title, 
  Description, 
  Category,
  Accessible,
  Visibility,
  Hearing,
  RecordVoiceOver,
  Psychology,
  SentimentSatisfied,
  DirectionsWalk,
} from '@mui/icons-material';
import { Layout } from '../components/Layout/Layout';

const steps = ['Основная информация', 'Доступность', 'Подтверждение'];

export const AddObjectPage: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    // Шаг 1
    title: '',
    description: '',
    address: '',
    latitude: '',
    longitude: '',
    typeId: '',
    
    // Шаг 2
    wheelchair: false,
    visionImpaired: false,
    hearingImpaired: false,
    speechImpaired: false,
    mobilityImpaired: false,
    mentalImpaired: false,
    behaviorImpaired: false,
  });

  const handleNext = () => {
    if (activeStep === 0) {
      // Валидация первого шага
      if (!formData.title || !formData.address || !formData.typeId) {
        setError('Заполните обязательные поля');
        return;
      }
    }
    setError('');
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    
    try {
      // TODO: Заменить на реальный вызов API
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Успешная отправка
      alert('Объект успешно добавлен и отправлен на модерацию!');
      
      // Сброс формы
      setFormData({
        title: '',
        description: '',
        address: '',
        latitude: '',
        longitude: '',
        typeId: '',
        wheelchair: false,
        visionImpaired: false,
        hearingImpaired: false,
        speechImpaired: false,
        mobilityImpaired: false,
        mentalImpaired: false,
        behaviorImpaired: false,
      });
      setActiveStep(0);
    } catch (err) {
      setError('Ошибка при добавлении объекта');
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Название объекта *"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                InputProps={{
                  startAdornment: <Title sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Описание"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                multiline
                rows={4}
                InputProps={{
                  startAdornment: <Description sx={{ mr: 1, color: 'text.secondary', alignSelf: 'flex-start', mt: 1 }} />,
                }}
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Адрес *"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                InputProps={{
                  startAdornment: <LocationOn sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
              />
            </Grid>
            
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Широта"
                value={formData.latitude}
                onChange={(e) => setFormData({...formData, latitude: e.target.value})}
                placeholder="59.939"
              />
            </Grid>
            
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Долгота"
                value={formData.longitude}
                onChange={(e) => setFormData({...formData, longitude: e.target.value})}
                placeholder="30.315"
              />
            </Grid>
            
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Тип объекта *</InputLabel>
                <Select
                  value={formData.typeId}
                  label="Тип объекта *"
                  onChange={(e) => setFormData({...formData, typeId: e.target.value})}
                  startAdornment={<Category sx={{ mr: 1, color: 'text.secondary' }} />}
                >
                  <MenuItem value="1">Аптека</MenuItem>
                  <MenuItem value="2">Магазин</MenuItem>
                  <MenuItem value="3">Кафе</MenuItem>
                  <MenuItem value="4">Больница</MenuItem>
                  <MenuItem value="5">Парк</MenuItem>
                  <MenuItem value="6">Банк</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        );
        
      case 1:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Критерии доступности
              </Typography>
              <Typography variant="body2" color="textSecondary" paragraph>
                Отметьте, для каких категорий маломобильности доступен объект
              </Typography>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <FormGroup>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formData.wheelchair}
                      onChange={(e) => setFormData({...formData, wheelchair: e.target.checked})}
                    />
                  }
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Accessible sx={{ mr: 1 }} />
                      Для колясок
                    </Box>
                  }
                />
                
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formData.visionImpaired}
                      onChange={(e) => setFormData({...formData, visionImpaired: e.target.checked})}
                    />
                  }
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Visibility sx={{ mr: 1 }} />
                      Для слабовидящих
                    </Box>
                  }
                />
                
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formData.hearingImpaired}
                      onChange={(e) => setFormData({...formData, hearingImpaired: e.target.checked})}
                    />
                  }
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Hearing sx={{ mr: 1 }} />
                      Для слабослышащих
                    </Box>
                  }
                />
              </FormGroup>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <FormGroup>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formData.speechImpaired}
                      onChange={(e) => setFormData({...formData, speechImpaired: e.target.checked})}
                    />
                  }
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <RecordVoiceOver sx={{ mr: 1 }} />
                      Для людей с нарушениями речи
                    </Box>
                  }
                />
                
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formData.mobilityImpaired}
                      onChange={(e) => setFormData({...formData, mobilityImpaired: e.target.checked})}
                    />
                  }
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <DirectionsWalk sx={{ mr: 1 }} />
                      Для маломобильных
                    </Box>
                  }
                />
                
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formData.mentalImpaired || formData.behaviorImpaired}
                      onChange={(e) => setFormData({
                        ...formData, 
                        mentalImpaired: e.target.checked,
                        behaviorImpaired: e.target.checked
                      })}
                    />
                  }
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Psychology sx={{ mr: 1 }} />
                      Для людей с ментальными нарушениями
                    </Box>
                  }
                />
              </FormGroup>
            </Grid>
            
            <Grid item xs={12}>
              <Alert severity="info" sx={{ mt: 2 }}>
                Вы можете отметить "Не знаю" для критериев, в которых не уверены
              </Alert>
            </Grid>
          </Grid>
        );
        
      case 2:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Проверьте информацию
            </Typography>
            
            <Card variant="outlined" sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="subtitle1" gutterBottom>
                  {formData.title || '(без названия)'}
                </Typography>
                
                <Typography color="textSecondary" paragraph>
                  {formData.address || '(адрес не указан)'}
                </Typography>
                
                <Typography variant="body2" paragraph>
                  {formData.description || '(описание отсутствует)'}
                </Typography>
                
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {formData.wheelchair && <Chip label="Для колясок" size="small" />}
                  {formData.visionImpaired && <Chip label="Для слабовидящих" size="small" />}
                  {formData.hearingImpaired && <Chip label="Для слабослышащих" size="small" />}
                  {formData.mobilityImpaired && <Chip label="Для маломобильных" size="small" />}
                  {(formData.mentalImpaired || formData.behaviorImpaired) && (
                    <Chip label="Для людей с ментальными нарушениями" size="small" />
                  )}
                </Box>
              </CardContent>
            </Card>
            
            <Alert severity="warning">
              После отправки объект будет проверен модератором перед публикацией.
              Это может занять до 24 часов.
            </Alert>
          </Box>
        );
        
      default:
        return null;
    }
  };

  return (
    <Layout>
      <Box sx={{ maxWidth: 800, mx: 'auto' }}>
        <Typography variant="h3" align="center" gutterBottom sx={{ fontWeight: 700, color: 'primary.dark' }}>
          Добавление нового объекта
        </Typography>
        
        <Typography variant="body1" align="center" color="textSecondary" paragraph sx={{ mb: 4 }}>
          Помогите другим найти доступные места в городе
        </Typography>

        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Card>
          <CardContent>
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            {renderStepContent(activeStep)}

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
              >
                Назад
              </Button>
              
              <Box>
                {activeStep === steps.length - 1 ? (
                  <Button
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={loading}
                    startIcon={loading ? <CircularProgress size={20} /> : null}
                  >
                    {loading ? 'Отправка...' : 'Отправить на модерацию'}
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    onClick={handleNext}
                  >
                    Далее
                  </Button>
                )}
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Layout>
  );
};