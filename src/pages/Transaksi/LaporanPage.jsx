import React, { useState, useEffect } from 'react';
import { Card, Table, DatePicker, Button, Space } from 'antd';
import { FileExcelOutlined } from '@ant-design/icons';
import { getLaporanTransaksi } from '../../api/transaksiService';

const { RangePicker } = DatePicker;

const LaporanPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState([]);

  const columns = [
    {
      title: 'Tanggal',
      dataIndex: 'tanggal',
      key: 'tanggal',
    },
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
      title: 'Jenis',
      dataIndex: 'jenis_transaksi',
      key: 'jenis_transaksi',
      render: (jenis) => (
        <span style={{ color: jenis === 'masuk' ? 'green' : 'red' }}>
          {jenis === 'masuk' ? 'Masuk' : 'Keluar'}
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
      dataIndex: 'nama_petugas',
      key: 'nama_petugas',
    },
  ];

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = {};
      if (dateRange.length === 2) {
        params.start_date = dateRange[0].format('YYYY-MM-DD');
        params.end_date = dateRange[1].format('YYYY-MM-DD');
      }

      const laporan = await getLaporanTransaksi(params);
      setData(laporan);
    } catch (error) {
      console.error('Gagal memuat laporan:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [dateRange]);

  const handleExport = () => {
    // TODO: Implement export to Excel
    message.info('Fitur export akan segera tersedia');
  };

  return (
    <Card
      title="Laporan Transaksi"
      extra={
        <Space>
          <RangePicker onChange={setDateRange} />
          <Button 
            type="primary" 
            icon={<FileExcelOutlined />} 
            onClick={handleExport}
          >
            Export Excel
          </Button>
        </Space>
      }
    >
      <Table
        columns={columns}
        dataSource={data}
        loading={loading}
        rowKey="id"
        pagination={{ pageSize: 10 }}
        scroll={{ x: true }}
      />
    </Card>
  );
};

export default LaporanPage;