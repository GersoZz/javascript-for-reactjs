// ============================================
// 12 - Funciones Anónimas
// ============================================

// --- Función con nombre (Function Declaration) ---
function saludarConNombre() {
    console.log("Hola desde función con nombre");
}
saludarConNombre();

// --- Función anónima (Function Expression) ---
const saludarAnonima = function () {
    console.log("Hola desde función anónima");
};
saludarAnonima();

// --- Función anónima como callback ---
// setTimeout recibe una función como primer argumento
setTimeout(function () {
    console.log("⏰ Esto se ejecuta después de 1 segundo");
}, 1000);

// --- Función anónima en métodos de arrays ---
const numeros = [1, 2, 3, 4, 5];

// .map() recibe una función anónima
const dobles = numeros.map(function (numero) {
    return numero * 2;
});
console.log("Dobles:", dobles); // [2, 4, 6, 8, 10]

// .filter() recibe una función anónima
const pares = numeros.filter(function (numero) {
    return numero % 2 === 0;
});
console.log("Pares:", pares); // [2, 4]

// .forEach() recibe una función anónima
console.log("forEach:");
numeros.forEach(function (numero, indice) {
    console.log(`  Índice ${indice}: ${numero}`);
});

// --- Función anónima autoejecutada (IIFE) ---
// Se ejecuta inmediatamente al definirla
(function () {
    const mensaje = "Soy una IIFE (Immediately Invoked Function Expression)";
    console.log(mensaje);
})();

// --- Función anónima como argumento de otra función ---
function ejecutarOperacion(a, b, operacion) {
    return operacion(a, b);
}

const resultado1 = ejecutarOperacion(10, 5, function (x, y) {
    return x + y;
});
console.log("Suma:", resultado1); // 15

const resultado2 = ejecutarOperacion(10, 5, function (x, y) {
    return x * y;
});
console.log("Multiplicación:", resultado2); // 50

// --- Almacenar funciones anónimas en un objeto ---
const operaciones = {
    sumar: function (a, b) { return a + b; },
    restar: function (a, b) { return a - b; },
    multiplicar: function (a, b) { return a * b; },
};

console.log("3 + 4 =", operaciones.sumar(3, 4));
console.log("10 - 3 =", operaciones.restar(10, 3));

// --- Almacenar funciones anónimas en un array ---
const pasos = [
    function () { console.log("Paso 1: Inicializar"); },
    function () { console.log("Paso 2: Procesar"); },
    function () { console.log("Paso 3: Finalizar"); },
];

pasos.forEach(function (paso) {
    paso();
});

// 🔥 En React: Funciones anónimas como event handlers
// <button onClick={function() { setCount(count + 1); }}>
//     Incrementar
// </button>

// 🔥 En React: Funciones anónimas en .map()
// {productos.map(function(producto) {
//     return <ProductCard key={producto.id} producto={producto} />;
// })}

// 🔥 Nota: En React se prefieren arrow functions (siguiente tema)
// porque son más cortas y limpias
