export type Role = 'ADMIN' | 'MANAGER' | 'USER';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  token?: string;
  count?: number;
  data?: T;
  accessedBy?: {
    id: string;
    email: string;
    role: Role;
  };
}

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function requestJson<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ status: number; body: ApiResponse<T> }> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  const body = (await response.json()) as ApiResponse<T>;
  return { status: response.status, body };
}

export async function registerUser(
  name: string,
  email: string,
  password: string
) {
  return requestJson<AuthUser>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
}

export async function loginUser(email: string, password: string) {
  return requestJson<AuthUser>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function fetchCurrentUser(token: string) {
  return requestJson<AuthUser>('/auth/me', {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function logoutUser(token: string) {
  return requestJson<null>('/auth/logout', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function fetchUserDashboard(token: string) {
  return requestJson<null>('/users/dashboard', {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function fetchManagerDashboard(token: string) {
  return requestJson<null>('/users/manager', {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function fetchAllUsers(token: string) {
  return requestJson<AuthUser[]>('/users', {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateUserRole(
  token: string,
  userId: string,
  role: Role
) {
  return requestJson<AuthUser>(`/users/${userId}/role`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ role }),
  });
}
