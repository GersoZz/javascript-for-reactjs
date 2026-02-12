// ============================================
// 05 - Parámetros de Funciones
// ============================================

// --- Función con un parámetro ---
function saludar(nombre) {
    console.log("Hola, " + nombre + "!");
}

saludar("María");   // Hola, María!
saludar("Carlos");  // Hola, Carlos!

// --- Función con múltiples parámetros ---
function presentar(nombre, edad, ciudad) {
    console.log(`${nombre} tiene ${edad} años y vive en ${ciudad}`);
}

presentar("Ana", 25, "Lima");
presentar("Pedro", 30, "Bogotá");

// --- ¿Qué pasa sin argumento? ---
function mostrarNombre(nombre) {
    console.log("Nombre:", nombre);
}

mostrarNombre();        // Nombre: undefined ← no da error, pero es undefined
mostrarNombre("Luis");  // Nombre: Luis

// --- Pasando diferentes tipos de datos ---
function mostrarTipo(valor) {
    console.log(`Valor: ${valor}, Tipo: ${typeof valor}`);
}

mostrarTipo(42);          // number
mostrarTipo("texto");     // string
mostrarTipo(true);        // boolean
mostrarTipo([1, 2, 3]);   // object (los arrays son objetos en JS)

// --- Función que recibe una función como parámetro ---
// (Esto es MUY importante para React)
function ejecutar(funcion) {
    console.log("Voy a ejecutar la función que me pasaron:");
    funcion();
}

ejecutar(function () {
    console.log("  ¡Me ejecutaron! 🎉");
});

// 🔥 En React: Los componentes reciben datos como parámetros (props)
// function Tarjeta(props) {
//     return (
//         <div>
//             <h2>{props.titulo}</h2>
//             <p>{props.descripcion}</p>
//         </div>
//     );
// }
//
// <Tarjeta titulo="Mi Tarjeta" descripcion="Esta es una tarjeta" />

// 🔥 En React: También pasamos funciones como props (callbacks)
// function Boton(props) {
//     return <button onClick={props.onClickHandler}>Click me</button>;
// }
