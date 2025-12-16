export const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001';
export const ORDERING_URL = process.env.REACT_APP_ORDERING_URL || '#';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard'
} as const;

export const RESTAURANT_INFO = {
  name: 'repEat Restaurant',
  address: '78 Wellington St, Luton LU1 5AA, United Kingdom',
  phone: '+44 1582 734455',
  hours: 'Mon - Sun: 5:00 PM - 11:00 PM'
} as const;