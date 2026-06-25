const express = require('express');
const pool = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, async (req, res) => {

    const mascotas = await pool.query(
        `
        SELECT *
        FROM mascotas
        WHERE usuario_id = $1
        `,
        [req.usuario.id]
    );

    res.json(mascotas.rows);

});

router.post('/', auth, async (req, res) => {

    const {
        nombre,
        especie,
        raza,
        edad
    } = req.body;

    const mascota = await pool.query(
        `
        INSERT INTO mascotas
        (nombre, especie, raza, edad, usuario_id)
        VALUES ($1,$2,$3,$4,$5)
        RETURNING *
        `,
        [
            nombre,
            especie,
            raza,
            edad,
            req.usuario.id
        ]
    );

    res.status(201).json(mascota.rows[0]);

});

router.delete('/:id', auth, async (req, res) => {

    await pool.query(
        'DELETE FROM mascotas WHERE id=$1',
        [req.params.id]
    );

    res.json({
        mensaje: 'Mascota eliminada'
    });

});

module.exports = router;