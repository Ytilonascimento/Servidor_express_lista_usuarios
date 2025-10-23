const express = require("express");
const app = express();
const PORT = 8081;

const fs = require("fs");

app.get("/usuarios", (req, res) => {
    try {
        const data = fs.readFileSync("./usuarios.json", "utf8");
        let usuarios = JSON.parse(data);

        const { nomeUsuario } = req.query;

        if (nomeUsuario) {
            usuarios = usuarios.filter(usuario => usuario.nome.toLowerCase().includes(nomeUsuario.toLowerCase()));
        }

        res.status(200).json(usuarios);



    } catch (error) {
        console.error("Erro ao ler o arquivo json:", error);
        res.status(500).json({ erro: "Erro interno no servidor ao processar os usuarios!" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})