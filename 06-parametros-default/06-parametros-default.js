// ============================================
// 06 - Parámetros por Defecto
// ============================================

// --- Sin parámetro por defecto ---
function saludarSinDefault(nombre) {
    console.log("Hola, " + nombre);
}

saludarSinDefault();         // Hola, undefined  ← problema!
saludarSinDefault("María");  // Hola, María

// --- Con parámetro por defecto (ES6+) ---
function saludar(nombre = "Mundo") {
    console.log("Hola, " + nombre);
}

saludar();         // Hola, Mundo       ← usa el valor por defecto
saludar("María");  // Hola, María       ← usa el valor pasado

// --- Múltiples parámetros con defaults ---
function crearUsuario(nombre = "Anónimo", rol = "usuario", activo = true) {
    return { nombre, rol, activo };
}

console.log(crearUsuario());
// { nombre: 'Anónimo', rol: 'usuario', activo: true }

console.log(crearUsuario("Ana", "admin"));
// { nombre: 'Ana', rol: 'admin', activo: true }

console.log(crearUsuario("Luis", "editor", false));
// { nombre: 'Luis', rol: 'editor', activo: false }

// --- Los valores por defecto pueden ser expresiones ---
function crearId(prefijo = "user", numero = Math.floor(Math.random() * 1000)) {
    return `${prefijo}-${numero}`;
}

console.log(crearId());           // user-123 (número aleatorio)
console.log(crearId("admin"));    // admin-456 (número aleatorio)
console.log(crearId("mod", 1));   // mod-1

// --- Un parámetro por defecto puede usar otro parámetro ---
function crearEmail(nombre, dominio = "gmail.com", email = `${nombre}@${dominio}`) {
    return email;
}

console.log(crearEmail("juan"));                  // juan@gmail.com
console.log(crearEmail("juan", "hotmail.com"));   // juan@hotmail.com

// --- Cuidado con undefined vs null ---
function test(valor = "default") {
    console.log(valor);
}

test(undefined);  // "default"  ← undefined SÍ activa el valor por defecto
test(null);       // null        ← null NO activa el valor por defecto

// 🔥 En React: Props con valores por defecto
// function Boton({ texto = "Click aquí", color = "blue", disabled = false }) {
//     return (
//         <button style={{ backgroundColor: color }} disabled={disabled}>
//             {texto}
//         </button>
//     );
// }
//
// <Boton />                              → "Click aquí" en azul
// <Boton texto="Enviar" color="green" /> → "Enviar" en verde
