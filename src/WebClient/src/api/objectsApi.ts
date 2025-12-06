import { apiClient } from './authApi'; // Используем тот же инстанс

export interface CreateObjectRequest {
  title: string;
  description?: string;
  address: string;
  latitude: number;
  longitude: number;
  typeId: string;
  visionImpaired: boolean;
  hearingImpaired: boolean;
  speechImpaired: boolean;
  mobilityImpaired: boolean;
  mentalImpaired: boolean;
  behaviorImpaired: boolean;
  wheelchair: boolean;
}

export interface ObjectResponse {
  id: string;
  title: string;
  description?: string;
  address: string;
  latitude: number;
  longitude: number;
  typeName: string;
  visionImpaired: boolean;
  hearingImpaired: boolean;
  speechImpaired: boolean;
  mobilityImpaired: boolean;
  mentalImpaired: boolean;
  behaviorImpaired: boolean;
  wheelchair: boolean;
  averageRating: number;
  status: string;
  createdAt: string;
}

export const objectsApi = {
  getAll: async (): Promise<ObjectResponse[]> => {
    const response = await apiClient.get('/api/objects');
    return response.data;
  },

  getById: async (id: string): Promise<ObjectResponse> => {
    const response = await apiClient.get(`/api/objects/${id}`);
    return response.data;
  },

  create: async (data: CreateObjectRequest): Promise<ObjectResponse> => {
    const response = await apiClient.post('/api/objects', data);
    return response.data;
  },

  search: async (params?: {
    latitude?: number;
    longitude?: number;
    radius?: number;
    typeId?: string;
    wheelchair?: boolean;
    visionImpaired?: boolean;
  }): Promise<ObjectResponse[]> => {
    const response = await apiClient.get('/api/objects', { params });
    return response.data;
  },

  // Новые методы
  getObjectTypes: async (): Promise<Array<{ id: string; name: string; description?: string }>> => {
    // TODO: Создать endpoint для типов объектов
    return [
      { id: '1', name: 'Аптека', description: 'Аптеки и пункты выдачи лекарств' },
      { id: '2', name: 'Магазин', description: 'Продуктовые и хозяйственные магазины' },
      { id: '3', name: 'Кафе', description: 'Кафе, рестораны, столовые' },
      { id: '4', name: 'Больница', description: 'Медицинские учреждения' },
      { id: '5', name: 'Парк', description: 'Парки и зоны отдыха' },
      { id: '6', name: 'Банк', description: 'Банки и банкоматы' },
    ];
  },
};