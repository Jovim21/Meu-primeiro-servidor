const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const Produtos = require("./models/Produtos"); 

app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());

app.post("/cadastro",function(req,res){
    Produtos.create({
        nome: req.body.nome,
        preco: req.body.preco,
        descricao: req.body.descricao
    }).then(() => {
        res.send("Produto cadastrado com sucesso!");
    }).catch((erro) => {
        res.status(500).send("Erro ao cadastrar produto: " + erro);
    });
});


app.get("/",function(req,res){
    Produtos.findAll().then((produtos) => {
        res.json(produtos);
    }).catch((erro) => {
        res.status(500).send("Erro ao buscar produtos: " + erro);
    });
});

app.get("/:nome",function(req,res){
    const nome = req.params.nome;
    Produtos.findOne({ where: { nome: nome } }).then((produto) => {
        if (produto) {
            res.json(produto);
        } else {
            res.status(404).send("Produto não encontrado");
        }
    }).catch((erro) => {
        res.status(500).send("Erro ao buscar produto: " + erro);
    });
});

app.patch("/atualizar/:id", function(req, res) {
    const id = req.params.id;
    Produtos.update({
        nome: req.body.nome,
        preco: req.body.preco,
        descricao: req.body.descricao
    }, {
        where: { id: id }
    }).then(() => {
        res.send("Produto atualizado com sucesso!");
    }).catch((erro) => {
        res.status(500).send("Erro ao atualizar produto: " + erro);
    });
});

app.delete("/deletar/:id", function(req, res) {
    const id = req.params.id;
    Produtos.destroy({
        where: { id: id }
    }).then(() => {  
        res.send("Produto deletado com sucesso!");
    }).catch((erro) => {
        res.status(500).send("Erro ao deletar produto: " + erro);
    });
});

const PORT = process.env.PORT || 8081;
app.listen(PORT,"0.0.0.0",function(){
    console.log("Server is running on port " + PORT);
});
