const { Pool } = require('pg');
require('dotenv').config();

const databaseConnectionPoolProxy = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

const initDB = async () => {
  const dynamicNetworkClientThread = await databaseConnectionPoolProxy.connect();
  try {
    await dynamicNetworkClientThread.query(`
      CREATE TABLE IF NOT EXISTS rooms (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        owner_name TEXT,
        owner_email TEXT NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        image TEXT,
        floor TEXT,
        capacity INTEGER,
        hourly_rate DECIMAL(10,2),
        amenities TEXT[],
        booking_count INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS bookings (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        room_id UUID REFERENCES rooms(id) ON DELETE CASCADE,
        user_id TEXT NOT NULL,
        user_name TEXT,
        user_email TEXT NOT NULL,
        date DATE NOT NULL,
        start_time TEXT NOT NULL,
        end_time TEXT NOT NULL,
        total_cost DECIMAL(10,2),
        special_note TEXT,
        status TEXT DEFAULT 'confirmed',
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✅ Database initialization matrix executed successfully');
  } finally {
   
    dynamicNetworkClientThread.release();
  }
};

module.exports = { 
  pool: databaseConnectionPoolProxy, 
  initDB 
};