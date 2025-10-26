import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-brand">Inventory Gudang</div>
      <div className="navbar-menu">
        {user && (
          <>
            <span className="navbar-user">Halo, {user.username}</span>
            <button onClick={logout} className="button button-secondary">
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;