import { useEffect, useState } from 'react';
import { storeOwnerAPI } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function StoreOwnerDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    console.log('StoreOwnerDashboard component mounted');
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError('');
      console.log('Fetching store owner dashboard...');

      const res = await storeOwnerAPI.getDashboard();
      console.log('API Response:', res.data);

      setDashboard(res.data || {});
    } catch (err) {
      console.error('Error fetching dashboard:', err);
      setError('Failed to load dashboard: ' + (err.message || 'Unknown error'));
      setDashboard(null);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const cellStyle = {
    padding: '12px',
    textAlign: 'left',
    borderBottom: '1px solid #ddd'
  };

  const headerCellStyle = {
    ...cellStyle,
    backgroundColor: '#007bff',
    color: 'white',
    fontWeight: 'bold'
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>📊 My Store Dashboard</h2>
      <button onClick={handleLogout} style={{ float: 'right', padding: '10px', backgroundColor: '#dc3545', color: 'white', border: 'none', cursor: 'pointer' }}>
        Logout
      </button>

      {error && (
        <div style={{
          backgroundColor: '#f8d7da',
          color: '#721c24',
          padding: '12px',
          marginBottom: '15px',
          borderRadius: '4px',
          border: '1px solid #f5c6cb'
        }}>
          ✗ {error}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666', fontSize: '18px' }}>
          ⏳ Loading dashboard...
        </div>
      ) : dashboard ? (
        <>
          <div style={{
            backgroundColor: '#f8f9fa',
            padding: '30px',
            borderRadius: '8px',
            textAlign: 'center',
            marginBottom: '30px',
            border: '2px solid #007bff'
          }}>
            <h3 style={{ color: '#666', margin: '0 0 15px 0' }}>📈 Store Average Rating</h3>
            <div style={{
              fontSize: '48px',
              fontWeight: 'bold',
              color: '#ffc107',
              margin: '0'
            }}>
              {Number(dashboard.averageRating || 0).toFixed(2)} ⭐
            </div>
            <p style={{ color: '#999', margin: '10px 0 0 0' }}>
              Based on {dashboard.ratedUsers?.length || 0} ratings
            </p>
          </div>

          <h3 style={{ marginTop: '30px', marginBottom: '15px' }}>👥 Users Who Rated Your Store</h3>

          {dashboard.ratedUsers && dashboard.ratedUsers.length > 0 ? (
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
              <thead>
                <tr style={{ backgroundColor: '#007bff' }}>
                  <th style={headerCellStyle}>User Name</th>
                  <th style={headerCellStyle}>Email</th>
                  <th style={headerCellStyle}>Rating</th>
                  <th style={headerCellStyle}>Date</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.ratedUsers.map((user, index) => (
                  <tr key={user.id || index} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
                    <td style={cellStyle}>
                      <strong>{user.name}</strong>
                    </td>
                    <td style={cellStyle}>{user.email}</td>
                    <td style={cellStyle}>
                      <span style={{
                        fontWeight: 'bold',
                        color: '#ffc107',
                        fontSize: '16px'
                      }}>
                        {user.rating} ⭐
                      </span>
                    </td>
                    <td style={cellStyle}>
                      {new Date(user.created_at).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div style={{
              textAlign: 'center',
              padding: '40px',
              backgroundColor: '#f9f9f9',
              borderRadius: '4px',
              color: '#999'
            }}>
              <p style={{ fontSize: '18px' }}>📭 No ratings yet</p>
              <p>Your store hasn't received any ratings yet. Share your store with customers!</p>
            </div>
          )}

          <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '4px', fontSize: '12px', color: '#666' }}>
            <strong>Debug Info:</strong> Average Rating: {dashboard.averageRating} | Ratings Count: {dashboard.ratedUsers?.length || 0}
          </div>
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '40px', backgroundColor: '#f9f9f9', borderRadius: '4px', color: '#999' }}>
          <p style={{ fontSize: '18px' }}>⚠️ No data available</p>
        </div>
      )}
    </div>
  );
}
