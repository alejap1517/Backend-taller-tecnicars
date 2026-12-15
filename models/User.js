const mongoose = require('mongoose');

// Hacer un esquema en mongoose para la informacion de los usuarios.
const userSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
    },
    celular: {
        type: String,
        required: true,
        trim: true
    },
    placaVehiculo: {
        type: String,
        required: true,
        trim: true
    }
});

// Conectarlo a la base de datos y crear el modelo de usuario basado en el esquema definido anteriormente.
module.exports = mongoose.model('User', userSchema)