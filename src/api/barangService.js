import apiClient from '../utils/apiClient';

export const getBarangList = async (params = {}) => {
  const response = await apiClient.get('/barang', { params });
  return response.data;
};

export const getBarangById = async (id) => {
  const response = await apiClient.get(`/barang/${id}`);
  return response.data;
};

export const createBarang = async (barangData) => {
  const response = await apiClient.post('/barang', barangData);
  return response.data;
};

export const updateBarang = async (id, barangData) => {
  const response = await apiClient.put(`/barang/${id}`, barangData);
  return response.data;
};

export const deleteBarang = async (id) => {
  const response = await apiClient.delete(`/barang/${id}`);
  return response.data;
};

export const searchBarang = async (query) => {
  const response = await apiClient.get('/barang/search', { params: { q: query } });
  return response.data;
};