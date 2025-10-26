import { mockTransaksi } from '../mockData';

let transaksiData = [...mockTransaksi];

export const getTransaksi = async () => {
  return new Promise(resolve => {
    setTimeout(() => resolve([...transaksiData]), 500);
  });
};

export const createTransaksi = async (transaksi) => {
  const newTransaksi = { 
    ...transaksi, 
    id: Date.now(),
    tanggal: new Date().toISOString()
  };
  transaksiData.push(newTransaksi);
  return newTransaksi;
};