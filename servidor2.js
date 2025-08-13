const express= require ('express');
const cors= require ('cors');
const app= express();
const dados1= require ('./dados2.json');

app.use(cors());
app.use(express.json());

// Criar um endpoint para retornar pesquisa
app.post("./buscarCarro", (req, res) =>{
    const {nome} = req.body;
    const resultado = dados1.filter(Carro =>
        carro.marca.toLocaleLowerCase().includes(marca.toLocaleLowerCase())
    );
    return res.json(resultado);
});

app.listen(3000, ()=>{
    console.log("Servidor sendo executado")
});