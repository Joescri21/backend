const express = require('express');
const cors = require ('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app= express();

//Middleware
app.use(cors());
app.use(express.json());

//Conexión a MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('¡Conexión exitosa a MongoDB Atlas! 🍃💅'))
    .catch((error) => console.error('Error al conectar a MongoDB:', error));

// 🚀 ENLACE DE RUTAS
app.use('/api/servicios', require('./routes/servicioRoutes'));
app.use('/api/empleados', require('./routes/empleadoRoutes'));
app.use('/api/clientes', require('./routes/clienteRoutes'));
app.use('/api/citas', require('./routes/citaRoutes'));
app.use('/api/caja', require('./routes/cajaRoutes'));
app.use('/api/auth', require('./routes/auth'));

//Ruta de prueba inicial
app.get('/',(resq, res) => {
    res.send('¡ Servidor del Punto de Venta Nails POS corriendo con éxito! 💅🚀');
});

//Configurar el puerto
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Servidor encendido en el Puerto ${PORT}`);
});
