import {Router} from 'express';
const router = Router();

import produtosController from '../controllers/produtosController.js';


router.post('/', (req, res) => {
    let produto = req.body;

    //res.Send('O produto ${produto.nome} foi criado! Valor ${produto.preco}');
    res.status(201).json({
        "status": "criado",
        "codigo": 201,
        "mensagem": `O produto ${produto.nome} foi criado! Valor ${produto.preco}`
    });
});

router.put('//:id', (req, res) => {
    let id = req.params.id;
    let produto = req.body;

    res.status(200).json({
        "status": "alterado",
        "codigo": 200,
        "mensagem": `O produto ${id} foi alterado! Nome ${produto.nome}, valor ${produto.preco}`
    });
});

router.delete('//:id', (req, res) => {
    let id = req.params.id;
    res.status(200).json({
        "status": "deletado",
        "codigo": 200,
        "mensagem": `O produto ${id} foi deletado!`
    });
});

export default router;