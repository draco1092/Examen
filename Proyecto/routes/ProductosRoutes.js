const express = require("express");
const app = express();

const dotenv = require("dotenv");
dotenv.config();

const { connection } = require("../config.db");

const getProducto = (request, response) => {
    connection.query("SELECT * FROM Producto",
        (error, results) => {
            if (error)
                throw error;
            response.status(200).json(results);
        });
};

app.route("/Producto")
    .get(getProducto);


const postProductpo = (req, res) => {
    const { ID, Nombre, Precio, Categoria, Stock } = request.body;
    connection.query("INSERT INTO productos( ID, Nombre, Precio, Categoria, Stock) VALUES (?,?,?,?) ",
        [ ID, Nombre, Precio, Categoria, Stock],
        (error, results) => {
            if (error)
                throw error;
            response.status(201).json({ "Producto añadido correctamente": results.affectedRows });
        });
};

//ruta
app.route("/producto")
    .post(postCarta);


const delProducto = (request, response) => {
    const id = request.params.id;
    connection.query("Delete from productos where id = ?",
        [id],
        (error, results) => {
            if (error)
                throw error;
            response.status(201).json({ "Item eliminado": results.affectedRows });
        });
};

//ruta
app.route("/producto/:id")
    .delete(delProducto);


module.exports = app;