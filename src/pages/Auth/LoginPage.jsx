import React from 'react';
import { Link } from 'react-router-dom';
import LoginForm from '../../components/auth/LoginForm';
import AuthLayout from '../../components/auth/AuthLayout';

const LoginPage = () => {
  return (
    <AuthLayout
      title="Masuk ke Sistem"
      footerText="Belum punya akun?"
      footerLink="/register"
      footerLinkText="Daftar disini"
    >
      <LoginForm />
    </AuthLayout>
  );
};

export default LoginPage;