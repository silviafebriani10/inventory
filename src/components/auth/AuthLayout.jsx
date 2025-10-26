import React from 'react';
import { Card, Row, Col } from 'antd';
import { Link } from 'react-router-dom';
import './AuthLayout.css';

const AuthLayout = ({ children, title, footerText, footerLink, footerLinkText }) => {
  return (
    <div className="auth-container">
      <Row justify="center" align="middle" style={{ minHeight: '100vh' }}>
        <Col xs={24} sm={20} md={16} lg={12} xl={8}>
          <Card title={title} className="auth-card">
            {children}
            <div className="auth-footer">
              {footerText} <Link to={footerLink}>{footerLinkText}</Link>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AuthLayout;