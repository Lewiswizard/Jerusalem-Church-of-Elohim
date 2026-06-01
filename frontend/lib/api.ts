// const API_BASE = '/api';
const API_BASE = 'http://127.0.0.1:5000';
interface FetchOptions extends RequestInit {
  token?: string | null;
}

async function fetchApi<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const { token, ...fetchOptions } = options;
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...fetchOptions.headers,
  };
  
  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }
  
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...fetchOptions,
    headers,
  });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'An error occurred' }));
    throw new Error(error.error || 'An error occurred');
  }
  
  return response.json();
}

// Auth API
export const authApi = {
  register: (data: { email: string; password: string; first_name: string; last_name: string }) =>
    fetchApi<{ user: User; access_token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  login: (data: { email: string; password: string }) =>
    fetchApi<{ user: User; access_token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  me: (token: string) =>
    fetchApi<{ user: User }>('/auth/me', { token }),
};

// Sermons API
export const sermonsApi = {
  getAll: (page = 1, perPage = 10) =>
    fetchApi<{ sermons: Sermon[]; total: number; pages: number; current_page: number }>(
      `/sermons?page=${page}&per_page=${perPage}`
    ),
  
  getOne: (id: number) =>
    fetchApi<{ sermon: Sermon }>(`/sermons/${id}`),
  
  create: (data: Partial<Sermon>, token: string) =>
    fetchApi<{ sermon: Sermon }>('/sermons', {
      method: 'POST',
      body: JSON.stringify(data),
      token,
    }),
  
  update: (id: number, data: Partial<Sermon>, token: string) =>
    fetchApi<{ sermon: Sermon }>(`/sermons/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
      token,
    }),
  
  delete: (id: number, token: string) =>
    fetchApi<{ message: string }>(`/sermons/${id}`, {
      method: 'DELETE',
      token,
    }),
};

// Events API
export const eventsApi = {
  getAll: (upcoming = true) =>
    fetchApi<{ events: Event[] }>(`/events?upcoming=${upcoming}`),
  
  getOne: (id: number) =>
    fetchApi<{ event: Event }>(`/events/${id}`),
  
  create: (data: Partial<Event>, token: string) =>
    fetchApi<{ event: Event }>('/events', {
      method: 'POST',
      body: JSON.stringify(data),
      token,
    }),
  
  update: (id: number, data: Partial<Event>, token: string) =>
    fetchApi<{ event: Event }>(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
      token,
    }),
  
  delete: (id: number, token: string) =>
    fetchApi<{ message: string }>(`/events/${id}`, {
      method: 'DELETE',
      token,
    }),
};

// Contact API
export const contactApi = {
  submit: (data: { name: string; email: string; subject?: string; message: string }) =>
    fetchApi<{ message: string }>('/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  getAll: (token: string) =>
    fetchApi<{ messages: ContactMessage[] }>('/contact', { token }),
  
  markRead: (id: number, token: string) =>
    fetchApi<{ message: ContactMessage }>(`/contact/${id}/read`, {
      method: 'PUT',
      token,
    }),
};

// Members API
export const membersApi = {
  getAll: (token: string) =>
    fetchApi<{ members: User[] }>('/members', { token }),
  
  updateRole: (id: number, role: string, token: string) =>
    fetchApi<{ member: User }>(`/members/${id}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role }),
      token,
    }),
};

// Stats API
export const statsApi = {
  get: (token: string) =>
    fetchApi<{
      total_members: number;
      total_sermons: number;
      total_events: number;
      unread_messages: number;
    }>('/stats', { token }),
};

// Types
export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  role: 'admin' | 'member';
  created_at: string;
}

export interface Sermon {
  id: number;
  title: string;
  speaker: string;
  description: string | null;
  video_url: string | null;
  audio_url: string | null;
  date: string;
  scripture_reference: string | null;
  created_at: string;
}

export interface Event {
  id: number;
  title: string;
  description: string | null;
  location: string | null;
  start_date: string;
  end_date: string | null;
  image_url: string | null;
  is_recurring: boolean;
  created_at: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}
