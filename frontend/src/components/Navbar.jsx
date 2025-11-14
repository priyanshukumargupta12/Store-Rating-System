import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navStyle = {
    backgroundColor: '#007bff',
    padding: '15px 20px',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: '20px'
  };

  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    marginLeft: '20px',
    cursor: 'pointer',
    padding: '8px 12px',
    borderRadius: '4px',
    transition: 'background-color 0.3s'
  };

  return (
    <nav style={navStyle}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <h2 style={{ margin: 0, cursor: 'pointer' }} onClick={() => navigate('/')}>
          🏪 Store Rating System
        </h2>
        {user && (
          <div style={{ marginLeft: '40px', display: 'flex', gap: '20px' }}>
            {user.role === 'admin' && (
              <>
                <span
                  onClick={() => navigate('/admin')}
                  style={{
                    ...linkStyle,
                    backgroundColor: window.location.pathname === '/admin' ? 'rgba(255,255,255,0.2)' : 'transparent'
                  }}
                >
                  Dashboard
                </span>
                <span
                  onClick={() => navigate('/admin/users')}
                  style={{
                    ...linkStyle,
                    backgroundColor: window.location.pathname === '/admin/users' ? 'rgba(255,255,255,0.2)' : 'transparent'
                  }}
                >
                  Manage Users
                </span>
                <span
                  onClick={() => navigate('/admin/stores')}
                  style={{
                    ...linkStyle,
                    backgroundColor: window.location.pathname === '/admin/stores' ? 'rgba(255,255,255,0.2)' : 'transparent'
                  }}
                >
                  Manage Stores
                </span>
              </>
            )}
            {user.role === 'normal_user' && (
              <>
                <span
                  onClick={() => navigate('/user')}
                  style={{
                    ...linkStyle,
                    backgroundColor: window.location.pathname === '/user' ? 'rgba(255,255,255,0.2)' : 'transparent'
                  }}
                >
                  Browse Stores
                </span>
                <span
                  onClick={() => navigate('/user/profile')}
                  style={{
                    ...linkStyle,
                    backgroundColor: window.location.pathname === '/user/profile' ? 'rgba(255,255,255,0.2)' : 'transparent'
                  }}
                >
                  Profile
                </span>
              </>
            )}
            {user.role === 'store_owner' && (
              <>
                <span
                  onClick={() => navigate('/store-owner')}
                  style={{
                    ...linkStyle,
                    backgroundColor: window.location.pathname === '/store-owner' ? 'rgba(255,255,255,0.2)' : 'transparent'
                  }}
                >
                  My Dashboard
                </span>
              </>
            )}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        {user && <span style={{ fontSize: '14px' }}>👤 {user.name} ({user.role.replace('_', ' ')})</span>}
        <button
          onClick={handleLogout}
          style={{
            padding: '8px 16px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
