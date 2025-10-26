import React, { useState, useEffect } from 'react';
import { Card, Space, Button, DatePicker } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import TransaksiTable from '../../components/transaksi/TransaksiTable';
import TransaksiStats from '../../components/transaksi/TransaksiStats';
import { getTransaksiList, getTransaksiStats } from '../../api/transaksiService';

const { RangePicker } = DatePicker;

const TransaksiListPage = () => {
  const [data, setData] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState([]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = {};
      if (dateRange.length === 2) {
        params.start_date = dateRange[0].format('YYYY-MM-DD');
        params.end_date = dateRange[1].format('YYYY-MM-DD');
      }

      const [transaksiList, transaksiStats] = await Promise.all([
        getTransaksiList(params),
        getTransaksiStats(params)
      ]);
      setData(transaksiList);
      setStats(transaksiStats);
    } catch (error) {
      console.error('Gagal memuat data transaksi:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [dateRange]);

  const handleDateChange = (dates) => {
    setDateRange(dates);
  };

  const handleViewDetail = (transaksi) => {
    // TODO: Implement detail view modal
    console.log('View transaksi:', transaksi);
  };

  return (
    <div className="transaksi-list-page">
      <TransaksiStats data={stats} />

      <Card
        title="Daftar Transaksi"
        extra={
          <Space>
            <RangePicker onChange={handleDateChange} />
            <Link to="/petugas/transaksi/tambah">
              <Button type="primary" icon={<PlusOutlined />}>
                Transaksi Baru
              </Button>
            </Link>
          </Space>
        }
      >
        <TransaksiTable
          data={data}
          loading={loading}
          onView={handleViewDetail}
        />
      </Card>
    </div>
  );
};

export default TransaksiListPage;