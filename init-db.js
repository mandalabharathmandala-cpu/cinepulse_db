const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function initializeDatabase() {
  let connection;
  try {
    // First, connect without database to create it
    console.log('🔄 Connecting to MySQL...');
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      port: process.env.DB_PORT || 3306,
    });

    console.log('✅ Connected to MySQL');

    // Create database if it doesn't exist
    console.log(`🔄 Creating database "${process.env.DB_NAME}" if it doesn't exist...`);
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
    console.log(`✅ Database "${process.env.DB_NAME}" ready`);

    // Switch to the database
    await connection.query(`USE ${process.env.DB_NAME}`);
    console.log(`✅ Using database "${process.env.DB_NAME}"`);

    // Read and execute database schema
    const schemaPath = path.join(__dirname, 'database.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    
    console.log('🔄 Creating tables...');
    // Split by semicolon and execute each statement
    const statements = schemaSql.split(';').filter(stmt => stmt.trim());
    for (const statement of statements) {
      try {
        await connection.query(statement);
      } catch (err) {
        // Ignore "table already exists" errors
        if (!err.message.includes('already exists')) {
          console.error('Error executing statement:', err.message);
        }
      }
    }
    console.log('✅ Tables created/verified');

    // Read and execute seed data
    const seedPath = path.join(__dirname, 'seed-data.sql');
    if (fs.existsSync(seedPath)) {
      const seedSql = fs.readFileSync(seedPath, 'utf8');
      console.log('🔄 Seeding sample data...');
      const seedStatements = seedSql.split(';').filter(stmt => stmt.trim());
      for (const statement of seedStatements) {
        try {
          await connection.query(statement);
        } catch (err) {
          // Ignore duplicate entry errors
          if (!err.message.includes('Duplicate entry')) {
            console.warn('Warning:', err.message);
          }
        }
      }
      console.log('✅ Sample data seeded');
    }

    // Verify movies exist
    const [movies] = await connection.query('SELECT COUNT(*) as count FROM movies');
    console.log(`✅ Database initialized with ${movies[0].count} movies`);

    await connection.end();
    console.log('\n✅ Database initialization complete!');
    console.log('You can now start the server with: npm start\n');
  } catch (err) {
    console.error('❌ Database initialization failed:', err.message);
    console.error('\nMake sure:');
    console.error('1. MySQL is installed and running');
    console.error('2. Credentials in .env are correct');
    console.error('3. MySQL is accessible on localhost:3306');
    process.exit(1);
  }
}

initializeDatabase();
