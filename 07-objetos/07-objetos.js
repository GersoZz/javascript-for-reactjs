// ============================================
// 07 - Objetos de JavaScript
// ============================================

// --- Crear un objeto ---
const persona = {
    nombre: "María",
    edad: 25,
    ciudad: "Lima",
    activa: true,
};

console.log("Persona:", persona);

// --- Acceder a propiedades ---
// Notación de punto
console.log("Nombre:", persona.nombre);
console.log("Edad:", persona.edad);

// Notación de corchetes (útil cuando la propiedad es una variable)
const propiedad = "ciudad";
console.log("Ciudad:", persona[propiedad]);

// --- Modificar propiedades ---
persona.edad = 26;
console.log("Nueva edad:", persona.edad);

// --- Agregar propiedades ---
persona.profesion = "Desarrolladora";
console.log("Con profesión:", persona);

// --- Eliminar propiedades ---
delete persona.activa;
console.log("Sin activa:", persona);

// --- Objetos anidados ---
const usuario = {
    nombre: "Carlos",
    direccion: {
        calle: "Av. Principal 123",
        ciudad: "Bogotá",
        pais: "Colombia",
    },
    hobbies: ["programar", "leer", "gaming"],
};

console.log("Ciudad del usuario:", usuario.direccion.ciudad);
console.log("Primer hobby:", usuario.hobbies[0]);

// --- Métodos del objeto ---
const calculadora = {
    sumar(a, b) {
        return a + b;
    },
    restar(a, b) {
        return a - b;
    },
    multiplicar(a, b) {
        return a * b;
    },
};

console.log("5 + 3 =", calculadora.sumar(5, 3));
console.log("10 - 4 =", calculadora.restar(10, 4));

// --- Verificar si una propiedad existe ---
console.log("nombre" in persona);     // true
console.log("telefono" in persona);   // false

// --- Obtener las claves y valores ---
console.log("Claves:", Object.keys(persona));
console.log("Valores:", Object.values(persona));
console.log("Entradas:", Object.entries(persona));

// --- Copiar un objeto (shallow copy) ---
const copiaPersona = { ...persona };
copiaPersona.nombre = "Ana";
console.log("Original:", persona.nombre);  // María (no cambió)
console.log("Copia:", copiaPersona.nombre); // Ana

// 🔥 En React: Props son objetos
// function Perfil(props) {
//     return (
//         <div>
//             <h1>{props.nombre}</h1>
//             <p>Edad: {props.edad}</p>
//         </div>
//     );
// }

// 🔥 En React: El state es un objeto
// const [form, setForm] = useState({
//     nombre: "",
//     email: "",
//     password: ""
// });

// 🔥 En React: Estilos inline son objetos
// <div style={{ color: "red", fontSize: "20px", marginTop: "10px" }}>
//     Texto rojo
// </div>
