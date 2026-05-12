const express = require('express');
const catalogoRoutes = require('./routes/catalogoRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
    res.json({ mensaje: 'Servidor funcionando correctamente - Catálogo' });
});

// Rutas del catálogo
app.use('/api/catalogo', catalogoRoutes);

// Manejo de errores
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Error interno del servidor' });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});