import express from "express"
import alunosController from "../controllers/alunosController.js"
import authenticateJWT from "../middleware/authenticateJWT.js"

const routes = express.Router()

routes.get("/alunos", authenticateJWT, alunosController.listarAlunos)
routes.get("/alunos/medias", authenticateJWT, alunosController.medias)
routes.get("/alunos/aprovados", authenticateJWT, alunosController.status)
routes.get("/alunos/:id", authenticateJWT, alunosController.listarAlunoPorId)
routes.post("/alunos", authenticateJWT, alunosController.criar)
routes.put("/alunos/:id", authenticateJWT, alunosController.editar)
routes.delete("/alunos/:id", authenticateJWT, alunosController.deletar)

export default routes