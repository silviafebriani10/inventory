import React from 'react';
import { Table, Button, Space, Tag, Popconfirm, message } from 'antd';
import { EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { deleteBarang } from '../../api/barangService';

const BarangTable = ({ data, loading, onRefresh, onEdit, onView }) => {
  const handleDelete = async (id) => {
    try {
      await deleteBarang(id);
      message.success('Barang berhasil dihapus');
      onRefresh();
    } catch (error) {
      message.error('Gagal menghapus barang');
    }
  };

  const columns = [
    {
      title: 'Kode Barang',
      dataIndex: 'kode_barang',
      key: 'kode_barang',
    },
    {
      title: 'Nama Barang',
      dataIndex: 'nama_barang',
      key: 'nama_barang',
    },
    {
      title: 'Kategori',
      dataIndex: 'kategori',
      key: 'kategori',
    },
    {
      title: 'Stok',
      dataIndex: 'stok',
      key: 'stok',
      render: (stok) => <Tag color={stok < 10 ? 'red' : 'green'}>{stok}</Tag>,
    },
    {
      title: 'Lokasi',
      dataIndex: 'lokasi',
      key: 'lokasi',
    },
    {
      title: 'Aksi',
      key: 'actions',
      render: (_, record) => (
        <Space size="middle">
          <Button icon={<EyeOutlined />} onClick={() => onView(record)}>Detail</Button>
          <Button 
            type="primary" 
            icon={<EditOutlined />} 
            onClick={() => onEdit(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Apakah Anda yakin ingin menghapus barang ini?"
            onConfirm={() => handleDelete(record.id)}
            okText="Ya"
            cancelText="Tidak"
          >
            <Button danger icon={<DeleteOutlined />}>Hapus</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table 
      columns={columns} 
      dataSource={data} 
      loading={loading}
      rowKey="id"
      pagination={{ pageSize: 10 }}
      scroll={{ x: true }}
    />
  );
};

export default BarangTable;