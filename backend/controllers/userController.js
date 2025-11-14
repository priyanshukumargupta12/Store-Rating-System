const pool = require('../config/database');

const getStores = async (req, res) => {
  try {
    const { search, sortBy = 'name', order = 'ASC' } = req.query;
    const userId = req.user.id;

    let query = `
      SELECT s.id, s.name, s.address, COALESCE(AVG(r.rating), 0) as overallRating,
             COALESCE(ur.rating, null) as userRating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      LEFT JOIN ratings ur ON s.id = ur.store_id AND ur.user_id = ?
      WHERE 1=1
    `;
    const params = [userId];

    if (search) {
      query += ' AND (s.name LIKE ? OR s.address LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' GROUP BY s.id';
    const allowedSortFields = ['s.name', 's.address'];
    if (allowedSortFields.includes(sortBy)) {
      query += ` ORDER BY ${sortBy} ${order === 'DESC' ? 'DESC' : 'ASC'}`;
    }

    const [stores] = await pool.query(query, params);
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch stores', error: error.message });
  }
};

const submitRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user.id;

    const [existing] = await pool.query(
      'SELECT id FROM ratings WHERE user_id = ? AND store_id = ?',
      [userId, storeId]
    );

    if (existing.length > 0) {
      await pool.query('UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?',
        [rating, userId, storeId]);
    } else {
      await pool.query('INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)',
        [userId, storeId, rating]);
    }

    res.json({ message: 'Rating submitted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to submit rating', error: error.message });
  }
};

module.exports = { getStores, submitRating };
