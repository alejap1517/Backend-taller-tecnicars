const User = require('../models/User');

//Registrar informacion de un nuevo usuario en la base de datos.
const registrar = async (peticion, respuesta) => {
    try {
        const {nombre, email, password, celular, placaVehiculo} = req.body;

        let user = new User ({
            nombre,
            email,
            password,
            celular,
            placaVehiculo
        })
        await user.save();

        return respuesta.status(201).json({
            msg: 'Usuario registrado correctamente'
        })
    
    } catch (error) {
        return respuesta.status(500).json({
            msg: `Error al registrar usuario ${ error.message }`
        })
    }
}

module.exports = {
    registrar
}