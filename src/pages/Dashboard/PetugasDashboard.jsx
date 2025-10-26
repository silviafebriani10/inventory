import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Statistic, Button } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { getTransaksiStats } from '../../api/transaksiService';

const PetugasDashboard = () => {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsRes = await getTransaksiStats();
        setStats(statsRes);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="dashboard-container">
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={8}>
          <Card>
            <Statistic
              title="Total Transaksi"
              value={stats.total_transaksi || 0}
              loading={loading}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="Barang Masuk"
              value={stats.total_masuk || 0}
              valueStyle={{ color: '#3f8600' }}
              prefix={<ArrowUpOutlined />}
              loading={loading}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="Barang Keluar"
              value={stats.total_keluar || 0}
              valueStyle={{ color: '#cf1322' }}
              prefix={<ArrowDownOutlined />}
              loading={loading}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={24}>
          <Card 
            title="Aksi Cepat" 
            loading={loading}
            extra={
              <Link to="/petugas/transaksi/tambah">
                <Button type="primary">Buat Transaksi Baru</Button>
              </Link>
            }
          >
            {/* TODO: Add quick actions */}
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default PetugasDashboard;