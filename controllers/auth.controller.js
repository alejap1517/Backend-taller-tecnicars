const User = require('../models/User')
const bcrypt = require('bcryptjs')

//Registrar informacion de un nuevo usuario en la base de datos.
const registrar = async (peticion, respuesta) => {
    try {
        const {nombre, email, password, celular, placaVehiculo} = peticion.body;

        //Aplicar busqueda en la base de datos para verificar si el usuario ya existe
        let user = await User.findOne({ email: email });

        if (user) {
            return respuesta.status(400).json({
                msg: `El usuario ${ email } ya existe en la base de datos`
            })
        }

        const passwordEncriptado = await bcrypt.hash(password, 10)

        user = new User ({
            nombre,
            email,
            password: passwordEncriptado,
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
        const { email, password } = peticion.body;
        
        //Aplicar busqueda en la base de datos para verificar si el usuario ya existe
        const user = await User.findOne({ email: email });

        //Si el usuario no existe o si la contraseña no coincide
        if (!user) {
            return respuesta.status(404).json({
                msg: `El usuario ${ email } no existe en la base de datos`
            }) 
        
        const passwordCoinciden = await bcrypt.compare(password, user.password)

        if (!passwordCoinciden ) return respuesta.status(400).json
            ({
                msg: 'La contraseña no es correcta'
            })

        //Si coincide todo
        return respuesta.status(200).json({
            msg: 'Inicio de sesión exitoso. Bienvenido ' + user.nombre
        })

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