import { useEffect, useState } from 'react';
import { userAPI } from '../utils/api';
import { useNavigate } from 'react-router-dom';

export default function UserStores() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    console.log('UserStores component mounted');
    fetchStores();
  }, []);

  useEffect(() => {
    console.log('Search changed:', search);
    if (search.trim() !== '') {
      fetchStores();
    }
  }, [search]);

  const fetchStores = async () => {
    try {
      setLoading(true);
      setError('');
      console.log('Fetching stores with search:', search);
      
      const res = await userAPI.getStores({ search });
      console.log('API Response:', res.data);
      
      setStores(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Error fetching stores:', err);
      setError('Failed to load stores: ' + (err.message || 'Unknown error'));
      setStores([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRating = async (storeId, rating) => {
    if (rating === '') return;

    try {
      await userAPI.submitRating({ storeId, rating: parseInt(rating) });
      alert('Rating submitted successfully!');
      fetchStores();
    } catch (err) {
      console.error('Error submitting rating:', err);
      alert(err.response?.data?.message || 'Failed to submit rating');
    }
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
      <h2>🏪 Browse Stores & Submit Ratings</h2>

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

      <input
        type="text"
        placeholder="🔍 Search by store name or address"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: '100%',
          padding: '12px',
          marginBottom: '20px',
          boxSizing: 'border-box',
          border: '1px solid #ddd',
          borderRadius: '4px',
          fontSize: '14px'
        }}
      />

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666', fontSize: '18px' }}>
          ⏳ Loading stores...
        </div>
      ) : stores && stores.length > 0 ? (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
          <thead>
            <tr style={{ backgroundColor: '#007bff' }}>
              <th style={headerCellStyle}>Store Name</th>
              <th style={headerCellStyle}>Address</th>
              <th style={headerCellStyle}>Overall Rating</th>
              <th style={headerCellStyle}>Your Rating</th>
              <th style={headerCellStyle}>Action</th>
            </tr>
          </thead>
          <tbody>
            {stores.map((store, index) => (
              <tr key={store.id || index} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
                <td style={cellStyle}>
                  <strong>{store.name}</strong>
                </td>
                <td style={cellStyle}>{store.address}</td>
                <td style={cellStyle}>
                  <span style={{ fontWeight: 'bold', color: '#ffc107', fontSize: '16px' }}>
                    {Number(store.overallRating).toFixed(2)} ⭐
                  </span>
                </td>
                <td style={cellStyle}>
                  {store.userRating ? (
                    <span style={{ fontWeight: 'bold', color: '#28a745', fontSize: '16px' }}>
                      {store.userRating} ⭐
                    </span>
                  ) : (
                    <span style={{ color: '#999' }}>Not rated</span>
                  )}
                </td>
                <td style={cellStyle}>
                  <select
                    defaultValue={store.userRating || ''}
                    onChange={(e) => handleRating(store.id, e.target.value)}
                    style={{
                      padding: '8px 10px',
                      cursor: 'pointer',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      backgroundColor: 'white',
                      fontSize: '14px'
                    }}
                  >
                    <option value="">Select</option>
                    <option value="1">⭐ 1 - Poor</option>
                    <option value="2">⭐ 2 - Fair</option>
                    <option value="3">⭐ 3 - Good</option>
                    <option value="4">⭐ 4 - Very Good</option>
                    <option value="5">⭐ 5 - Excellent</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div style={{ textAlign: 'center', padding: '40px', backgroundColor: '#f9f9f9', borderRadius: '4px', color: '#999' }}>
          <p style={{ fontSize: '18px' }}>📭 No stores found</p>
          <p>Try adjusting your search</p>
        </div>
      )}

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '4px', fontSize: '12px', color: '#666' }}>
        <strong>Debug Info:</strong> Loaded {stores.length} stores | Loading: {loading ? 'Yes' : 'No'} | Search: "{search}"
      </div>
    </div>
  );
}
