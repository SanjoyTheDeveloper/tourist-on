import { TourPackage, Booking, CallbackRequest, AdminUser } from '@/types';

const DIRECT_URL = 'http://localhost:8080/api';
const PROXY_URL = '/api';
const TOKEN_KEY = 'lw_admin_token';

export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null) {
  if (typeof window === 'undefined') return;
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {})
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // First attempt direct backend port 8080
  try {
    const res = await fetch(`${DIRECT_URL}${endpoint}`, {
      cache: 'no-store',
      signal: options.signal || AbortSignal.timeout(4000),
      ...options,
      headers
    });
    if (res.ok) {
      return await res.json();
    }
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP error ${res.status}`);
  } catch (err: any) {
    if (err.message && !err.message.includes('Failed to fetch')) {
      throw err;
    }
  }

  // Fallback attempt via Next.js rewrite
  const res = await fetch(`${PROXY_URL}${endpoint}`, {
    cache: 'no-store',
    ...options,
    headers
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP error ${res.status}`);
  }

  return await res.json();
}

export const api = {
  // Public endpoints
  getPackages: (category?: string, search?: string): Promise<TourPackage[]> => {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.append('category', category);
    if (search && search.trim()) params.append('search', search.trim());
    const query = params.toString() ? `?${params.toString()}` : '';
    return request<TourPackage[]>(`/packages${query}`);
  },

  createBooking: (booking: Partial<Booking>): Promise<Booking> => {
    return request<Booking>('/bookings', {
      method: 'POST',
      body: JSON.stringify(booking)
    });
  },

  createCallback: (callback: Partial<CallbackRequest>): Promise<CallbackRequest> => {
    return request<CallbackRequest>('/callbacks', {
      method: 'POST',
      body: JSON.stringify(callback)
    });
  },

  // Admin Auth endpoints
  adminLogin: async (userId: string, password: string): Promise<{ token: string; userId: string; role: string }> => {
    const res = await request<{ token: string; userId: string; role: string }>('/admin/login', {
      method: 'POST',
      body: JSON.stringify({ userId, password })
    });
    setStoredToken(res.token);
    return res;
  },

  adminMe: (): Promise<{ authenticated: boolean; userId: string; role: string }> => {
    return request('/admin/me');
  },

  adminLogout: async (): Promise<void> => {
    try {
      await request('/admin/logout', { method: 'POST' });
    } finally {
      setStoredToken(null);
    }
  },

  getAdminUsers: (): Promise<AdminUser[]> => {
    return request<AdminUser[]>('/admin/users');
  },

  createAdminUser: (userId: string, password: string): Promise<AdminUser> => {
    return request<AdminUser>('/admin/users', {
      method: 'POST',
      body: JSON.stringify({ userId, password })
    });
  },

  // Admin Protected CRUD endpoints
  uploadImage: async (file: File): Promise<{ imageUrl: string; filename: string }> => {
    const token = getStoredToken();
    const formData = new FormData();
    formData.append('file', file);
    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const res = await fetch(`${DIRECT_URL}/upload`, {
        method: 'POST',
        headers,
        body: formData
      });
      if (res.ok) {
        return await res.json();
      }
      if (res.status === 401 || res.status === 400) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `Upload failed (${res.status})`);
      }
    } catch (err: any) {
      if (err.message && !err.message.includes('Failed to fetch')) {
        throw err;
      }
    }

    const res = await fetch(`${PROXY_URL}/upload`, {
      method: 'POST',
      headers,
      body: formData
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `Upload failed (${res.status})`);
    }
    return await res.json();
  },

  createPackage: (pkg: Partial<TourPackage>): Promise<TourPackage> => {
    return request<TourPackage>('/packages', {
      method: 'POST',
      body: JSON.stringify(pkg)
    });
  },

  deletePackage: (id: string): Promise<{ id: string; deleted: boolean }> => {
    return request(`/packages/${id}`, { method: 'DELETE' });
  },

  getBookings: (): Promise<Booking[]> => {
    return request<Booking[]>('/bookings');
  },

  updateBookingStatus: (bookingId: string, status: string): Promise<{ bookingId: string; status: string }> => {
    return request(`/bookings/${bookingId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
  },

  deleteBooking: (bookingId: string): Promise<{ bookingId: string; deleted: boolean }> => {
    return request(`/bookings/${bookingId}`, { method: 'DELETE' });
  },

  getCallbacks: (): Promise<CallbackRequest[]> => {
    return request<CallbackRequest[]>('/callbacks');
  },

  deleteCallback: (id: string): Promise<{ id: string; deleted: boolean }> => {
    return request(`/callbacks/${id}`, { method: 'DELETE' });
  }
};
