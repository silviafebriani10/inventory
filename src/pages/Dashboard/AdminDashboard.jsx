import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Statistic } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { getBarangList } from '../../api/barangService';
import { getTransaksiStats } from '../../api/transaksiService';

const AdminDashboard = () => {
  const [barangCount, setBarangCount] = useState(0);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [barangRes, statsRes] = await Promise.all([
          getBarangList(),
          getTransaksiStats()
        ]);
        setBarangCount(barangRes.length);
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
              title="Total Barang"
              value={barangCount}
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
        <Col span={12}>
          <Card title="Barang Stok Rendah" loading={loading}>
            {/* TODO: Add low stock items list */}
          </Card>
        </Col>
        <Col span={12}>
          <Card title="Transaksi Terakhir" loading={loading}>
            {/* TODO: Add recent transactions */}
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminDashboard;