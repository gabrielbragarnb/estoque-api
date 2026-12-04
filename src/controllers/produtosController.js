class produtoController{

    criarProduto(req, res) {
    let produto = req.body;

    //res.Send('O produto ${produto.nome} foi criado! Valor ${produto.preco}');
    res.status(201).json({
        "status": "criado",
        "codigo": 201,
        "mensagem": `O produto ${produto.nome} foi criado! Valor ${produto.preco}`
    })
    }
}
    