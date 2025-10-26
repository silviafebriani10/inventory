import apiClient from '../utils/apiClient';

export const getTransaksiList = async (params = {}) => {
  const response = await apiClient.get('/transaksi', { params });
  return response.data;
};

export const getTransaksiById = async (id) => {
  const response = await apiClient.get(`/transaksi/${id}`);
  return response.data;
};

export const createTransaksi = async (transaksiData) => {
  const response = await apiClient.post('/transaksi', transaksiData);
  return response.data;
};

export const getLaporanTransaksi = async (params = {}) => {
  const response = await apiClient.get('/transaksi/laporan', { params });
  return response.data;
};

export const getTransaksiStats = async () => {
  const response = await apiClient.get('/transaksi/stats');
  return response.data;
};