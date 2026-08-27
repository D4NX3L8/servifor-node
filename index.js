import express from "express";
import { SERVER_PORT, SERVER_HOST } from "./src/config/credentials.js";
const app = express();

app.listen(SERVER_PORT, () => {
    console.log("Servidor funcionando correctamente")
    console.log(SERVER_HOST + SERVER_PORT)
})