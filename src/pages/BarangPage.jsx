import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getBarang, createBarang, updateBarang, deleteBarang } from '../api/barangServices';
import BarangForm from '../components/barang/BarangForm';
import BarangList from '../components/barang/BarangList';
import './BarangPage.css';

const BarangPage = () => {
  const { user } = useAuth();
  const [barang, setBarang] = useState([]);
  const [editingBarang, setEditingBarang] = useState(null);

  useEffect(() => {
    fetchBarang();
  }, []);

  const fetchBarang = async () => {
    try {
      const data = await getBarang();
      setBarang(data);
    } catch (error) {
      console.error('Error fetching barang:', error);
    }
  };

  const handleCreate = async (formData) => {
    await createBarang(formData);
    fetchBarang();
  };

  const handleUpdate = async (id, formData) => {
    await updateBarang(id, formData);
    setEditingBarang(null);
    fetchBarang();
  };

  const handleDelete = async (id) => {
    await deleteBarang(id);
    fetchBarang();
  };

  return (
    <div className="barang-page">
      <h1 className="page-title">Manajemen Barang</h1>
      
      {user?.role === 'admin' && (
        <div className="form-section">
          <h2 className="section-title">
            {editingBarang ? 'Edit Barang' : 'Tambah Barang Baru'}
          </h2>
          <BarangForm 
            onSubmit={editingBarang ? (data) => handleUpdate(editingBarang.id, data) : handleCreate}
            initialData={editingBarang}
            onCancel={() => setEditingBarang(null)}
          />
        </div>
      )}
      
      <div className="list-section">
        <h2 className="section-title">Daftar Barang</h2>
        <BarangList 
          items={barang} 
          onEdit={setEditingBarang} 
          onDelete={handleDelete}
          canEdit={user?.role === 'admin'}
        />
      </div>
    </div>
  );
};

export default BarangPage;