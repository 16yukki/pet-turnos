CREATE DATABASE pet_turnos;

-- Conectarse a la BD pet_turnos antes de ejecutar el resto

CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    rol VARCHAR(20) DEFAULT 'cliente'
);

CREATE TABLE mascotas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    especie VARCHAR(50) NOT NULL,
    raza VARCHAR(100),
    edad INTEGER,
    usuario_id INTEGER NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

CREATE TABLE veterinarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    especialidad VARCHAR(100) NOT NULL
);

CREATE TABLE turnos (
    id SERIAL PRIMARY KEY,
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    estado VARCHAR(20) DEFAULT 'pendiente',

    mascota_id INTEGER NOT NULL,
    veterinario_id INTEGER NOT NULL,

    FOREIGN KEY (mascota_id) REFERENCES mascotas(id) ON DELETE CASCADE,
    FOREIGN KEY (veterinario_id) REFERENCES veterinarios(id) ON DELETE CASCADE
);

-- Veterinarios de ejemplo

INSERT INTO veterinarios (nombre, especialidad)
VALUES
('Carlos Perez', 'Clinica General'),
('Laura Gomez', 'Cirugia'),
('Martin Diaz', 'Dermatologia');

-- Administrador inicial

INSERT INTO usuarios (nombre, email, password, rol)
VALUES
(
    'Administrador',
    'admin@petturnos.com',
    '$2b$10$w0D4P6p2M9rD4h7nqT3T4eM0nR5lL0oPz5h7v7s3d4QmWcR4x6Q6K',
    'admin'
);