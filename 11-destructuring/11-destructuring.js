// ============================================
// 11 - Destructuring de Objetos
// ============================================

const persona = {
    nombre: "María",
    edad: 25,
    ciudad: "Lima",
    profesion: "Desarrolladora",
};

// --- Sin destructuring (forma larga) ---
const nombreLargo = persona.nombre;
const edadLarga = persona.edad;
console.log("Sin destructuring:", nombreLargo, edadLarga);

// --- Con destructuring (forma moderna ✅) ---
const { nombre, edad, ciudad, profesion } = persona;
console.log("Con destructuring:", nombre, edad, ciudad, profesion);

// --- Renombrar variables ---
const { nombre: nombreCompleto, edad: edadActual } = persona;
console.log("Renombrado:", nombreCompleto, edadActual);

// --- Valores por defecto ---
const { nombre: n, telefono = "No proporcionado", pais = "Perú" } = persona;
console.log("Con defaults:", n, "Tel:", telefono, "País:", pais);

// --- Destructuring parcial (solo lo que necesitas) ---
const { profesion: prof } = persona;
console.log("Solo profesión:", prof);

// --- Destructuring en PARÁMETROS DE FUNCIÓN ---
// Esta es la forma MÁS importante para React

// Sin destructuring:
function saludarSin(persona) {
    console.log("Hola, " + persona.nombre + ". Edad: " + persona.edad);
}

// Con destructuring ✅:
function saludarCon({ nombre, edad }) {
    console.log(`Hola, ${nombre}. Edad: ${edad}`);
}

saludarSin(persona);
saludarCon(persona);

// --- Con defaults en parámetros ---
function crearPerfil({ nombre, rol = "usuario", activo = true }) {
    return { nombre, rol, activo };
}

console.log(crearPerfil({ nombre: "Ana" }));
// { nombre: 'Ana', rol: 'usuario', activo: true }

console.log(crearPerfil({ nombre: "Carlos", rol: "admin" }));
// { nombre: 'Carlos', rol: 'admin', activo: true }

// --- Destructuring anidado ---
const usuario = {
    nombre: "Carlos",
    direccion: {
        calle: "Av. Principal 123",
        ciudad: "Bogotá",
        pais: "Colombia",
    },
};

const {
    nombre: nombreUsuario,
    direccion: { ciudad: ciudadUsuario, pais: paisUsuario },
} = usuario;

console.log("Anidado:", nombreUsuario, ciudadUsuario, paisUsuario);

// --- Destructuring de ARRAYS (importante para useState) ---
const colores = ["rojo", "verde", "azul"];

const [primero, segundo, tercero] = colores;
console.log("Array destructuring:", primero, segundo, tercero);

// Saltar elementos
const [, , ultimoColor] = colores;
console.log("Último color:", ultimoColor);

// --- Rest operator con destructuring ---
const { nombre: nom, ...resto } = persona;
console.log("Nombre:", nom);
console.log("Resto:", resto); // { edad: 25, ciudad: 'Lima', profesion: 'Desarrolladora' }

// 🔥 En React: Destructuring de props (USO #1 más común)
// function Tarjeta({ titulo, descripcion, autor, fecha = "Hoy" }) {
//     return (
//         <div>
//             <h2>{titulo}</h2>
//             <p>{descripcion}</p>
//             <small>{autor} - {fecha}</small>
//         </div>
//     );
// }

// 🔥 En React: Destructuring de useState (USO #2 más común)
// const [count, setCount] = useState(0);
// const [isOpen, setIsOpen] = useState(false);
// const [user, setUser] = useState({ name: "", email: "" });

// 🔥 En React: Destructuring de eventos
// const handleChange = ({ target: { name, value } }) => {
//     setForm(prev => ({ ...prev, [name]: value }));
// };
