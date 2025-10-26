import React, { useState, useEffect } from 'react';
import { Card, message, Spin } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import BarangForm from '../../components/barang/BarangForm';
import { getBarangById, updateBarang } from '../../api/barangService';

const BarangEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [barang, setBarang] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchBarang = async () => {
      try {
        const data = await getBarangById(id);
        setBarang(data);
      } catch (error) {
        message.error('Gagal memuat data barang');
        navigate('/admin/barang');
      } finally {
        setLoading(false);
      }
    };
    fetchBarang();
  }, [id, navigate]);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      await updateBarang(id, values);
      message.success('Barang berhasil diperbarui');
      navigate('/admin/barang');
    } catch (error) {
      message.error('Gagal memperbarui barang');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <Spin size="large" />;
  }

  return (
    <Card title={`Edit Barang - ${barang?.nama_barang}`}>
      <BarangForm 
        initialValues={barang}
        onSubmit={handleSubmit} 
        loading={submitting}
      />
    </Card>
  );
};

export default BarangEditPage;