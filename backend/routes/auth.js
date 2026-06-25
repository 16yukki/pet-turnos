const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db');

const router = express.Router();

router.post('/registro', async (req, res) => {

    try {

        const {
            nombre,
            email,
            password
        } = req.body;

        const hash = await bcrypt.hash(password, 10);

        const resultado = await pool.query(
            `
            INSERT INTO usuarios
            (nombre,email,password)
            VALUES ($1,$2,$3)
            RETURNING id,nombre,email
            `,
            [nombre, email, hash]
        );

        res.status(201).json(resultado.rows[0]);

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }

});

router.post('/login', async (req, res) => {

    try {

        const {
            email,
            password
        } = req.body;

        const usuario = await pool.query(
            'SELECT * FROM usuarios WHERE email=$1',
            [email]
        );

        if (usuario.rows.length === 0) {

            return res.status(400).json({
                mensaje: 'Usuario no encontrado'
            });

        }

        const valido = await bcrypt.compare(
            password,
            usuario.rows[0].password
        );

        if (!valido) {

            return res.status(400).json({
                mensaje: 'Contraseña incorrecta'
            });

        }

        const token = jwt.sign(
            {
                id: usuario.rows[0].id,
                email: usuario.rows[0].email,
                rol: usuario.rows[0].rol
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '24h'
            }
        );

        res.json({
            token,
            usuario: {
                id: usuario.rows[0].id,
                nombre: usuario.rows[0].nombre,
                email: usuario.rows[0].email,
                rol: usuario.rows[0].rol
            }
        });

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }

});

module.exports = router;