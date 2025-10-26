import React from 'react';
import { Link } from 'react-router-dom';
import RegisterForm from '../../components/auth/RegisterForm';
import AuthLayout from '../../components/auth/AuthLayout';

const RegisterPage = () => {
  return (
    <AuthLayout
      title="Daftar Akun Baru"
      footerText="Sudah punya akun?"
      footerLink="/login"
      footerLinkText="Masuk disini"
    >
      <RegisterForm />
    </AuthLayout>
  );
};

export default RegisterPage;