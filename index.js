const express = require('express');
const app = express();
const bodyParser = require("body-parser"); // importando o body-parser
const connection = require("./database/connection"); // conexao com banco de dados
const port = 4000;

// configurar enjine ejs
app.set('view engine', 'ejs');

// pasta publica
app.use(express.static('public'));

// Middleware to parse JSON bodies
app.use(express.json());

const homeController = require("./controllers/home/homeController");
const tarefasController = require("./api/TarefasController");

app.use("/",homeController);
app.use("/",tarefasController);

app.listen(port, () => {
  console.log(`o SERVER ESTÁ EXECUTANDO EM http://localhost:${port}`);
});
