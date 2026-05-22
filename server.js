import express from "express";
import pizzasRouter from "./routers/pizzas.js";
import { sendMail } from "./utils/mailSender.js";

const app = express();
const port = process.env.SERVER_PORT || 3000;

app.use('/pizzas', pizzasRouter); // Collegamento con il pizzaRouter

app.use(express.static('public'));

app.get('/send-mail', (request, response) =>{
    sendMail(
        'indirizzo@gmail.com',
        'Test subject',
        'Corpo della mail'
    ).then(mailInfo => {
        console.log(mailInfo);
        response.json({
            messaggio: 'mail inviata correttamente'
        })
    })
});

// Main root
app.get('/', (request, response) => {
    response
        .type('html')
        .send(`<h1> Hello world! </h1>`)
});

// Listen
app.listen(port, (error) => {
    if (error) {
        console.log('Errore dal server');
    } else {
        console.log(`Server in ascolto dal port ${port}. Wela.`);
    }
});