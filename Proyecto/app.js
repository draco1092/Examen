const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use(require('./routes/carta'));

app.listen(process.env.PORT||3306,() => {
    console.log("Servidor corriendo en el puerto 3000");
});

module.exports = app;