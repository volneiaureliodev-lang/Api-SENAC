import express from 'express';

const app = express()

app.get("/", (req, res) => {
res.json("Rota Inicial!")
console.log("Rota inicial acessada")
}) 

app.get("/user", (req, res) => {
res.json("Rota usuário!")
console.log("Rota User acessada")
})


app.listen(3001, () => { 
console.log("Servidor rodando em http://localhost:3001")
}) 
