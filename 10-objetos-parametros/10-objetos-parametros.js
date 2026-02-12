// ============================================
// 10 - Objetos como Parámetros
// ============================================

// --- El problema: demasiados parámetros ---
function crearUsuarioMalo(nombre, edad, email, ciudad, rol, activo) {
    return `${nombre}, ${edad}, ${email}, ${ciudad}, ${rol}, ${activo}`;
}

// ¿Qué es cada valor? Difícil de leer
crearUsuarioMalo("María", 25, "maria@email.com", "Lima", "admin", true);

// --- La solución: un objeto como parámetro ---
function crearUsuario(datos) {
    console.log("Nombre:", datos.nombre);
    console.log("Email:", datos.email);
    console.log("Rol:", datos.rol);
    return datos;
}

// Ahora se entiende qué es cada cosa
const usuario = crearUsuario({
    nombre: "María",
    edad: 25,
    email: "maria@email.com",
    ciudad: "Lima",
    rol: "admin",
});

console.log("Usuario creado:", usuario);

// --- El orden NO importa ---
crearUsuario({
    rol: "editor",
    email: "carlos@email.com",
    nombre: "Carlos",
    edad: 30,
});

// --- Puedes agregar más propiedades sin romper la función ---
crearUsuario({
    nombre: "Ana",
    email: "ana@email.com",
    rol: "usuario",
    telefono: "999-888-777", // nueva propiedad, no rompe nada
    avatar: "ana.jpg",       // otra nueva propiedad
});

// --- Función que configura algo ---
function configurarApp(opciones) {
    const config = {
        tema: opciones.tema || "claro",
        idioma: opciones.idioma || "es",
        notificaciones: opciones.notificaciones || false,
    };
    console.log("Configuración:", config);
    return config;
}

configurarApp({ tema: "oscuro", notificaciones: true });
configurarApp({ idioma: "en" });
configurarApp({}); // Usa todos los defaults

// --- Función que renderiza una tarjeta (simula un componente) ---
function renderizarTarjeta(props) {
    return `
    ┌─────────────────────────────┐
    │ ${props.titulo}
    │ ${props.descripcion}
    │ Autor: ${props.autor}
    │ Fecha: ${props.fecha || "Sin fecha"}
    └─────────────────────────────┘
    `;
}

console.log(
    renderizarTarjeta({
        titulo: "Mi Primer Post",
        descripcion: "Aprendiendo JavaScript",
        autor: "Gerson",
        fecha: "2026-02-12",
    })
);

// 🔥 En React: EXACTAMENTE así funcionan los componentes
// function Tarjeta(props) {
//     return (
//         <div className="card">
//             <h2>{props.titulo}</h2>
//             <p>{props.descripcion}</p>
//             <span>Por: {props.autor}</span>
//         </div>
//     );
// }
//
// <Tarjeta
//     titulo="Mi Post"
//     descripcion="Un gran post sobre React"
//     autor="María"
// />
