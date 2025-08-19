const express = require('express');
const app = express();
const PORT = 8081;

app.get("/soma/:numUm/:numDois", (req, res) => {

    try {
        const { numUm } = req.params;
        const { numDois } = req.params;

        if (numUm == undefined || numDois == undefined || numUm == ""|| numDois == "" || isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`)
        }

        let resultado = parseFloat(numUm) + parseFloat(numDois);

        res.status(200).send(`<h1>O resultado de sua operação é ${resultado}</h1>`)
    } catch (error) {

        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!")
    }

});

app.get("/subtracao/:numUm/:numDois", (req, res) => {

    try {
        const { numUm } = req.params;
        const { numDois } = req.params;

        if (numUm, numDois == undefined || numUm, numDois == "" || isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`)
        }

        let resultado = parseFloat(numUm) - parseFloat(numDois);

        res.status(200).send(`<h1>O resultado de sua operação é ${resultado}</h1>`)
    } catch (error) {

        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!")
    }

});

app.get("/multiplicacao/:numUm/:numDois", (req, res) => {

    try {
        const { numUm } = req.params;
        const { numDois } = req.params;

        if (numUm, numDois == undefined || numUm, numDois == "" || isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`)
        }

        let resultado = parseFloat(numUm) * parseFloat(numDois);
        
        res.status(200).send(`<h1>O resultado de sua operação é ${resultado}</h1>`)
    } catch (error) {

        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!")
    }

});

app.get("/divisao/:numUm/:numDois", (req, res) => {

    try {
        const { numUm } = req.params;
        const { numDois } = req.params;

        if (numUm, numDois == undefined || numUm, numDois == "" || isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`)
        }

        let resultado = parseFloat(numUm) / parseFloat(numDois);

        res.status(200).send(`<h1>O resultado de sua operação é ${resultado}</h1>`)
    } catch (error) {

        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!")
    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})