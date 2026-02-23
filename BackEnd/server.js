const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.post('/pedido', (req, res) => {
    console.log('Pedido recebido:', req.body);
    res.json({ message: 'Pedido enviado com sucesso!' });
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});