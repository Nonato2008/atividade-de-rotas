const express = require('express');
const app = express();
const PORT = 8081;  

app.get("/imc", (req,res)=>{

    try {
        const {peso} = req.query;
        const {altura} = req.query;
        
        if (peso == undefined || peso == "" || isNaN(peso)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`)
        }

        if (altura == undefined || altura == "" || isNaN(altura)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`)
        }

        let resultado = parseFloat(peso) / (parseFloat(altura) * parseFloat(altura))

        if(parseInt(resultado) <= 18.4){
            res.status(200).send(`<h1>Abaixo do peso, seu IMC é de ${resultado.toFixed(2)}</h1>`)
        }

        if(parseInt(resultado) >= 18.5 && parseInt(resultado) <= 24.8){
            res.status(200).send(`<h1>Peso normal, seu IMC é de ${resultado.toFixed(2)}</h1>`)
        }

        if(parseInt(resultado) >= 24.9 && parseInt(resultado) <= 29.9  ){
            res.status(200).send(`<h1>Sobrepeso, seu IMC é de ${resultado.toFixed(2)}</h1>`)
        }


        if(parseInt(resultado) >= 30 && parseInt(resultado) <= 34.9){
            res.status(200).send(`<h1>Obesidade, seu IMC é de ${resultado.toFixed(2)}</h1>`)
        }
    } catch (error) {
        console.error("Erro capturado", error);
            res.status(500).send("Erro interno no servidor!")
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})