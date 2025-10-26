import React, { useState } from 'react';
import { Card, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import TransaksiForm from '../../components/transaksi/TransaksiForm';
import { createTransaksi } from '../../api/transaksiService';

const TransaksiCreatePage = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      await createTransaksi(values);
      message.success('Transaksi berhasil dicatat');
      navigate('/petugas/transaksi');
    } catch (error) {
      message.error('Gagal mencatat transaksi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="Catat Transaksi Baru">
      <TransaksiForm 
        onSubmit={handleSubmit} 
        loading={loading}
      />
    </Card>
  );
};

export default TransaksiCreatePage;