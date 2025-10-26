import React, { useState } from 'react';
import { Card, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import BarangForm from '../../components/barang/BarangForm';
import { createBarang } from '../../api/barangService';

const BarangCreatePage = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      await createBarang(values);
      message.success('Barang berhasil ditambahkan');
      navigate('/admin/barang');
    } catch (error) {
      message.error('Gagal menambahkan barang');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="Tambah Barang Baru">
      <BarangForm 
        onSubmit={handleSubmit} 
        loading={loading}
      />
    </Card>
  );
};

export default BarangCreatePage;