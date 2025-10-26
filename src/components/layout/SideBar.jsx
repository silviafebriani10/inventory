import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './SideBar.css';

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <aside className="sidebar">
      <nav>
        <ul className="sidebar-menu">
          {/* Menu untuk semua role */}
          <li>
            <Link to="/" className="sidebar-link">
              Dashboard
            </Link>
          </li>

          {/* Menu khusus admin */}
          {user?.role === 'admin' && (
            <>
              <li>
                <Link to="/barang" className="sidebar-link">
                  Manajemen Barang
                </Link>
              </li>
              <li>
                <Link to="/users" className="sidebar-link">
                  Manajemen User
                </Link>
              </li>
            </>
          )}

          {/* Menu untuk admin dan petugas */}
          {(user?.role === 'admin' || user?.role === 'petugas') && (
            <li>
              <Link to="/transaksi" className="sidebar-link">
                Transaksi
              </Link>
            </li>
          )}

          {/* Menu untuk user biasa */}
          {user?.role === 'user' && (
            <li>
              <Link to="/profile" className="sidebar-link">
                Profil Saya
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;