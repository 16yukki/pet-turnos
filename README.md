# 🐾 Pet Turnos
Sistema web para la gestión de turnos veterinarios

## 📋 Descripción
Pet Turnos es una aplicación web que permite a los usuarios registrarse, iniciar sesión, administrar sus mascotas y reservar turnos con veterinarios de manera sencilla y organizada

## 🚀Tecnologías

### Frontend
* HTML
* CSS
* JavaScript

### Backend
* Node.js
* Express.js

### Base de Datos
* PostgreSQL

### Seguridad
* JWT (JSON Web Token)
* Bcrypt

## ✨Funcionalidades
### Usuarios
* Registro de usuarios.
* Inicio de sesión.
* Autenticación mediante JWT.

### Mascotas
* Registrar mascotas.
* Visualizar mascotas registradas.
* Eliminar mascotas.

### Veterinarios
* Consultar veterinarios disponibles.

### Turnos
* Reservar turnos.
* Consultar turnos.
* Cancelar turnos.

## 🗄️ Base de Datos
El sistema utiliza PostgreSQL y tablas
* usuarios
* mascotas
* veterinarios
* turnos

## 📂 Estructura del Proyecto
pet-turnos/
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── routes/
│   └── middleware/
│
├── frontend/
│   ├── login.html
│   ├── registro.html
│   ├── index.html
│   ├── mascotas.html
│   ├── turnos.html
│   ├── css/
│   └── js/
│
├── database/
│   └── schema.sql
│
├── .gitignore
└── README.md

## ⚙️Instalación
1. Clonar el repositorio.
2. Crear la base de datos PostgreSQL.
3. Ejecutar el archivo schema.sql.
4. Instalar dependencias:

npm install

5. Configurar el archivo .env.
6. Iniciar el servidor:

node server.js

## 👨‍💻 Autor
Brayan Flores


g