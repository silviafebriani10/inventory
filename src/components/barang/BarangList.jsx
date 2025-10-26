import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { getBarang, deleteBarang } from '../../services/barangService';
import { Link } from 'react-router-dom';

const BarangList = () => {
  const [barang, setBarang] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getBarang();
        setBarang(data);
      } catch (error) {
        console.error('Error fetching barang:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus barang ini?')) {
      try {
        await deleteBarang(id);
        setBarang(barang.filter(item => item._id !== id));
      } catch (error) {
        console.error('Error deleting barang:', error);
      }
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="barang-list">
      <h2>Daftar Barang Inventaris</h2>
      {user && user.role === 'admin' && (
        <Link to="/barang/tambah" className="btn btn-primary">Tambah Barang</Link>
      )}
      <table className="table">
        <thead>
          <tr>
            <th>Kode Barang</th>
            <th>Nama Barang</th>
            <th>Jumlah</th>
            <th>Satuan</th>
            <th>Lokasi</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {barang.map(item => (
            <tr key={item._id}>
              <td>{item.kode_barang}</td>
              <td>{item.nama_barang}</td>
              <td>{item.jumlah}</td>
              <td>{item.satuan}</td>
              <td>{item.lokasi}</td>
              <td>
                <Link to={`/barang/${item._id}`} className="btn btn-info">Detail</Link>
                {user && user.role === 'admin' && (
                  <>
                    <Link to={`/barang/edit/${item._id}`} className="btn btn-warning">Edit</Link>
                    <button onClick={() => handleDelete(item._id)} className="btn btn-danger">Hapus</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BarangList;