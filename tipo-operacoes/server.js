const express = require('express');
const app = express();
const PORT = 8081;

app.get("/operacao/:tipo", (req, res)=>{

    try {
        const {tipo} = req.params;
        const {numUm} = req.query;
        const {numDois} = req.query;

        if (tipo == undefined || tipo == "" || !isNaN(tipo)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`)
        }

        if (numUm == undefined || numDois == undefined || numUm == ""|| numDois == "" || isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`)
        }
        let resultado;
        switch (tipo) {
            case 'soma':
                resultado = parseFloat(numUm) + parseFloat(numDois)
                break;
            case 'subtracao':
                resultado = parseFloat(numUm) - parseFloat(numDois)
                break;
            case 'divisao':
                if(numUm == 0){
                    return res.send(`Operação Inválida`)
                }
                resultado = parseFloat(numUm)/parseFloat(numDois)
                break;
            case 'multiplicacao':
                resultado = parseFloat(numUm) * parseFloat(numDois)
                break;
            case 'potencia':
                return res.send(`Não há suporte para operação`)
            break;
            case 'raiz':
                return res.send(`Não há suporte para operação`)
            break;
            case 'radiciacao':
                return res.send(`Não há suporte para operação`)
            break;
        }

        res.status(200).send(`<h1>O resultado de sua operação é ${resultado}</h1>`)
    } catch (error) {
        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!")
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})