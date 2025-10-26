import React, { useContext } from 'react';
import { Layout, Menu } from 'antd';
import { 
  DashboardOutlined,
  AppstoreOutlined,
  InboxOutlined,
  FileTextOutlined,
  UserOutlined,
  SettingOutlined
} from '@ant-design/icons';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import './Sidebar.css';

const { Sider } = Layout;

const Sidebar = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  const adminItems = [
    {
      key: '/admin/dashboard',
      icon: <DashboardOutlined />,
      label: <Link to="/admin/dashboard">Dashboard</Link>,
    },
    {
      key: '/admin/barang',
      icon: <AppstoreOutlined />,
      label: <Link to="/admin/barang">Barang</Link>,
    },
    {
      key: '/admin/laporan',
      icon: <FileTextOutlined />,
      label: <Link to="/admin/laporan">Laporan</Link>,
    },
    {
      key: '/admin/pengguna',
      icon: <UserOutlined />,
      label: <Link to="/admin/pengguna">Pengguna</Link>,
    },
    {
      key: '/admin/pengaturan',
      icon: <SettingOutlined />,
      label: <Link to="/admin/pengaturan">Pengaturan</Link>,
    },
  ];

  const petugasItems = [
    {
      key: '/petugas/dashboard',
      icon: <DashboardOutlined />,
      label: <Link to="/petugas/dashboard">Dashboard</Link>,
    },
    {
      key: '/petugas/transaksi',
      icon: <InboxOutlined />,
      label: <Link to="/petugas/transaksi">Transaksi</Link>,
    },
  ];

  const items = user?.role === 'admin' ? adminItems : petugasItems;

  return (
    <Sider 
      width={250} 
      className="site-layout-sider"
      breakpoint="lg"
      collapsedWidth="0"
    >
      <div className="logo">
        <h2>Inventory Gudang</h2>
      </div>
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={items}
      />
    </Sider>
  );
};

export default Sidebar;