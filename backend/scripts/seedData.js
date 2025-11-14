const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const seedData = async () => {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log('\n========== SEEDING DATABASE ==========\n');

    // Hash password: User@123
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('User@123', salt);

    // Clear existing data (optional - comment out if you want to keep data)
    // await connection.query('DELETE FROM ratings');
    // await connection.query('DELETE FROM stores');
    // await connection.query('DELETE FROM users WHERE role != "admin"');

    // Add Sample Normal Users
    console.log('Adding sample normal users...');
    const normalUsers = [
      ['Rajesh Kumar Singh Sharma', 'rajesh@example.com', hashedPassword, 'Mumbai, Maharashtra', 'normal_user'],
      ['Priya Sharma Verma Patel', 'priya@example.com', hashedPassword, 'Delhi, India', 'normal_user'],
      ['Amit Kumar Gupta Singh', 'amit@example.com', hashedPassword, 'Bangalore, Karnataka', 'normal_user'],
      ['Neha Sharma Singh Kapoor', 'neha@example.com', hashedPassword, 'Pune, Maharashtra', 'normal_user'],
      ['Vikram Singh Patel Kumar', 'vikram@example.com', hashedPassword, 'Hyderabad, Telangana', 'normal_user']
    ];

    for (const user of normalUsers) {
      try {
        await connection.query(
          'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
          user
        );
        console.log(`✓ Added user: ${user[0]}`);
      } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          console.log(`⚠️  User already exists: ${user[0]}`);
        } else {
          throw err;
        }
      }
    }

    // Add Sample Store Owners
    console.log('\nAdding sample store owners...');
    const storeOwners = [
      ['Rajiv Kumar Sharma Singh', 'rajiv@example.com', hashedPassword, 'Mumbai, Maharashtra', 'store_owner'],
      ['Suresh Patel Verma Kumar', 'suresh@example.com', hashedPassword, 'Delhi, India', 'store_owner'],
      ['Deepak Singh Sharma Patel', 'deepak@example.com', hashedPassword, 'Bangalore, Karnataka', 'store_owner']
    ];

    const ownerIds = [];
    for (const owner of storeOwners) {
      try {
        const [result] = await connection.query(
          'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
          owner
        );
        ownerIds.push(result.insertId);
        console.log(`✓ Added store owner: ${owner[0]}`);
      } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          console.log(`⚠️  Store owner already exists: ${owner[0]}`);
          // Get the ID of existing owner
          const [existing] = await connection.query(
            'SELECT id FROM users WHERE email = ?',
            [owner[1]]
          );
          if (existing.length > 0) {
            ownerIds.push(existing[0].id);
          }
        } else {
          throw err;
        }
      }
    }

    // Add Sample Stores
    console.log('\nAdding sample stores...');
    const stores = [
      ['McDonald\'s Mumbai Central', 'mcdonalds.mumbai@example.com', 'Central Station, Mumbai, Maharashtra 400001', ownerIds[0] || 1],
      ['Starbucks Delhi Premium', 'starbucks.delhi@example.com', 'Connaught Place, Delhi 110001', ownerIds[1] || 2],
      ['Subway Bangalore Tech Park', 'subway.bangalore@example.com', 'WhiteField, Bangalore, Karnataka 560066', ownerIds[2] || 3],
      ['Pizza Hut Pune Downtown', 'pizzahut.pune@example.com', 'Koregaon Park, Pune, Maharashtra 411001', ownerIds[0] || 1],
      ['KFC Hyderabad HITEC City', 'kfc.hyderabad@example.com', 'HITEC City, Hyderabad, Telangana 500081', ownerIds[1] || 2],
      ['Dominos Kolkata South', 'dominos.kolkata@example.com', 'South Kolkata, Kolkata, West Bengal 700029', ownerIds[2] || 3],
      ['Taj Hotel Delhi Premium', 'taj.delhi@example.com', 'New Delhi, India 110011', ownerIds[0] || 1],
      ['ITC Hotels Mumbai Luxury', 'itc.mumbai@example.com', 'Fort, Mumbai, Maharashtra 400001', ownerIds[1] || 2]
    ];

    const storeIds = [];
    for (const store of stores) {
      try {
        const [result] = await connection.query(
          'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
          store
        );
        storeIds.push(result.insertId);
        console.log(`✓ Added store: ${store[0]}`);
      } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          console.log(`⚠️  Store already exists: ${store[0]}`);
          const [existing] = await connection.query(
            'SELECT id FROM stores WHERE email = ?',
            [store[1]]
          );
          if (existing.length > 0) {
            storeIds.push(existing[0].id);
          }
        } else {
          throw err;
        }
      }
    }

    // Add Sample Ratings
    console.log('\nAdding sample ratings...');
    const ratings = [
      [1, storeIds[0] || 1, 5],
      [2, storeIds[0] || 1, 4],
      [3, storeIds[1] || 2, 5],
      [4, storeIds[1] || 2, 3],
      [5, storeIds[2] || 3, 4],
      [1, storeIds[2] || 3, 4],
      [2, storeIds[3] || 4, 5],
      [3, storeIds[3] || 4, 5],
      [4, storeIds[4] || 5, 3],
      [5, storeIds[4] || 5, 4],
      [1, storeIds[5] || 6, 4],
      [2, storeIds[5] || 6, 4],
      [3, storeIds[6] || 7, 5],
      [4, storeIds[6] || 7, 5],
      [5, storeIds[7] || 8, 5],
      [1, storeIds[7] || 8, 4]
    ];

    for (const rating of ratings) {
      try {
        await connection.query(
          'INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE rating = ?',
          [...rating, rating[2]]
        );
        console.log(`✓ Added rating: User ${rating[0]} -> Store ${rating[1]}: ${rating[2]} stars`);
      } catch (err) {
        console.log(`⚠️  Rating already exists or error: ${err.message}`);
      }
    }

    console.log('\n========== SEEDING COMPLETE ==========');
    console.log('\n--- Test Credentials ---');
    console.log('Admin:\n  Email: admin@example.com\n  Password: Admin@123');
    console.log('\nNormal User:\n  Email: rajesh@example.com\n  Password: User@123');
    console.log('\nStore Owner:\n  Email: rajiv@example.com\n  Password: User@123');
    console.log('=====================================\n');

    await connection.end();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

seedData();
