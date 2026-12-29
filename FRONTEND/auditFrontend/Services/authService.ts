import api from "../src/api";

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  id: number;
  organizationId: number;
  email: string;
  role: string;
  token: string;
}

export const login = async (data: LoginData): Promise<AuthResponse> => {
  const response = await api("/api/Auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });

  localStorage.setItem("token", response.token);
  return response;
};

export const register = (data: RegisterData) => {
  return api("/api/Auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
};