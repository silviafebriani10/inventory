import React from 'react';
import { Card, Row, Col, Statistic } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';

const TransaksiStats = ({ data }) => {
  return (
    <Row gutter={16} style={{ marginBottom: 24 }}>
      <Col span={8}>
        <Card>
          <Statistic
            title="Total Transaksi"
            value={data?.total_transaksi || 0}
          />
        </Card>
      </Col>
      <Col span={8}>
        <Card>
          <Statistic
            title="Barang Masuk"
            value={data?.total_masuk || 0}
            valueStyle={{ color: '#3f8600' }}
            prefix={<ArrowUpOutlined />}
          />
        </Card>
      </Col>
      <Col span={8}>
        <Card>
          <Statistic
            title="Barang Keluar"
            value={data?.total_keluar || 0}
            valueStyle={{ color: '#cf1322' }}
            prefix={<ArrowDownOutlined />}
          />
        </Card>
      </Col>
    </Row>
  );
};

export default TransaksiStats;