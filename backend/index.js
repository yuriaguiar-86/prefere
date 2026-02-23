const express = require('express');
const connection = require('./src/model/connection');
const voteRouter = require('./src/router/vote-route');
const app = express();

const PORT = 3000;

app.use((_, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
});

app.use(express.json());
app.use('/api/v1', voteRouter);

connection.sequelize.sync({ force: false })
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}.`);
        });
    })
    .catch((error) => {
        console.log(`Não foi possível conectar ao banco de dados: ${error}`);
    });