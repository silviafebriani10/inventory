import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Select, DatePicker, message } from 'antd';
import { getBarangList } from '../../api/barangService';

const { Option } = Select;

const TransaksiForm = ({ initialValues, onSubmit, loading }) => {
  const [form] = Form.useForm();
  const [barangList, setBarangList] = useState([]);
  const [barangLoading, setBarangLoading] = useState(false);

  useEffect(() => {
    const fetchBarang = async () => {
      setBarangLoading(true);
      try {
        const data = await getBarangList();
        setBarangList(data);
      } catch (error) {
        message.error('Gagal memuat data barang');
      } finally {
        setBarangLoading(false);
      }
    };
    fetchBarang();
  }, []);

  const onFinish = (values) => {
    onSubmit({
      ...values,
      tanggal: values.tanggal.format('YYYY-MM-DD')
    });
  };

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={initialValues}
      onFinish={onFinish}
    >
      <Form.Item
        name="jenis_transaksi"
        label="Jenis Transaksi"
        rules={[{ required: true, message: 'Jenis transaksi harus dipilih' }]}
      >
        <Select>
          <Option value="masuk">Barang Masuk</Option>
          <Option value="keluar">Barang Keluar</Option>
        </Select>
      </Form.Item>

      <Form.Item
        name="barang_id"
        label="Barang"
        rules={[{ required: true, message: 'Barang harus dipilih' }]}
      >
        <Select
          loading={barangLoading}
          showSearch
          optionFilterProp="children"
          placeholder="Pilih barang"
          filterOption={(input, option) =>
            option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
          }
        >
          {barangList.map(barang => (
            <Option key={barang.id} value={barang.id}>
              {barang.nama_barang} ({barang.kode_barang}) - Stok: {barang.stok}
            </Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        name="jumlah"
        label="Jumlah"
        rules={[
          { required: true, message: 'Jumlah harus diisi' },
          { type: 'number', min: 1, transform: v => Number(v) }
        ]}
      >
        <Input type="number" placeholder="Masukkan jumlah" />
      </Form.Item>

      <Form.Item
        name="tanggal"
        label="Tanggal Transaksi"
        rules={[{ required: true, message: 'Tanggal harus diisi' }]}
      >
        <DatePicker style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        name="keterangan"
        label="Keterangan"
      >
        <Input.TextArea placeholder="Masukkan keterangan transaksi" />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading} block>
          Simpan Transaksi
        </Button>
      </Form.Item>
    </Form>
  );
};

export default TransaksiForm;