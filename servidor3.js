const express= require ('express');
const cors= require ('cors');
const app= express();
const dados1= require ('./dados3.json');

app.use(cors());
app.use(express.json());

// Criar um endpoint para retornar pesquisa
app.post("./buscarFilme", (req, res) =>{
    const {nome} = req.body;
    const resultado = dados1.filter(Filme =>
        filme.titulo.toLocaleLowerCase().includes(titulo.toLocaleLowerCase())
    );
    return res.json(resultado);
});

app.listen(3000, ()=>{
    console.log("Servidor sendo executado")
});