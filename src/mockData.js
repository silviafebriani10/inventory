export const mockBarang = [
  { id: 1, namaBarang: 'Laptop', kategori: 'Elektronik', stok: 10, lokasi: 'Rak A1' },
  { id: 2, namaBarang: 'Printer', kategori: 'Elektronik', stok: 5, lokasi: 'Rak A2' }
];

export const mockTransaksi = [
  { 
    id: 1, 
    idBarang: 1, 
    jenisTransaksi: 'masuk', 
    jumlah: 5, 
    tanggal: '2023-05-01T10:00:00Z',
    userId: 1 
  }
];