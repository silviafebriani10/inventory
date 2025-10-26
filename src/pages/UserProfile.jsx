import { useAuth } from '../context/AuthContext';
import './UserProfile.css';

const UserProfile = () => {
  const { user } = useAuth();

  return (
    <div className="user-profile">
      <h1 className="profile-title">Profil Saya</h1>
      
      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar">
            {user?.username.charAt(0).toUpperCase()}
          </div>
          <h2>{user?.username}</h2>
          <span className="role-badge">{user?.role}</span>
        </div>
        
        <div className="profile-info">
          <div className="info-item">
            <span className="info-label">Email:</span>
            <span className="info-value">{user?.email}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Role:</span>
            <span className="info-value">{user?.role}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Bergabung:</span>
            <span className="info-value">1 Jan 2023</span>
          </div>
        </div>
      </div>
      
      <div className="user-actions">
        <h3 className="actions-title">Aksi</h3>
        <div className="action-buttons">
          <button className="btn btn-edit">
            <i className="icon-edit"></i> Ubah Profil
          </button>
          <button className="btn btn-history">
            <i className="icon-history"></i> Riwayat Transaksi
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;