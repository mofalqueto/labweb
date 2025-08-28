// conectar ao banco de dados mysql
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'fatec',
  password: 'FatecFranca123#',
  database: 'labweb4s',
  port: 3306
});

// retornar a conexao
module.exports = connection;
