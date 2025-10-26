import React, { useContext } from 'react';
import { Layout, Dropdown, Menu, Avatar, Badge } from 'antd';
import { 
  BellOutlined, 
  LogoutOutlined, 
  UserOutlined 
} from '@ant-design/icons';
import { AuthContext } from '../../contexts/AuthContext';
import './Navbar.css';

const { Header } = Layout;

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  const menu = (
    <Menu>
      <Menu.Item key="profile">
        <UserOutlined /> Profil
      </Menu.Item>
      <Menu.Item key="logout" onClick={logout}>
        <LogoutOutlined /> Keluar
      </Menu.Item>
    </Menu>
  );

  return (
    <Header className="site-layout-header">
      <div className="navbar-right">
        <Badge count={5} className="notification-badge">
          <BellOutlined className="notification-icon" />
        </Badge>
        
        <Dropdown overlay={menu} trigger={['click']}>
          <div className="user-dropdown">
            <Avatar 
              src={user?.foto || null} 
              icon={<UserOutlined />} 
              className="user-avatar"
            />
            <span className="user-name">{user?.nama}</span>
          </div>
        </Dropdown>
      </div>
    </Header>
  );
};

export default Navbar;