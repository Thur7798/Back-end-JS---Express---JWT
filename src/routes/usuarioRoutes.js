import express from "express"
import usuarioController from "../controllers/usuarioController.js"
import authenticate from "../middleware/authenticateJWT.js"

const routes = express.Router()

routes.post("/register", usuarioController.registrar)
routes.post("/login", usuarioController.login)

export default routes