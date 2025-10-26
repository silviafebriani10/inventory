import React, { useState } from 'react';
import { Form, Input, Button, Select, message } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined } from '@ant-design/icons';
import { registerUser } from '../../api/authService';

const { Option } = Select;

const RegisterForm = ({ onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await registerUser(values);
      message.success('Registrasi berhasil');
      onSuccess?.();
    } catch (error) {
      message.error('Registrasi gagal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form name="register" onFinish={onFinish}>
      <Form.Item
        name="nama"
        rules={[{ required: true, message: 'Nama harus diisi' }]}
      >
        <Input prefix={<UserOutlined />} placeholder="Nama Lengkap" />
      </Form.Item>

      <Form.Item
        name="email"
        rules={[
          { required: true, message: 'Email harus diisi' },
          { type: 'email', message: 'Email tidak valid' }
        ]}
      >
        <Input prefix={<MailOutlined />} placeholder="Email" />
      </Form.Item>

      <Form.Item
        name="password"
        rules={[{ required: true, message: 'Password harus diisi' }]}
      >
        <Input.Password prefix={<LockOutlined />} placeholder="Password" />
      </Form.Item>

      <Form.Item
        name="role"
        rules={[{ required: true, message: 'Role harus dipilih' }]}
      >
        <Select placeholder="Pilih Role">
          <Option value="admin">Admin</Option>
          <Option value="petugas">Petugas Gudang</Option>
        </Select>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading} block>
          Daftar
        </Button>
      </Form.Item>
    </Form>
  );
};

export default RegisterForm;