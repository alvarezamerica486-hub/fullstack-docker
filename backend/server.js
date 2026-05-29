const express = require('express');
const cors = require('cors');
const { Client } = require('pg');

const app = express();

app.use(cors());

let client;

async function conectarDB(){

    try{

        client = new Client({
            host:'db',
            user:'postgres',
            password:'postgres123',
            database:'fullstack_db',
            port:5432
        });

        await client.connect();

        console.log('Conectado a PostgreSQL');

    }

    catch(error){

        console.log('PostgreSQL no disponible...');
        setTimeout(conectarDB,5000);

    }

}

conectarDB();

app.get('/',(req,res)=>{

    res.send('Backend funcionando');

});

app.get('/usuarios', async(req,res)=>{

    try{

        const result = await client.query('SELECT NOW()');

        res.json(result.rows);

    }

    catch(error){

        res.status(500).json(error);

    }

});

app.listen(3000,()=>{

    console.log('Servidor ejecutándose puerto 3000');

});