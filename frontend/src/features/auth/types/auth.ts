export interface User {
  id: number;
  fullName: string;
  username: string;
  email: string;
  profilePicture?: string | null;
  role: string;
  status: string;
  createdAt: string;
  bio?: string | null;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  username: string;
  fullName: string;
}
