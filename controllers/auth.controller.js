const User = require('../models/User');

//Registrar informacion de un nuevo usuario en la base de datos.
const registrar = async (peticion, respuesta) => {
    try {
        const {nombre, email, password, celular, placaVehiculo} = req.body;

        user = new User ({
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

const login = async (peticion, respuesta) => {
    try {
        const { email, password } =req.body;
        
        //Aplicar busqueda en la base de datos para verificar si el usuario ya existe
        let user = await User.findOne({ email});

        if (!user) {
            return respuesta.status(404).json({
                msg: `El usuario ${ email } no existe en la base de datos`
            })
        }
    } catch (error) {
        return respuesta.status(500).json({
            msg: `Error al iniciar sesión ${ error.message }`
        })
    }
}

module.exports = {
    registrar,
    login
}