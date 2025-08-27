import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const bookAPI = {
  // Get all books
  getAllBooks: () => api.get('/books'),
  
  // Get single book
  getBook: (id) => api.get(`/books/${id}`),
  
  // Create new book
  createBook: (bookData) => api.post('/books', bookData),
  
  // Update book
  updateBook: (id, bookData) => api.put(`/books/${id}`, bookData),
  
  // Delete book
  deleteBook: (id) => api.delete(`/books/${id}`),
};

export default api;