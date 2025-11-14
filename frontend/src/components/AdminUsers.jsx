import { useEffect, useState } from 'react';
import { adminAPI } from '../utils/api';
import { useNavigate } from 'react-router-dom';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
  const [sortBy, setSortBy] = useState('name');
  const [order, setOrder] = useState('ASC');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', address: '', role: 'normal_user' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    console.log('Component mounted, fetching users...');
    fetchUsers();
  }, []);

  useEffect(() => {
    console.log('Filters or sort changed:', { filters, sortBy, order });
    fetchUsers();
  }, [filters, sortBy, order]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError('');
      console.log('Calling adminAPI.getUsers with:', { ...filters, sortBy, order });
      
      const res = await adminAPI.getUsers({ ...filters, sortBy, order });
      console.log('API Response:', res.data);
      
      setUsers(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError('Failed to load users: ' + (err.message || 'Unknown error'));
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!newUser.name || !newUser.email || !newUser.password) {
      setError('Please fill all required fields');
      return;
    }

    try {
      await adminAPI.addUser(newUser);
      setSuccessMessage('User added successfully!');
      setNewUser({ name: '', email: '', password: '', address: '', role: 'normal_user' });
      setShowAddForm(false);
      setTimeout(() => {
        fetchUsers();
        setSuccessMessage('');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.errors?.[0] || 'Failed to add user');
    }
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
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
    fontWeight: 'bold',
    cursor: 'pointer'
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Manage Users</h2>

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

      {successMessage && (
        <div style={{
          backgroundColor: '#d4edda',
          color: '#155724',
          padding: '12px',
          marginBottom: '15px',
          borderRadius: '4px',
          border: '1px solid #c3e6cb'
        }}>
          ✓ {successMessage}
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
        {showAddForm ? 'Cancel' : '+ Add User'}
      </button>

      {showAddForm && (
        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '20px',
          marginBottom: '20px',
          borderRadius: '4px',
          border: '1px solid #dee2e6'
        }}>
          <h3>Add New User</h3>
          <form onSubmit={handleAddUser} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <input
              type="text"
              placeholder="Name (20-60 chars)"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              required
              style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
            <input
              type="email"
              placeholder="Email"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              required
              style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
            <input
              type="password"
              placeholder="Password (8-16, 1 uppercase, 1 special)"
              value={newUser.password}
              onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
              required
              style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
            <textarea
              placeholder="Address (max 400 chars)"
              value={newUser.address}
              onChange={(e) => setNewUser({ ...newUser, address: e.target.value })}
              style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
            <select
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
            >
              <option value="normal_user">Normal User</option>
              <option value="admin">Admin</option>
              <option value="store_owner">Store Owner</option>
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
                fontWeight: 'bold'
              }}
            >
              Add User
            </button>
          </form>
        </div>
      )}

      <div style={{ marginBottom: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '10px' }}>
        <input
          type="text"
          placeholder="Filter by Name"
          value={filters.name}
          onChange={(e) => setFilters({ ...filters, name: e.target.value })}
          style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
        />
        <input
          type="text"
          placeholder="Filter by Email"
          value={filters.email}
          onChange={(e) => setFilters({ ...filters, email: e.target.value })}
          style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
        />
        <input
          type="text"
          placeholder="Filter by Address"
          value={filters.address}
          onChange={(e) => setFilters({ ...filters, address: e.target.value })}
          style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
        />
        <select
          value={filters.role}
          onChange={(e) => setFilters({ ...filters, role: e.target.value })}
          style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
        >
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="normal_user">Normal User</option>
          <option value="store_owner">Store Owner</option>
        </select>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666', fontSize: '18px' }}>
          ⏳ Loading users...
        </div>
      ) : users && users.length > 0 ? (
        <table style={tableStyle}>
          <thead>
            <tr style={{ backgroundColor: '#007bff' }}>
              <th
                style={{ ...headerCellStyle, cursor: 'pointer' }}
                onClick={() => setOrder(order === 'ASC' ? 'DESC' : 'ASC')}
              >
                Name {sortBy === 'name' ? (order === 'ASC' ? '↑' : '↓') : ''}
              </th>
              <th style={headerCellStyle}>Email</th>
              <th style={headerCellStyle}>Address</th>
              <th style={headerCellStyle}>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id} style={{ backgroundColor: user.id % 2 === 0 ? '#f9f9f9' : 'white' }}>
                  <td style={cellStyle}>{user.name}</td>
                  <td style={cellStyle}>{user.email}</td>
                  <td style={cellStyle}>{user.address || 'N/A'}</td>
                  <td style={cellStyle}>
                    <span style={{
                      padding: '5px 10px',
                      borderRadius: '20px',
                      backgroundColor: user.role === 'admin' ? '#dc3545' : user.role === 'store_owner' ? '#ffc107' : '#17a2b8',
                      color: 'white',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      {user.role.replace('_', ' ').toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ ...cellStyle, textAlign: 'center', color: '#999' }}>
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      ) : (
        <div style={{ textAlign: 'center', padding: '40px', backgroundColor: '#f9f9f9', borderRadius: '4px', color: '#999' }}>
          <p style={{ fontSize: '18px' }}>👥 No users found</p>
        </div>
      )}
    </div>
  );
}
