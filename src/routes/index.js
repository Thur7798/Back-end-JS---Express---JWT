import express from "express"
import rotasUsuario from "../routes/usuarioRoutes.js"
import rotasAlunos from "../routes/alunosRoutes.js"

const routes = (app) =>{
    app.route("/").get((req,res)=>{
        res.status(200).send("Hello Word!")
    })

    app.use(express.json(), rotasUsuario, rotasAlunos)
}

export default routes