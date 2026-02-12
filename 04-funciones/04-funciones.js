// ============================================
// 04 - Funciones de JavaScript
// ============================================

// --- Function Declaration ---
// Se puede llamar ANTES de ser declarada (hoisting)
function saludar() {
    console.log("¡Hola desde una function declaration!");
}

saludar();

// --- Function Expression ---
// NO se puede llamar antes de ser declarada
const despedir = function () {
    console.log("¡Adiós desde una function expression!");
};

despedir();

// --- Funciones con return ---
function sumar(a, b) {
    return a + b;
}

const resultado = sumar(10, 5);
console.log("10 + 5 =", resultado); // 15

// --- Funciones que hacen cálculos ---
function calcularAreaCirculo(radio) {
    const area = Math.PI * radio * radio;
    return area;
}

console.log("Área de un círculo con radio 5:", calcularAreaCirculo(5));

// --- Una función puede llamar a otra función ---
function multiplicar(a, b) {
    return a * b;
}

function calcularAreaRectangulo(base, altura) {
    return multiplicar(base, altura);
}

console.log("Área del rectángulo 4x6:", calcularAreaRectangulo(4, 6));

// --- Funciones que retornan strings ---
function crearSaludo(nombre) {
    return "Hola, " + nombre + "! Bienvenido al curso.";
}

console.log(crearSaludo("Gerson"));

// 🔥 En React: Los componentes son funciones que retornan JSX
// function Header() {
//     return <h1>Mi Aplicación</h1>;
// }

// 🔥 En React: Puedes tener funciones auxiliares dentro de componentes
// function Calculadora() {
//     function calcular() {
//         return 2 + 2;
//     }
//     return <p>Resultado: {calcular()}</p>;
// }
