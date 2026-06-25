const express = require('express');
const pool = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, async (req, res) => {

    const turnos = await pool.query(
        `
        SELECT
            t.*,
            m.nombre AS mascota,
            v.nombre AS veterinario
        FROM turnos t
        INNER JOIN mascotas m
            ON t.mascota_id = m.id
        INNER JOIN veterinarios v
            ON t.veterinario_id = v.id
        WHERE m.usuario_id = $1
        ORDER BY fecha,hora
        `,
        [req.usuario.id]
    );

    res.json(turnos.rows);

});

router.post('/', auth, async (req, res) => {

    const {
        fecha,
        hora,
        mascota_id,
        veterinario_id
    } = req.body;

    const turno = await pool.query(
        `
        INSERT INTO turnos
        (fecha,hora,mascota_id,veterinario_id)
        VALUES ($1,$2,$3,$4)
        RETURNING *
        `,
        [
            fecha,
            hora,
            mascota_id,
            veterinario_id
        ]
    );

    res.status(201).json(turno.rows[0]);

});

router.put('/:id/cancelar', auth, async (req, res) => {

    await pool.query(
        `
        UPDATE turnos
        SET estado='cancelado'
        WHERE id=$1
        `,
        [req.params.id]
    );

    res.json({
        mensaje: 'Turno cancelado'
    });

});

module.exports = router;