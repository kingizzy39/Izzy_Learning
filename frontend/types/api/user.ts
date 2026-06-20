export interface User {
  id: string;
  email: string;
  role: 'student' | 'lecturer' | 'admin';
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}

export interface RegisterResponse extends LoginResponse {}
