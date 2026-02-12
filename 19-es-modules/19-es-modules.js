// ============================================
// 19 - ECMAScript Modules - Archivo principal
// ============================================
// Este archivo IMPORTA desde utils.js
//
// ⚠️ Para ejecutar este archivo necesitas:
// Opción A: Usar el index.html con <script type="module">
// Opción B: Usar Node.js con package.json que tenga "type": "module"

// --- Named imports (con llaves) ---
import { sumar, restar, PI, APP_NAME } from "./utils.js";

console.log(`App: ${APP_NAME}`);
console.log(`PI = ${PI}`);
console.log(`5 + 3 = ${sumar(5, 3)}`);
console.log(`10 - 4 = ${restar(10, 4)}`);

// --- Default import (sin llaves) ---
// Puedes ponerle CUALQUIER nombre
import Calculadora from "./utils.js";

console.log("\n=== Calculadora (default import) ===");
console.log("3 + 7 =", Calculadora.calcular("+", 3, 7));
console.log("10 * 5 =", Calculadora.calcular("*", 10, 5));

// --- Renombrar imports ---
import { multiplicar as mult, dividir as div } from "./utils.js";

console.log("\n=== Imports renombrados ===");
console.log("4 * 6 =", mult(4, 6));
console.log("20 / 4 =", div(20, 4));

// --- Importar todo con * ---
import * as Utils from "./utils.js";

console.log("\n=== Importar todo (*) ===");
console.log("Colores:", Utils.colores);
console.log("Config:", Utils.config);
console.log("Área círculo (r=5):", Utils.calcularAreaCirculo(5));

// 🔥 En React: Así se usan los módulos

// Importar React y hooks:
// import React, { useState, useEffect, useContext } from "react";

// Importar componentes (default export):
// import Header from "./components/Header";
// import Footer from "./components/Footer";

// Importar utilidades (named exports):
// import { formatDate, formatCurrency } from "./utils/formatters";

// Importar estilos:
// import "./styles/App.css";

// Importar imágenes:
// import logo from "./assets/logo.png";

// Estructura típica de un componente React:
//
// import { useState } from "react";
// import Button from "./Button";
// import { validateEmail } from "../utils/validators";
// import "./LoginForm.css";
//
// export default function LoginForm() {
//     const [email, setEmail] = useState("");
//     // ...
//     return <form>...</form>;
// }
