const { body } = require('express-validator')

const validacionRegistro = [
    body('nombre')
    .notEmpty().withMessage('El nombre es obligatorio')
    .isLength({ min: 3}).withMessage('El nombre debe tener al menos 3 caracteres'),

    body('email')
    .notEmpty().withMessage('El email es obligatorio')
    .isEmail().withMessage('El email no es válido'),

    body('password')
    .notEmpty().withMessage('La contraseña es obligatoria')
    .isStrongPassword().withMessage('La contraseña debe contener al menos 8 caracteres, una letra mayúscula, una letra minúscula, un número y un símbolo')
]

const validacionLogin = [
    body('email')
        .notEmpty().withMessage('El email es obligatorio'),

    body('password')
        .notEmpty().withMessage('La contraseña es obligatoria')
]

module.exports = {
    validacionRegistro,
    validacionLogin
}