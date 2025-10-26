import { useState } from 'react';
import './RegisterForm.css';

const RegisterForm = ({ onSubmit }) => {
  const [userData, setUserData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'user' // Default role
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(userData);
  };

  return (
    <form onSubmit={handleSubmit} className="register-form">
      <div className="form-group">
        <label htmlFor="username">Username</label>
        <input
          type="text"
          id="username"
          name="username"
          value={userData.username}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={userData.email}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          value={userData.password}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="role">Role</label>
        <select
          id="role"
          name="role"
          value={userData.role}
          onChange={handleChange}
          className="role-select"
        >
          <option value="admin">Admin Gudang</option>
          <option value="petugas">Petugas Gudang</option>
          <option value="petugas">Pengguna</option>
        </select>
      </div>
      <button type="submit" className="button button-primary">
        Register
      </button>
    </form>
  );
};

export default RegisterForm;