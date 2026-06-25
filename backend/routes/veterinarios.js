const express = require('express');
const pool = require('../db');

const router = express.Router();

router.get('/', async (req, res) => {

    const veterinarios = await pool.query(
        'SELECT * FROM veterinarios'
    );

    res.json(veterinarios.rows);

});

module.exports = router;