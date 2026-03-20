// app.js
import { mostrarSaludo } from "./saludo.js";

const mensaje = mostrarSaludo();

document.getElementById("saludo").textContent = mensaje;