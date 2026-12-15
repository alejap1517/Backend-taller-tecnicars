const express = require("express")
const router = express.Router()

const { registrar } = require("../controllers/auth.controller")

//Ruta para registrar un nuevo usuario en la base de datos.
router.post("/registrar", registrar)

module.exports = router