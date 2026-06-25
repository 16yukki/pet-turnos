const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const authRoutes = require('./routes/auth');
const mascotasRoutes = require('./routes/mascotas');
const veterinariosRoutes = require('./routes/veterinarios');
const turnosRoutes = require('./routes/turnos');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensaje: 'API Sistema de Turnos para Mascotas funcionando'
    });
});

app.use('/api/auth', authRoutes);
app.use('/api/mascotas', mascotasRoutes);
app.use('/api/veterinarios', veterinariosRoutes);
app.use('/api/turnos', turnosRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});