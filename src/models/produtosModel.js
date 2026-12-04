import db from '../database/db.js'
class ProdutoModel {

        constructor({
            id, preco, descricao
        }){

            this.id = id || null
            this.preco = preco
            this.nome = descricao
    }
    
    criar(){
        return db ("produtos").insert({
            nome: this.nome,
            preco: this.preco
        }).then ((result) => {
            this.id = result[0]
        }).catch((err) => {
            console.log(err)
        })
    }
    alterar(){}
    apagar(){}
    listar(){}
}

export default ProdutoModel

