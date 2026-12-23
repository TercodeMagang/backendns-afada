import { Pool } from 'pg';

export const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'invito_db',
    password: 'lupasandi1224',
    port: 5432,
    max: 10,
    idleTimeoutMillis: 30000,
    keepAlive: true,
});

pool.query('SELECT 1')
    .then(() => console.log('✅ Database connected successfully!'))
    .catch((err) => console.error('❌ Database connection failed:', err));

pool.on('error', (err) => {
    console.error('Unexpected database error:', err);
});