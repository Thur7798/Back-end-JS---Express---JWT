class alunosController {
    static alunos = [
        {
            "id": 1,
            "nome": "Arthur",
            "ra": "SC3059499",
            "nota1": 10,
            "nota2": 5
        }
    ]

    static async listarAlunos(req, res) {
        try {
            res.status(200).json(alunosController.alunos)

        } catch (err) {
            res.status(500).json({ message: `${err.message} - Falha na requisição.` })
        }
    }

    static async listarAlunoPorId(req, res) {
        try {
            const id = req.params.id
            const aluno = alunosController.alunos.find(aluno => aluno.id === Number(id))

            if (!aluno) {
                return res.status(404).json({ message: "Aluno não encontrado" })
            }

            res.status(200).json(aluno)

        } catch (err) {
            res.status(500).json({ message: `${err.message} - Falha na requisição.` })
        }
    }

    static async medias(req, res) {
        try {
            const medias = alunosController.alunos.map(aluno => ({
                nome: aluno.nome,
                media: (aluno.nota1 + aluno.nota2) / 2
            }))

            res.status(200).json(medias)

        } catch (err) {
            res.status(500).json({ message: `${err.message} - Falha na requisição.` })
        }
    }

    static async status(req, res) {
        try {
            const status = alunosController.alunos.map(aluno => {
                const media = (aluno.nota1 + aluno.nota2) / 2

                let status

                if (media > 6) status = "Aprovado"
                else if (media < 6) status = "Reprovado"

                return { nome: aluno.nome, status: status }
            })

            res.status(200).json(status)
        } catch (err) {
            res.status(500).json({ message: `${err.message} - Falha na requisição.` })
        }
    }

    static async criar(req, res) {
        try {
            const aluno = { ...req.body, id: Number(req.body.id) }

            alunosController.alunos.push(aluno)

            res.status(201).json({ message: "Aluno registrado" })

        } catch (err) {
            res.status(500).json({ message: `${err.message} - Falha na requisição.` })
        }
    }

    static async editar(req, res) {
        try {
            const id = req.params.id

            const index = alunosController.alunos.findIndex(aluno => aluno.id === Number(id))

            if (index === -1) {
                return res.status(404).json({ message: "Aluno não encontrado" })
            }

            alunosController.alunos[index] = { id: Number(id), ...req.body }
            res.status(200).json(alunosController.alunos[index])
        }catch (err) {
            res.status(500).json({ message: `${err.message} - Falha na requisição.` })
        }
    }

    static async deletar(req, res){
        try{
            const id = Number(req.params.id)

            const index = alunosController.alunos.findIndex(aluno=> aluno.id === id)

            if(index === -1){
                return res.status(404).json({message: "Aluno não encontrado"})
            }

            alunosController.alunos.splice(index, 1)
            res.status(200).json({message: "Aluno removido com sucesso!"})
        }catch (err) {
            res.status(500).json({ message: `${err.message} - Falha na requisição.` })
        }
    }
}

export default alunosController