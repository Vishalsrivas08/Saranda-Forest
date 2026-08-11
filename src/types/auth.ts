export type UserRole = 'tourist' | 'sbo' | 'division' | 'ranger' | 'staff' | null;

export interface User {
  name: string;
  email: string;
  avatar?: string;
  role?: string;
  [key: string]: any;
}

export interface LoginResponse {
  token: string;
  user?: {
    id: number;
    name: string;
    email: string;
    role?: string;
  };
  access_token?: string; 
  data?: any;
}
