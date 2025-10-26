import React, { useState, useEffect } from 'react';
import { Button, Card, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import BarangTable from '../../components/barang/BarangTable';
import BarangFilter from '../../components/barang/BarangFilter';
import BarangDetailModal from '../../components/barang/BarangDetailModal';
import { getBarangList } from '../../api/barangService';

const BarangListPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({});
  const [selectedBarang, setSelectedBarang] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const fetchData = async () => {
    setLoading(true);
        try {
      const barangList = await getBarangList(filter);
      setData(barangList);
    } catch (error) {
      console.error('Gagal memuat data barang:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [filter]);

  const handleFilter = (filterValues) => {
    setFilter(filterValues);
  };

  const handleViewDetail = (barang) => {
    setSelectedBarang(barang);
    setModalVisible(true);
  };

  const handleEdit = (barang) => {
    // Navigasi ke halaman edit
    window.location.href = `/admin/barang/edit/${barang.id}`;
  };

  return (
    <div className="barang-list-page">
      <Card
        title="Daftar Barang"
        extra={
          <Space>
            <BarangFilter onFilter={handleFilter} loading={loading} />
            <Link to="/admin/barang/tambah">
              <Button type="primary" icon={<PlusOutlined />}>
                Tambah Barang
              </Button>
            </Link>
          </Space>
        }
      >
        <BarangTable
          data={data}
          loading={loading}
          onRefresh={fetchData}
          onView={handleViewDetail}
          onEdit={handleEdit}
        />
      </Card>

      <BarangDetailModal
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        data={selectedBarang}
      />
    </div>
  );
};

export default BarangListPage;