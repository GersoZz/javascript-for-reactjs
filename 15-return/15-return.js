// ============================================
// 15 - Return en JavaScript
// ============================================

// --- Return explícito ---
function sumar(a, b) {
    return a + b;
}

const resultado = sumar(5, 3);
console.log("Suma:", resultado); // 8

// --- Sin return → undefined ---
function sinReturn() {
    console.log("Esta función no retorna nada");
}

const valorSinReturn = sinReturn();
console.log("Valor sin return:", valorSinReturn); // undefined

// --- Return detiene la ejecución ---
function verificarEdad(edad) {
    if (edad < 0) {
        return "❌ Edad inválida"; // Se detiene aquí
    }
    if (edad < 18) {
        return "👶 Menor de edad"; // Se detiene aquí
    }
    return "✅ Mayor de edad"; // Solo llega aquí si no entró a los if
}

console.log(verificarEdad(-5));  // ❌ Edad inválida
console.log(verificarEdad(15));  // 👶 Menor de edad
console.log(verificarEdad(25));  // ✅ Mayor de edad

// --- Return implícito (arrow functions SIN llaves) ---
const duplicar = n => n * 2;              // return implícito
const esPar = n => n % 2 === 0;           // return implícito
const saludo = nombre => `Hola, ${nombre}`; // return implícito

console.log("Duplicar 5:", duplicar(5));
console.log("¿4 es par?:", esPar(4));
console.log(saludo("María"));

// --- Return explícito (arrow functions CON llaves) ---
const calcular = (a, b) => {
    const suma = a + b;
    const producto = a * b;
    return { suma, producto }; // Necesita return explícito
};

console.log("Calcular 3, 4:", calcular(3, 4));

// --- Retornando diferentes tipos de datos ---
const retornaNumero = () => 42;
const retornaString = () => "Hola Mundo";
const retornaBooleano = () => true;
const retornaArray = () => [1, 2, 3, 4, 5];
const retornaObjeto = () => ({ nombre: "María", edad: 25 });
const retornaNulo = () => null;

console.log("Número:", retornaNumero());
console.log("String:", retornaString());
console.log("Booleano:", retornaBooleano());
console.log("Array:", retornaArray());
console.log("Objeto:", retornaObjeto());
console.log("Nulo:", retornaNulo());

// --- Retornando una función (Higher Order Function) ---
const crearMultiplicador = (factor) => {
    return (numero) => numero * factor;
};

const duplicarFn = crearMultiplicador(2);
const triplicarFn = crearMultiplicador(3);

console.log("Duplicar 10:", duplicarFn(10)); // 20
console.log("Triplicar 10:", triplicarFn(10)); // 30

// --- Retornando con operador ternario ---
const obtenerMensaje = (logueado) => logueado ? "Bienvenido" : "Inicia sesión";

console.log(obtenerMensaje(true));  // Bienvenido
console.log(obtenerMensaje(false)); // Inicia sesión

// --- ⚠️ El peligro del return en nueva línea ---
function peligroso() {
    return // ← JavaScript agrega ";" aquí automáticamente
    {
        nombre: "María"
    };
    // Retorna undefined, NO el objeto
}

function correcto() {
    return {
        nombre: "María"
    };
    // Retorna el objeto correctamente
}

function correctoConParentesis() {
    return (
        // Los paréntesis permiten que el return
        // continúe en la siguiente línea
        {
            nombre: "María"
        }
    );
}

console.log("Peligroso:", peligroso());     // undefined
console.log("Correcto:", correcto());        // { nombre: "María" }
console.log("Con paréntesis:", correctoConParentesis()); // { nombre: "María" }

// 🔥 En React: El return define QUÉ se ve en pantalla
// const App = () => {
//     return (          ← paréntesis después del return
//         <div>
//             <h1>Mi App</h1>
//             <p>Hola Mundo</p>
//         </div>
//     );
// };

// 🔥 En React: Return condicional
// const Pagina = ({ usuario }) => {
//     if (!usuario) {
//         return <Login />;     ← return temprano
//     }
//     return <Dashboard usuario={usuario} />;
// };

// 🔥 En React: Return implícito en componentes simples
// const Titulo = ({ texto }) => <h1>{texto}</h1>;
