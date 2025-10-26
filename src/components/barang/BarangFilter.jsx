import React from 'react';
import { Form, Input, Button, Select, DatePicker, Space } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';

const { Option } = Select;
const { RangePicker } = DatePicker;

const BarangFilter = ({ onFilter, loading }) => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    onFilter(values);
  };

  const onReset = () => {
    form.resetFields();
    onFilter({});
  };

  return (
    <Form form={form} layout="inline" onFinish={onFinish}>
      <Form.Item name="search">
        <Input placeholder="Cari barang..." prefix={<SearchOutlined />} />
      </Form.Item>

      <Form.Item name="kategori">
        <Select placeholder="Pilih kategori" style={{ width: 150 }}>
          <Option value="elektronik">Elektronik</Option>
          <Option value="perabotan">Perabotan</Option>
          <Option value="alat_tulis">Alat Tulis</Option>
          <Option value="lainnya">Lainnya</Option>
        </Select>
      </Form.Item>

      <Form.Item name="lokasi">
        <Input placeholder="Lokasi" />
      </Form.Item>

      <Form.Item name="dateRange">
        <RangePicker placeholder={['Dari', 'Sampai']} />
      </Form.Item>

      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit" icon={<SearchOutlined />} loading={loading}>
            Cari
          </Button>
          <Button onClick={onReset} icon={<ReloadOutlined />}>
            Reset
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};

export default BarangFilter;