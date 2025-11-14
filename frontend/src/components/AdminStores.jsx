import { useEffect, useState } from 'react';
import { adminAPI } from '../utils/api';

export default function AdminStores() {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '' });
  const [sortBy, setSortBy] = useState('s.name');
  const [order, setOrder] = useState('ASC');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStore, setNewStore] = useState({ name: '', email: '', address: '', ownerId: '' });
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    console.log('Component mounted, fetching data...');
    fetchStores();
    fetchOwners();
  }, []);

  useEffect(() => {
    console.log('Filters or sort changed:', { filters, sortBy, order });
    fetchStores();
  }, [filters, sortBy, order]);

  const fetchStores = async () => {
    try {
      setLoading(true);
      setError('');
      console.log('Calling adminAPI.getStores with:', { ...filters, sortBy, order });
      
      const res = await adminAPI.getStores({ ...filters, sortBy, order });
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

  const fetchOwners = async () => {
    try {
      console.log('Fetching store owners...');
      const res = await adminAPI.getUsers({ role: 'store_owner' });
      console.log('Owners:', res.data);
      setOwners(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Error fetching owners:', err);
      setOwners([]);
    }
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    if (!newStore.name || !newStore.email || !newStore.address || !newStore.ownerId) {
      alert('Please fill all fields');
      return;
    }

    try {
      await adminAPI.addStore(newStore);
      alert('Store added successfully!');
      setNewStore({ name: '', email: '', address: '', ownerId: '' });
      setShowAddForm(false);
      fetchStores();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add store');
    }
  };

  const cellStyle = { padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' };
  const headerCellStyle = {
    ...cellStyle,
    backgroundColor: '#007bff',
    color: 'white',
    fontWeight: 'bold',
    cursor: 'pointer'
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Manage Stores</h2>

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

      <button
        onClick={() => setShowAddForm(!showAddForm)}
        style={{
          padding: '10px 20px',
          marginBottom: '20px',
          backgroundColor: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        {showAddForm ? '✕ Cancel' : '+ Add Store'}
      </button>

      {showAddForm && (
        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '20px',
          marginBottom: '20px',
          borderRadius: '4px',
          border: '1px solid #dee2e6'
        }}>
          <h3>Add New Store</h3>
          {owners.length === 0 ? (
            <p style={{ color: '#999' }}>⚠️ No store owners available. Please create a store owner user first.</p>
          ) : (
            <form onSubmit={handleAddStore} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <input
                type="text"
                placeholder="Store Name"
                value={newStore.name}
                onChange={(e) => setNewStore({ ...newStore, name: e.target.value })}
                required
                style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <input
                type="email"
                placeholder="Store Email"
                value={newStore.email}
                onChange={(e) => setNewStore({ ...newStore, email: e.target.value })}
                required
                style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <textarea
                placeholder="Store Address"
                value={newStore.address}
                onChange={(e) => setNewStore({ ...newStore, address: e.target.value })}
                required
                style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px', gridColumn: '1 / -1' }}
              />
              <select
                value={newStore.ownerId}
                onChange={(e) => setNewStore({ ...newStore, ownerId: e.target.value })}
                required
                style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="">Select Store Owner</option>
                {owners.map((owner) => (
                  <option key={owner.id} value={owner.id}>
                    {owner.name} ({owner.email})
                  </option>
                ))}
              </select>
              <button
                type="submit"
                style={{
                  padding: '10px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  gridColumn: '1 / -1'
                }}
              >
                Add Store
              </button>
            </form>
          )}
        </div>
      )}

      <div style={{ marginBottom: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
        <input
          type="text"
          placeholder="🔍 Filter by Name"
          value={filters.name}
          onChange={(e) => setFilters({ ...filters, name: e.target.value })}
          style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
        />
        <input
          type="text"
          placeholder="🔍 Filter by Email"
          value={filters.email}
          onChange={(e) => setFilters({ ...filters, email: e.target.value })}
          style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
        />
        <input
          type="text"
          placeholder="🔍 Filter by Address"
          value={filters.address}
          onChange={(e) => setFilters({ ...filters, address: e.target.value })}
          style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
        />
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666', fontSize: '18px' }}>
          ⏳ Loading stores...
        </div>
      ) : stores && stores.length > 0 ? (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
          <thead>
            <tr style={{ backgroundColor: '#007bff' }}>
              <th
                style={headerCellStyle}
                onClick={() => setSortBy('s.name')}
              >
                Store Name {sortBy === 's.name' ? (order === 'ASC' ? '↑' : '↓') : ''}
              </th>
              <th
                style={headerCellStyle}
                onClick={() => setSortBy('s.email')}
              >
                Email {sortBy === 's.email' ? (order === 'ASC' ? '↑' : '↓') : ''}
              </th>
              <th
                style={headerCellStyle}
                onClick={() => setSortBy('s.address')}
              >
                Address {sortBy === 's.address' ? (order === 'ASC' ? '↑' : '↓') : ''}
              </th>
              <th
                style={headerCellStyle}
                onClick={() => setSortBy('rating')}
              >
                Avg Rating {sortBy === 'rating' ? (order === 'ASC' ? '↑' : '↓') : ''}
              </th>
            </tr>
          </thead>
          <tbody>
            {stores.map((store, index) => (
              <tr key={store.id || index} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
                <td style={cellStyle}>{store.name}</td>
                <td style={cellStyle}>{store.email}</td>
                <td style={cellStyle}>{store.address}</td>
                <td style={cellStyle}>
                  <span style={{ fontWeight: 'bold', color: '#ffc107', fontSize: '16px' }}>
                    {Number(store.rating).toFixed(2)} ⭐
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div style={{ textAlign: 'center', padding: '40px', backgroundColor: '#f9f9f9', borderRadius: '4px', color: '#999' }}>
          <p style={{ fontSize: '18px' }}>📭 No stores found</p>
          {filters.name || filters.email || filters.address ? (
            <p>Try adjusting your filters</p>
          ) : (
            <button
              onClick={() => setShowAddForm(true)}
              style={{
                marginTop: '15px',
                padding: '10px 20px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              + Add First Store
            </button>
          )}
        </div>
      )}

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '4px', fontSize: '12px', color: '#666' }}>
        <strong>Debug Info:</strong> Loaded {stores.length} stores | Loading: {loading ? 'Yes' : 'No'} | Filters: {JSON.stringify(filters)}
      </div>
    </div>
  );
}
