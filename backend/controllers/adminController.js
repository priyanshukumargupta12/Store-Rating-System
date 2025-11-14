const pool = require('../config/database');
const { hashPassword } = require('../utils/passwordUtils');

const getDashboard = async (req, res) => {
  try {
    const [[{ totalUsers }]] = await pool.query('SELECT COUNT(*) as totalUsers FROM users');
    const [[{ totalStores }]] = await pool.query('SELECT COUNT(*) as totalStores FROM stores');
    const [[{ totalRatings }]] = await pool.query('SELECT COUNT(*) as totalRatings FROM ratings');

    res.json({ totalUsers, totalStores, totalRatings });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch dashboard', error: error.message });
  }
};

const addUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;
    const hashedPassword = await hashPassword(password);

    await pool.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashedPassword, address, role]
    );

    res.status(201).json({ message: 'User added successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add user', error: error.message });
  }
};

const getUsers = async (req, res) => {
  try {
    const { name, email, address, role, sortBy = 'name', order = 'ASC' } = req.query;
    let query = 'SELECT id, name, email, address, role FROM users WHERE 1=1';
    const params = [];

    if (name) { query += ' AND name LIKE ?'; params.push(`%${name}%`); }
    if (email) { query += ' AND email LIKE ?'; params.push(`%${email}%`); }
    if (address) { query += ' AND address LIKE ?'; params.push(`%${address}%`); }
    if (role) { query += ' AND role = ?'; params.push(role); }

    const allowedSortFields = ['name', 'email', 'address', 'role'];
    if (allowedSortFields.includes(sortBy)) {
      query += ` ORDER BY ${sortBy} ${order === 'DESC' ? 'DESC' : 'ASC'}`;
    }

    const [users] = await pool.query(query, params);
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch users', error: error.message });
  }
};

const addStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;
    await pool.query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
      [name, email, address, ownerId]
    );

    res.status(201).json({ message: 'Store added successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add store', error: error.message });
  }
};

const getStores = async (req, res) => {
  try {
    const { name, email, address, sortBy = 'name', order = 'ASC' } = req.query;
    let query = `
      SELECT s.id, s.name, s.email, s.address, COALESCE(AVG(r.rating), 0) as rating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE 1=1
    `;
    const params = [];

    if (name) { 
      query += ' AND s.name LIKE ?'; 
      params.push(`%${name}%`); 
    }
    if (email) { 
      query += ' AND s.email LIKE ?'; 
      params.push(`%${email}%`); 
    }
    if (address) { 
      query += ' AND s.address LIKE ?'; 
      params.push(`%${address}%`); 
    }

    query += ' GROUP BY s.id';

    // Safe sort - whitelist allowed fields
    const allowedSortFields = ['s.name', 's.email', 's.address', 'rating'];
    const safeSortBy = allowedSortFields.includes(sortBy) ? sortBy : 's.name';
    const safeOrder = order === 'DESC' ? 'DESC' : 'ASC';
    
    query += ` ORDER BY ${safeSortBy} ${safeOrder}`;

    console.log('Get stores query:', query);
    console.log('Params:', params);

    const [stores] = await pool.query(query, params);
    console.log('Stores found:', stores.length);
    
    res.json(stores);
  } catch (error) {
    console.error('Get stores error:', error);
    res.status(500).json({ message: 'Failed to fetch stores', error: error.message });
  }
};

module.exports = { getDashboard, addUser, getUsers, addStore, getStores };
