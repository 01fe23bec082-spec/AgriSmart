export interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
  approved: boolean;
  createdAt: string;
  farms?: Farm[];
}

export interface Farm {
  id: number;
  name: string;
  crop: string;
  symbol: string;
  area: string;
  humidity: string;
  temperature: string;
  nitrogen: string;
  soilMoisture: string;
  windSpeed: string;
  ph: string;
  image: string;
  userId: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  pendingUsers: User[];
}

export interface Notification {
  id: string;
  type: 'warning' | 'info' | 'success' | 'error';
  title: string;
  message: string;
  time: string;
  farmId?: number;
  userId?: string;
  read: boolean;
}