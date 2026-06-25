const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'pet_turnos',
    password: 'BBss2211',
    port: 5432
});

module.exports = pool;