// ============================================
// 08 - Shorthand Property Names
// ============================================

// --- Forma LARGA (sin shorthand) ---
const nombre = "María";
const edad = 25;
const ciudad = "Lima";

const personaLarga = {
    nombre: nombre,
    edad: edad,
    ciudad: ciudad,
};

console.log("Forma larga:", personaLarga);

// --- Forma CORTA (con shorthand) ✅ ---
const personaCorta = { nombre, edad, ciudad };

console.log("Forma corta:", personaCorta);
// Ambas producen exactamente el mismo resultado

// --- Mezclando shorthand con propiedades normales ---
const profesion = "Desarrolladora";

const personaMixta = {
    nombre,             // shorthand
    edad,               // shorthand
    profesion,          // shorthand
    pais: "Perú",       // propiedad normal
    activa: true,       // propiedad normal
};

console.log("Mixta:", personaMixta);

// --- Shorthand en funciones que retornan objetos ---
function crearUsuario(nombre, email, rol) {
    return { nombre, email, rol };
}

console.log(crearUsuario("Carlos", "carlos@email.com", "admin"));
// { nombre: 'Carlos', email: 'carlos@email.com', rol: 'admin' }

// --- Shorthand methods (métodos abreviados) ---
// Forma larga:
const calcLarga = {
    sumar: function (a, b) {
        return a + b;
    },
};

// Forma corta:
const calcCorta = {
    sumar(a, b) {
        return a + b;
    },
    restar(a, b) {
        return a - b;
    },
};

console.log("Suma:", calcCorta.sumar(5, 3));

// --- Computed Property Names (extra útil) ---
const campo = "email";
const valor = "maria@email.com";

const objeto = {
    [campo]: valor, // La clave se calcula dinámicamente
};

console.log(objeto); // { email: 'maria@email.com' }

// 🔥 En React: Shorthand se usa TODO el tiempo

// Ejemplo 1: Pasando variables como propiedades
// const titulo = "Mi App";
// const subtitulo = "Bienvenido";
// <Header titulo={titulo} subtitulo={subtitulo} />

// Ejemplo 2: Creando el estado inicial
// const nombre = "";
// const email = "";
// const [form, setForm] = useState({ nombre, email });

// Ejemplo 3: Computed properties para formularios dinámicos
// const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm(prev => ({ ...prev, [name]: value }));
//     // [name] computa la clave dinámicamente: "nombre", "email", etc.
// };
