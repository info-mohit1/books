const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Centralized fetch helper
async function request(path, options = {}, token = null) {
  const headers = { 
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const config = {
    ...options,
    headers,
  };

  const response = await fetch(`${API_URL}${path}`, config);
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Something went wrong');
  }
  
  return response.json();
}

// Room API Endpoints
export const getRooms = (query = '') => request(`/api/rooms${query}`);

export const getLatestRooms = () => request('/api/rooms/latest');

export const getRoom = (id) => request(`/api/rooms/${id}`);

export const getMyListings = (token) => request('/api/rooms/user/my-listings', { method: 'GET' }, token);

export const createRoom = (data, token) => request('/api/rooms', { 
  method: 'POST', 
  body: JSON.stringify(data) 
}, token);

export const updateRoom = (id, data, token) => request(`/api/rooms/${id}`, { 
  method: 'PUT', 
  body: JSON.stringify(data) 
}, token);

export const deleteRoom = (id, token) => request(`/api/rooms/${id}`, { method: 'DELETE' }, token);

// Booking API Endpoints
export const createBooking = (data, token) => request('/api/bookings', { 
  method: 'POST', 
  body: JSON.stringify(data) 
}, token);

export const getMyBookings = (token) => request('/api/bookings/my-bookings', { method: 'GET' }, token);

export const cancelBooking = (id, token) => request(`/api/bookings/${id}/cancel`, { method: 'PATCH' }, token);