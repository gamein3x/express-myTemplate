import express from "express";

const app = express();

app.use(express.static('public'));

// Main root
app.get('/', (request, response) => {
    response
        .type('html')
        .send(`<h1> Hello world! </h1>`)
});

// Listen
app.listen(2001, (error) => {
    if (error) {
        console.log('Errore dal server');
    } else {
        console.log('Server in ascolto. Wela');
    }
});