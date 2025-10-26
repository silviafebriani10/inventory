import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import TransaksiForm from '../components/transaksi/TransaksiForm';
import TransaksiList from '../components/transaksi/TransaksiList';
import './TransaksiPage.css';

const TransaksiPage = () => {
  const { user } = useAuth();
  const [transaksi, setTransaksi] = useState([]);
  const [barang, setBarang] = useState([]);

  // Data dummy (ganti dengan API call di production)
  useEffect(() => {
    const dummyBarang = [
      { id: 1, namaBarang: 'Laptop', stok: 10 },
      { id: 2, namaBarang: 'Printer', stok: 5 }
    ];
    
    const dummyTransaksi = [
      { id: 1, idBarang: 1, jenisTransaksi: 'masuk', jumlah: 5, tanggal: new Date() },
      { id: 2, idBarang: 2, jenisTransaksi: 'keluar', jumlah: 3, tanggal: new Date() }
    ];

    setBarang(dummyBarang);
    setTransaksi(dummyTransaksi);
  }, []);

  const handleCreate = (formData) => {
    const newTransaksi = {
      ...formData,
      id: Date.now(),
      tanggal: new Date()
    };
    setTransaksi([...transaksi, newTransaksi]);
  };

  return (
    <div className="transaksi-page">
      <h1 className="page-title">Manajemen Transaksi</h1>
      
      {(user?.role === 'admin' || user?.role === 'petugas') && (
        <div className="form-section">
          <h2 className="section-title">Buat Transaksi Baru</h2>
          <TransaksiForm 
            onSubmit={handleCreate}
            barangOptions={barang}
            isPetugas={user?.role === 'petugas'} // Batasi untuk petugas
          />
        </div>
      )}
      
      <div className="list-section">
        <h2 className="section-title">Riwayat Transaksi</h2>
        <TransaksiList 
          items={transaksi} 
          barangList={barang}
        />
      </div>
    </div>
  );
};

export default TransaksiPage;