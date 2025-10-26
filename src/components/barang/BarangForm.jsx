import { useState } from 'react';
import './BarangForm.css';

const BarangForm = ({ onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState(initialData || {
    namaBarang: '',
    kategori: '',
    stok: 0,
    lokasi: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'stok' ? parseInt(value) || 0 : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    if (!initialData) {
      setFormData({
        namaBarang: '',
        kategori: '',
        stok: 0,
        lokasi: ''
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-row">
        <div className="form-group">
          <label>Nama Barang</label>
          <input
            type="text"
            name="namaBarang"
            value={formData.namaBarang}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Kategori</label>
          <input
            type="text"
            name="kategori"
            value={formData.kategori}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Stok</label>
          <input
            type="number"
            name="stok"
            value={formData.stok}
            onChange={handleChange}
            required
            min="0"
          />
        </div>
        
        <div className="form-group">
          <label>Lokasi</label>
          <input
            type="text"
            name="lokasi"
            value={formData.lokasi}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      
      <div className="form-actions">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="button button-secondary"
          >
            Batal
          </button>
        )}
        <button
          type="submit"
          className="button button-primary"
        >
          {initialData ? 'Update Barang' : 'Tambah Barang'}
        </button>
      </div>
    </form>
  );
};

export default BarangForm;