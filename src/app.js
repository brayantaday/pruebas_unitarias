const express = require('express');
const morgan = require('morgan');
const userRoutes = require('./routes/user');

const app = express();

// Middlewares
app.use(morgan('dev'));
app.use(express.json());

// Rutas
app.get('/', (req, res) => {
  res.json({ message: 'Hola desde Express + Morgan' });
});

// Rutas de usuarios
app.use('/users', userRoutes);

// Puerto
const port = process.env.PORT || 3003;

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
  });
}

module.exports = app;
