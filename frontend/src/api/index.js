import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

export const movieAPI = {
  getAll: () => api.get('/movies'),
  getById: (id) => api.get(`/movies/${id}`),
  search: (q) => api.get(`/movies/search?q=${q}`),
  sync: () => api.post('/movies/sync'),
}

export const showtimeAPI = {
  getByMovie: (movieId) => api.get(`/showtimes/movie/${movieId}`),
  getByMovieAndDate: (movieId, date) =>
    api.get(`/showtimes/movie/${movieId}/date?date=${date}`),
  getById: (id) => api.get(`/showtimes/${id}`),
}

export const bookingAPI = {
  create: (data) => api.post('/bookings', data),
  getByRef: (ref) => api.get(`/bookings/ref/${ref}`),
  getByEmail: (email) => api.get(`/bookings/user?email=${email}`),
}

export default api
