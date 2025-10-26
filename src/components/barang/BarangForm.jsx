import React from 'react';
import { Form, Input, Button, Select, message } from 'antd';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';

const { Option } = Select;

const BarangForm = ({ initialValues, onSubmit, loading }) => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    onSubmit(values);
  };

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={initialValues}
      onFinish={onFinish}
    >
      <Form.Item
        name="kode_barang"
        label="Kode Barang"
        rules={[{ required: true, message: 'Kode barang harus diisi' }]}
      >
        <Input placeholder="Masukkan kode barang" />
      </Form.Item>

      <Form.Item
        name="nama_barang"
        label="Nama Barang"
        rules={[{ required: true, message: 'Nama barang harus diisi' }]}
      >
        <Input placeholder="Masukkan nama barang" />
      </Form.Item>

      <Form.Item
        name="kategori"
        label="Kategori"
        rules={[{ required: true, message: 'Kategori harus dipilih' }]}
      >
        <Select placeholder="Pilih kategori">
          <Option value="elektronik">Elektronik</Option>
          <Option value="perabotan">Perabotan</Option>
          <Option value="alat_tulis">Alat Tulis</Option>
          <Option value="lainnya">Lainnya</Option>
        </Select>
      </Form.Item>

      <Form.Item
        name="stok"
        label="Stok"
        rules={[
          { required: true, message: 'Stok harus diisi' },
          { type: 'number', min: 0, transform: v => Number(v) }
        ]}
      >
        <Input type="number" placeholder="Masukkan jumlah stok" />
      </Form.Item>

      <Form.Item
        name="lokasi"
        label="Lokasi"
        rules={[{ required: true, message: 'Lokasi harus diisi' }]}
      >
        <Input placeholder="Masukkan lokasi barang" />
      </Form.Item>

      <Form.Item
        name="deskripsi"
        label="Deskripsi"
      >
        <Input.TextArea placeholder="Masukkan deskripsi barang" />
      </Form.Item>

      <Form.List name="spesifikasi">
        {(fields, { add, remove }) => (
          <>
            {fields.map(({ key, name, ...restField }) => (
              <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                <Form.Item
                  {...restField}
                  name={[name, 'nama']}
                  rules={[{ required: true, message: 'Nama spesifikasi harus diisi' }]}
                >
                  <Input placeholder="Nama spesifikasi" />
                </Form.Item>
                <Form.Item
                  {...restField}
                  name={[name, 'nilai']}
                  rules={[{ required: true, message: 'Nilai spesifikasi harus diisi' }]}
                >
                  <Input placeholder="Nilai spesifikasi" />
                </Form.Item>
                <MinusCircleOutlined onClick={() => remove(name)} />
              </Space>
            ))}
            <Form.Item>
              <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                Tambah Spesifikasi
              </Button>
            </Form.Item>
          </>
        )}
      </Form.List>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading} block>
          Simpan
        </Button>
      </Form.Item>
    </Form>
  );
};

export default BarangForm;