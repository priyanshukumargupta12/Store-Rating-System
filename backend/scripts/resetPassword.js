const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');
require('dotenv').config();

const resetPassword = async () => {
  try {
    const newPassword = 'Admin@123';
    
    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    
    console.log('\n========== PASSWORD RESET ==========');
    console.log('New Password: Admin@123');
    console.log('Hashed Password:', hashedPassword);

    // Connect to database
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    // First, check existing admin users
    const [admins] = await connection.query(
      'SELECT id, name, email, role FROM users WHERE role = ?',
      ['admin']
    );

    if (admins.length === 0) {
      console.log('\n⚠️  No admin users found. Creating new admin...');
      
      const adminName = 'System Administrator User Name';
      const adminEmail = 'admin@example.com';
      
      await connection.query(
        'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
        [adminName, adminEmail, hashedPassword, 'Admin Address', 'admin']
      );
      
      console.log('✓ Admin user created successfully');
    } else {
      console.log('\n✓ Existing admin users found:');
      admins.forEach(admin => {
        console.log(`  - ${admin.name} (${admin.email})`);
      });
      
      // Update all admin passwords
      const [result] = await connection.query(
        'UPDATE users SET password = ? WHERE role = ?',
        [hashedPassword, 'admin']
      );
      
      console.log(`\n✓ Updated ${result.affectedRows} admin user(s)`);
    }

    // Verify update
    const [updatedAdmins] = await connection.query(
      'SELECT id, name, email, role FROM users WHERE role = ?',
      ['admin']
    );

    console.log('\n========== LOGIN CREDENTIALS ==========');
    updatedAdmins.forEach(admin => {
      console.log(`Email: ${admin.email}`);
      console.log(`Password: Admin@123`);
    });
    console.log('=====================================\n');

    await connection.end();
    process.exit(0);
  } catch (error) {
    console.error('Error resetting password:', error.message);
    process.exit(1);
  }
};

resetPassword();
