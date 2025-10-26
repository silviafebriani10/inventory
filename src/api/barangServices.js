import { mockBarang } from '../mockData';

let barangData = [...mockBarang];

export const getBarang = async () => {
  return new Promise(resolve => {
    setTimeout(() => resolve([...barangData]), 500);
  });
};

export const createBarang = async (barang) => {
  const newBarang = { ...barang, id: Date.now() };
  barangData.push(newBarang);
  return newBarang;
};

export const updateBarang = async (id, updates) => {
  barangData = barangData.map(item => 
    item.id === id ? { ...item, ...updates } : item
  );
  return { id, ...updates };
};

export const deleteBarang = async (id) => {
  barangData = barangData.filter(item => item.id !== id);
  return { id };
};