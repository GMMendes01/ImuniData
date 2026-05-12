import axios from 'axios';

const API_URL = 'http://localhost:8080/api/vacinacao';

export const api = {
  getAll: (params) => axios.get(API_URL, { params }),
  getById: (id) => axios.get(`${API_URL}/${id}`),
  create: (data) => axios.post(API_URL, data),
  update: (id, data) => axios.put(`${API_URL}/${id}`, data),
  delete: (id) => axios.delete(`${API_URL}/${id}`),
  getEstados: () => axios.get(`${API_URL}/estados`),
  getVacinas: () => axios.get(`${API_URL}/vacinas`),
};

export default api;