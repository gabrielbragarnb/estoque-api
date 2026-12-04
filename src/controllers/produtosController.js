import ProdutoModel from '../models/produtoModel.js';

class ProdutoController{

    static criar(req, res) {
    let produto = new ProdutoModel(req.body)
    produto.criar()
        .then(resultado => {
            console.log(resultado)

        res.status(201).json({
            "status": "criado",
            "codigo": 201,
            "mensagem": `O produto ${produto.nome} foi criado! Valor ${produto.preco}`
        })
    })
        .catch((err) => {
            console.log(err)
        })

    }
    

    static alterar(req, res) {
        let id = req.params.id;
        let produto = req.body;
        res.status(200).json({
            "status": "alterado",
            "codigo": 200,
            "mensagem": `O produto ${id} foi alterado! Nome ${produto.nome}, valor ${produto.preco}`
        })
    }

    static apagar(req, res) {
        let id = req.params.id;
        res.status(200).json({
            "status": "Deletado",
            "codigo": 200,
            "mensagem": `O produto ${id} foi deletado!`
        })
    }

    static listar(req, res) {
        res.status(200).json({
            "status": "ok",
            "codigo": 200,
            "mensagem": "Lista de produtos",
            "produtos": []

        })
    }

}

export default ProdutoController