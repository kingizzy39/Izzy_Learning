export interface JwtPayload {
  sub: string; // user ID
  email: string;
  role: 'student' | 'lecturer' | 'admin';
  iat: number;
  exp: number;
}

export interface JwtToken {
  accessToken: string;
  refreshToken?: string;
}
