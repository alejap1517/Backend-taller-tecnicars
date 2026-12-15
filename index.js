const express = require('express');
const cors = require('cors');

const app = express();
const PUERTO = 3000;

//Configuración de express y cors OBLIGATORIA para recibir datos en formato JSON (levantar express)
app.use(express.json());
app.use(cors());

// Ruta de prueba
app.get('/api/pruebas', (peticion, respuesta) => {
    respuesta.json({
        msg: 'Prueba de traer informacion ejecutada'
    })
})

// Levantar el servidor
app.listen(PUERTO, ()  => {
    try {
        console.log('Conectado al puerto ', PUERTO)
    } catch (error) {
        console.error('error conectandose al servidor', error.message)
    }
}) 