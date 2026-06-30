import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()

class usuarioController{

    static users = []

    static async registrar(req, res){

        const {username, password} = req.body

        const hashedPassword = await bcrypt.hash(password,10)
        usuarioController.users.push({username, password: hashedPassword})
        console.log(usuarioController.users)

        res.status(201).json({message: "Usuário Registrado"})
    }

    static async login(req, res){
        const {username, password} = req.body

        const user = usuarioController.users.find( user => user.username === username)

        if(!user){
            return res.status(404).json({message: "Usuário não encontrado"})
        }else if(!(await bcrypt.compare(password, user.password))){
            return res.status(401).json({message: "Login incorreto!"})
        }

        const token = jwt.sign(
            {username: user.username},
            process.env.JWT_SECRET,
            {expiresIn: '1h', algorithm: "HS256"}
        )

        res.status(200).json({message: `Login efetuado pelo usuário ${username}`, jwt: token})
    }
}

export default usuarioController