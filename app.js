const express = require("express");
const app = express();
const PORT = 8081;

const fs = require("fs");

app.get("/eventos", (req,res) =>{
    try {
        const data = fs.readFileSync("./eventos.json","utf8");
        let eventos = JSON.parse(data);

        const {maiorData , menorData} = req.query;
        
        if (maiorData){
            eventos = eventos.filter(evento => evento.data >= maiorData);
        }

        if (menorData){
            eventos = eventos.filter(evento => evento.data <= menorData);
        }

        res.status(200).json(eventos);



    } catch (error) {
        console.error("Erro ao ler o arquivo json:",error);
        res.status(500).json({erro:"Erro interno no servidor ao processar os eventos!"});
    }
});

app.listen(PORT,()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})