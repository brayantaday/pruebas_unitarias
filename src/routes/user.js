const express = require('express');
const router = express.Router();

// Datos simulados de usuarios (en memoria)
let users = [
  { id: 1, name: 'Juan Pérez', email: 'juan@example.com' },
  { id: 2, name: 'María García', email: 'maria@example.com' },
  { id: 3, name: 'Carlos López', email: 'carlos@example.com' }
];

// Contador para generar IDs únicos
let nextId = 4;

// GET /users - Devolver todos los usuarios
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: users,
    total: users.length
  });
});

// GET /users/:id - Devolver un usuario por ID
router.get('/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: `Usuario con ID ${userId} no encontrado`
    });
  }
  
  res.json({
    success: true,
    data: user
  });
});

// POST /users - Crear un nuevo usuario
router.post('/', (req, res) => {
  const { name, email } = req.body;
  
  // Validación básica
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Los campos name y email son requeridos'
    });
  }
  
  // Verificar que el email no esté duplicado
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: 'Ya existe un usuario con ese email'
    });
  }
  
  // Crear nuevo usuario
  const newUser = {
    id: nextId++,
    name,
    email
  };
  
  users.push(newUser);
  
  res.status(201).json({
    success: true,
    message: 'Usuario creado exitosamente',
    data: newUser
  });
});

module.exports = router;