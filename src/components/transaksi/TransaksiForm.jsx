import { useState } from 'react';
import './TransaksiForm.css';

const TransaksiForm = ({ onSubmit, barangOptions, isPetugas }) => {
  const [formData, setFormData] = useState({
    idBarang: '',
    jenisTransaksi: isPetugas ? 'keluar' : 'masuk', // Default untuk petugas
    jumlah: 0,
    keterangan: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'jumlah' ? parseInt(value) || 0 : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-row">
        <div className="form-group">
          <label>Barang</label>
          <select
            name="idBarang"
            value={formData.idBarang}
            onChange={handleChange}
            required
          >
            <option value="">Pilih Barang</option>
            {barangOptions.map(barang => (
              <option key={barang.id} value={barang.id}>
                {barang.namaBarang} - {barang.kategori} (Stok: {barang.stok})
              </option>
            ))}
          </select>
        </div>
        
        <div className="form-group">
          <label>Jenis Transaksi</label>
          <select
            name="jenisTransaksi"
            value={formData.jenisTransaksi}
            onChange={handleChange}
            required
          >
            <option value="masuk">Barang Masuk</option>
            <option value="keluar">Barang Keluar</option>
          </select>
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Jumlah</label>
          <input
            type="number"
            name="jumlah"
            value={formData.jumlah}
            onChange={handleChange}
            required
            min="1"
          />
        </div>
        
        <div className="form-group">
          <label>Keterangan</label>
          <input
            type="text"
            name="keterangan"
            value={formData.keterangan}
            onChange={handleChange}
          />
        </div>
      </div>
      
      <div className="form-actions">
        <button type="submit" className="button button-primary">
          Simpan Transaksi
        </button>
      </div>

      {!isPetugas && (
        <select 
          name="jenisTransaksi" 
          value={formData.jenisTransaksi}
          onChange={handleChange}
        >
          <option value="masuk">Barang Masuk</option>
          <option value="keluar">Barang Keluar</option>
        </select>
      )}
      
      {isPetugas && (
        <input 
          type="hidden" 
          name="jenisTransaksi" 
          value="keluar" 
        />
      )}
    </form>
  );
};

export default TransaksiForm;