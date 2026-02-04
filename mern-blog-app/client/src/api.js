import axios from 'axios';

// API base URL
const API_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
  getCurrentUser: () => api.get('/auth/me'),
};

// Blog API calls
export const blogAPI = {
  createBlog: (data) => api.post('/blogs', data),
  getAllBlogs: (params) => api.get('/blogs', { params }),
  getBlogById: (id) => api.get(`/blogs/${id}`),
  updateBlog: (id, data) => api.put(`/blogs/${id}`, data),
  deleteBlog: (id) => api.delete(`/blogs/${id}`),
  getBlogsByAuthor: (authorId) => api.get(`/blogs/author/${authorId}`),
  searchBlogs: (query) => api.get('/blogs', { params: { search: query } }),
  searchByTag: (tag) => api.get('/blogs', { params: { tag } }),
};

// Comment API calls
export const commentAPI = {
  addComment: (data) => api.post('/comments', data),
  getCommentsByBlog: (blogId) => api.get(`/comments/blog/${blogId}`),
  deleteComment: (id) => api.delete(`/comments/${id}`),
};

// Like API calls
export const likeAPI = {
  likeBlog: (blogId) => api.post(`/likes/${blogId}`),
  checkLikeStatus: (blogId) => api.get(`/likes/${blogId}`),
};

export default api;
