import axios from 'axios';

const API_URL = 'http://barang-service/api/barang';

export const getBarang = async () => {
  const token = localStorage.getItem('token');
  const response = await axios.get(API_URL, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const getBarangById = async (id) => {
  const token = localStorage.getItem('token');
  const response = await axios.get(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const createBarang = async (barangData) => {
  const token = localStorage.getItem('token');
  const response = await axios.post(API_URL, barangData, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const updateBarang = async (id, barangData) => {
  const token = localStorage.getItem('token');
  const response = await axios.put(`${API_URL}/${id}`, barangData, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const deleteBarang = async (id) => {
  const token = localStorage.getItem('token');
  const response = await axios.delete(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};