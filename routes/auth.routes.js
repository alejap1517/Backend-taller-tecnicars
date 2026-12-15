const express = require("express")
const router = express.Router()
const { validacionRegistro, validacionLogin } = require("../validators/auth.validators")
const validar = require("../middlewares/validar.middlewares")

const { registrar, login } = require("../controllers/auth.controller")

//Ruta para registrar un nuevo usuario en la base de datos.
router.post("/registrar", validacionRegistro, validar, registrar)

//Ruta para iniciar sesión.
router.post("/login", validacionLogin, validar, login)

module.exports = router