const pool = require('../config/dbConfig');

/**
 * Create users table if it doesn't exist
 * Uses existing schema if table already exists
 */
async function createUsersTable() {
  try {
    // Check if table exists
    const [tables] = await pool.query(`SHOW TABLES LIKE 'users'`);
    
    if (tables.length === 0) {
      // Table doesn't exist, create it
      const query = `
        CREATE TABLE IF NOT EXISTS users (
          id INT PRIMARY KEY AUTO_INCREMENT,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL UNIQUE,
          password_hash VARCHAR(255) NOT NULL,
          phone VARCHAR(20) UNIQUE,
          city VARCHAR(100),
          is_verified BOOLEAN DEFAULT 0,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          INDEX idx_email (email),
          INDEX idx_is_verified (is_verified)
        )
      `;
      
      await pool.query(query);
      console.log('✅ Users table created successfully');
    } else {
      console.log('✅ Users table already exists');
    }
  } catch (error) {
    console.error('❌ Error with users table:', error.message);
    throw error;
  }
}

/**
 * User model - database operations for users
 */
class UserModel {
  // Create a new user
  static async createUser(userData) {
    const query = `
      INSERT INTO users (name, email, password_hash, phone, city)
      VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await pool.query(query, [
      userData.name,
      userData.email,
      userData.password,
      userData.phone || null,
      userData.city || null
    ]);
    return result.insertId;
  }

  // Get user by email
  static async getUserByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await pool.query(query, [email]);
    return rows[0] || null;
  }

  // Get user by ID
  static async getUserById(userId) {
    const query = 'SELECT id, name, email, phone, city, is_verified, created_at FROM users WHERE id = ?';
    const [rows] = await pool.query(query, [userId]);
    return rows[0] || null;
  }

  // Update user profile
  static async updateUser(userId, userData) {
    const query = `
      UPDATE users 
      SET name = ?, phone = ?, city = ?
      WHERE id = ?
    `;
    const [result] = await pool.query(query, [
      userData.name || null,
      userData.phone || null,
      userData.city || null,
      userId
    ]);
    return result.affectedRows > 0;
  }

  // Get user for authentication (includes password)
  static async getUserForAuth(email) {
    const query = 'SELECT id, name, email, password_hash FROM users WHERE email = ?';
    const [rows] = await pool.query(query, [email]);
    return rows[0] || null;
  }

  // Check if email exists
  static async emailExists(email) {
    const query = 'SELECT id FROM users WHERE email = ?';
    const [rows] = await pool.query(query, [email]);
    return rows.length > 0;
  }

  // Mark user as verified
  static async verifyUser(userId) {
    const query = 'UPDATE users SET is_verified = 1 WHERE id = ?';
    const [result] = await pool.query(query, [userId]);
    return result.affectedRows > 0;
  }
}

module.exports = {
  createUsersTable,
  UserModel
};
