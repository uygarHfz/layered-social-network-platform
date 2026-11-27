import api from "../../../api/axoisInstance";
import type {
  AuthResponse,
  LoginCredentials,
  RegisterCredentials,
  User,
} from "../types/auth";

export const authService = {
  register: async (data: RegisterCredentials): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>("/api/auth/signup", data);
    return response.data;
  },

  login: async (data: LoginCredentials): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>("/api/auth/signin", data);
    return response.data;
  },

  getMe: async (): Promise<User> => {
    const response = await api.get("/api/auth/me");
    return response.data;
  },
};
