import React from 'react';
import { Table, Tag, Space } from 'antd';
import { EyeOutlined } from '@ant-design/icons';

const TransaksiTable = ({ data, loading, onView }) => {
  const columns = [
    {
      title: 'ID Transaksi',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Tanggal',
      dataIndex: 'tanggal',
      key: 'tanggal',
    },
    {
      title: 'Jenis',
      dataIndex: 'jenis_transaksi',
      key: 'jenis_transaksi',
      render: (jenis) => (
        <Tag color={jenis === 'masuk' ? 'green' : 'red'}>
          {jenis === 'masuk' ? 'Masuk' : 'Keluar'}
        </Tag>
      ),
    },
    {
      title: 'Barang',
      key: 'barang',
      render: (_, record) => (
        <span>
          {record.barang.nama_barang} ({record.barang.kode_barang})
        </span>
      ),
    },
    {
      title: 'Jumlah',
      dataIndex: 'jumlah',
      key: 'jumlah',
    },
    {
      title: 'Petugas',
      key: 'petugas',
      render: (_, record) => (
        <span>{record.user.nama}</span>
      ),
    },
    {
      title: 'Aksi',
      key: 'actions',
      render: (_, record) => (
        <Space size="middle">
          <Button icon={<EyeOutlined />} onClick={() => onView(record)}>Detail</Button>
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

export default TransaksiTable;