const express = require('express');
const router = express.Router();
const connection = require('../database/connection');

// RETORNA JSON DE TODAS TAREFAS
router.get("/tarefas", (req,res) => {

    var SQL = "SELECT * FROM tarefas ORDER BY id DESC";
    
    connection.query(SQL, function(err,result) {
        if (err) {
            res.sendStatus(401).json({err: "Erro ao listar tarefas"});
        }
        res.status(200).json({tarefas: result});
    })

})




// RETORNA JSON DE TODAS AS PERGUNTAS

router.post("/tarefa", (req,res) => {

    // o body do post, vem com o json { pergunta: "a pergunta" };
    // pegando o conteudo da pergunta

    var tarefa = req.body.pergunta; 

    console.log(tarefa);

    if (pergunta === undefined) {
        res.status = 400;
        res.json({err: "Dados Inválidos"});
    } else {

        // inserir a pergunta no BD.

        var SQL = "INSERT INTO tarefas values ?";
        var values = [
            [0,tarefa]
        ];

     
        connection.query(SQL, [values], function(err,result) {
            if (err) {
                res.sendStatus(401).json({err: "A tarefa não cadastrada !"});
            }
            res.status(201).json({OK: "Tarefa Adicionada com Sucesso !"});
        })

    }

});

module.exports = router;