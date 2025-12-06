export interface AccessibilityObject {
  id: string;
  title: string;
  description?: string;
  address: string;
  latitude: number;
  longitude: number;
  typeId: string;
  typeName: string;
  
  // Критерии доступности
  visionImpaired: boolean;
  hearingImpaired: boolean;
  speechImpaired: boolean;
  mobilityImpaired: boolean;
  mentalImpaired: boolean;
  behaviorImpaired: boolean;
  wheelchair: boolean;
  
  status: 'pending' | 'approved' | 'rejected' | 'archived';
  averageRating: number;
  createdAt: Date;
}

export interface User {
  id: string;
  login: string;
  email?: string;
  fullName?: string;
  role: 'user' | 'moderator' | 'admin';
}

export interface Review {
  id: string;
  objectId: string;
  userId: string;
  rating: number;
  comment?: string;
  createdAt: Date;
}

export interface ObjectType {
  id: string;
  name: string;
  description?: string;
}
