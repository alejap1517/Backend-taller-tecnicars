const mongoose = require('mongoose');
const MONGO_URI = process.env.MONGO_URI;


//Se conecta a la base de datos de MongoDB usando Mongoose. Se utiliza una función asíncrona para manejar la conexión y capturar cualquier error que pueda ocurrir durante el proceso.
const dbConnection = async () => {
    try { 
        await mongoose.connect(MONGO_URI)
        Console.log('Conectado a la base de datos')

    } catch (error) {
        console.error('Error al conectarse a la base de datos', error.message)
    }
}

module.exports = dbConnection;