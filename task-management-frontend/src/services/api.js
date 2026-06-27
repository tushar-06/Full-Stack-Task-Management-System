import axios from 'axios';

// Axios instance with base URL (Vite proxy config forwards this to http://localhost:8080)
const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const taskService = {
  // Get all tasks, with optional query filters (title, assignedTo, status, priority)
  getTasks: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key] !== undefined && filters[key] !== null && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    const response = await API.get(`/tasks?${params.toString()}`);
    return response.data;
  },

  // Get task by ID
  getTaskById: async (id) => {
    const response = await API.get(`/tasks/${id}`);
    return response.data;
  },

  // Create new task
  createTask: async (taskData) => {
    const response = await API.post('/tasks', taskData);
    return response.data;
  },

  // Update existing task
  updateTask: async (id, taskData) => {
    const response = await API.put(`/tasks/${id}`, taskData);
    return response.data;
  },

  // Delete task
  deleteTask: async (id) => {
    const response = await API.delete(`/tasks/${id}`);
    return response.data;
  },
};
