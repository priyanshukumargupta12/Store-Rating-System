const pool = require('../config/database');

const getDashboard = async (req, res) => {
  try {
    const ownerId = req.user.id;
    console.log('Getting dashboard for store owner:', ownerId);

    const [stores] = await pool.query(
      'SELECT id FROM stores WHERE owner_id = ?',
      [ownerId]
    );

    console.log('Found stores:', stores.length);

    if (stores.length === 0) {
      console.log('No stores found for owner');
      return res.json({ 
        averageRating: 0, 
        ratedUsers: [],
        message: 'No stores found'
      });
    }

    const storeIds = stores.map(s => s.id);
    const placeholders = storeIds.map(() => '?').join(',');

    // Get average rating
    const [[{ averageRating }]] = await pool.query(
      `SELECT COALESCE(AVG(rating), 0) as averageRating FROM ratings WHERE store_id IN (${placeholders})`,
      storeIds
    );

    console.log('Average rating:', averageRating);

    // Get rated users
    const [ratedUsers] = await pool.query(
      `SELECT u.id, u.name, u.email, r.rating, r.created_at
       FROM ratings r
       JOIN users u ON r.user_id = u.id
       WHERE r.store_id IN (${placeholders})
       ORDER BY r.created_at DESC`,
      storeIds
    );

    console.log('Rated users found:', ratedUsers.length);

    res.json({ 
      averageRating: Number(averageRating),
      ratedUsers: ratedUsers
    });
  } catch (error) {
    console.error('Get dashboard error:', error);
    res.status(500).json({ 
      message: 'Failed to fetch dashboard', 
      error: error.message 
    });
  }
};

module.exports = { getDashboard };
