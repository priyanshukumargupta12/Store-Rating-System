import { useEffect, useState } from 'react';
import { adminAPI } from '../utils/api';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await adminAPI.getDashboard();
      setDashboard(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const cardStyle = {
    padding: '25px',
    border: '1px solid #ddd',
    textAlign: 'center',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    backgroundColor: 'white',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s'
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Admin Dashboard</h2>

      {dashboard && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '40px' }}>
            <div
              style={cardStyle}
              onClick={() => navigate('/admin/users')}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
            >
              <h4 style={{ color: '#666', margin: '0 0 10px 0' }}>Total Users</h4>
              <h1 style={{ color: '#007bff', margin: '0', fontSize: '36px' }}>{dashboard.totalUsers}</h1>
              <p style={{ color: '#999', margin: '5px 0 0 0', fontSize: '12px' }}>Click to manage</p>
            </div>

            <div
              style={cardStyle}
              onClick={() => navigate('/admin/stores')}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
            >
              <h4 style={{ color: '#666', margin: '0 0 10px 0' }}>Total Stores</h4>
              <h1 style={{ color: '#28a745', margin: '0', fontSize: '36px' }}>{dashboard.totalStores}</h1>
              <p style={{ color: '#999', margin: '5px 0 0 0', fontSize: '12px' }}>Click to manage</p>
            </div>

            <div style={cardStyle}>
              <h4 style={{ color: '#666', margin: '0 0 10px 0' }}>Total Ratings</h4>
              <h1 style={{ color: '#ffc107', margin: '0', fontSize: '36px' }}>{dashboard.totalRatings}</h1>
              <p style={{ color: '#999', margin: '5px 0 0 0', fontSize: '12px' }}>Submitted</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <button
              onClick={() => navigate('/admin/users')}
              style={{
                padding: '15px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '16px'
              }}
            >
              👥 Manage Users
            </button>
            <button
              onClick={() => navigate('/admin/stores')}
              style={{
                padding: '15px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '16px'
              }}
            >
              🏪 Manage Stores
            </button>
          </div>
        </>
      )}
    </div>
  );
}
