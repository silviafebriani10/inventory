import { useAuth } from '../context/AuthContext';
import RegisterForm from '../components/auth/RegisterForm';
import './RegisterPage.css';

const RegisterPage = () => {
  const { register } = useAuth(); // Pastikan ini ada di AuthContext

  const handleRegister = async (formData) => {
    try {
      await register(formData); // Panggil fungsi register dari AuthContext
    } catch (error) {
      console.error('Registration failed:', error);
      alert('Registrasi gagal: ' + error.message);
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <h1>Daftar Akun Baru</h1>
        <RegisterForm onSubmit={handleRegister} /> {/* Kirim fungsi ke child */}
      </div>
    </div>
  );
};

export default RegisterPage;