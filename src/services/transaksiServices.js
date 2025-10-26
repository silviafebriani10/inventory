import axios from 'axios';

const API_URL = 'http://transaksi-service/api/transaksi';

export const getTransaksi = async () => {
  const token = localStorage.getItem('token');
  const response = await axios.get(API_URL, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const getTransaksiById = async (id) => {
  const token = localStorage.getItem('token');
  const response = await axios.get(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const createTransaksi = async (transaksiData) => {
  const token = localStorage.getItem('token');
  const response = await axios.post(API_URL, transaksiData, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const getLaporanTransaksi = async (params = {}) => {
  const token = localStorage.getItem('token');
  const response = await axios.get(`${API_URL}/laporan`, {
    params,
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};