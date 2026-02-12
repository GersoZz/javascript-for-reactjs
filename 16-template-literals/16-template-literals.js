// ============================================
// 16 - Template Literals (String Literals)
// ============================================

const nombre = "María";
const edad = 25;
const ciudad = "Lima";

// --- Concatenación tradicional (forma antigua) ---
const saludoViejo = "Hola, " + nombre + ". Tienes " + edad + " años y vives en " + ciudad + ".";
console.log("Viejo:", saludoViejo);

// --- Template literal (forma moderna ✅) ---
const saludoNuevo = `Hola, ${nombre}. Tienes ${edad} años y vives en ${ciudad}.`;
console.log("Nuevo:", saludoNuevo);

// --- Expresiones dentro de ${} ---
console.log(`2 + 3 = ${2 + 3}`);
console.log(`Es mayor de edad: ${edad >= 18}`);
console.log(`Nombre en mayúsculas: ${nombre.toUpperCase()}`);
console.log(`Año de nacimiento aprox: ${new Date().getFullYear() - edad}`);

// --- Llamar funciones dentro de ${} ---
const formatearMoneda = (cantidad) => `$${cantidad.toFixed(2)}`;

console.log(`Precio: ${formatearMoneda(29.9)}`);    // Precio: $29.90
console.log(`Total: ${formatearMoneda(29.9 * 1.18)}`); // Total con IGV

// --- Operador ternario dentro de ${} ---
const esAdmin = true;
console.log(`Rol: ${esAdmin ? "Administrador" : "Usuario"}`);

const items = 5;
console.log(`Tienes ${items} ${items === 1 ? "item" : "items"} en el carrito`);

// --- Strings multilínea ---
const htmlViejo = "<div>\n  <h1>Hola</h1>\n  <p>Mundo</p>\n</div>";

const htmlNuevo = `
<div>
    <h1>Hola</h1>
    <p>Mundo</p>
</div>
`;

console.log("HTML viejo:", htmlViejo);
console.log("HTML nuevo:", htmlNuevo);

// --- Construir URLs dinámicas ---
const userId = 42;
const page = 3;

const url = `https://api.example.com/users/${userId}/posts?page=${page}&limit=10`;
console.log("URL:", url);

// --- Template literal con objetos ---
const usuario = { nombre: "Carlos", email: "carlos@email.com" };

console.log(`Usuario: ${usuario.nombre} (${usuario.email})`);

// --- Template para crear HTML dinámico ---
const productos = [
    { nombre: "Laptop", precio: 999 },
    { nombre: "Mouse", precio: 25 },
    { nombre: "Teclado", precio: 75 },
];

const listaHTML = `
<ul>
    ${productos.map(p => `<li>${p.nombre} - $${p.precio}</li>`).join("\n    ")}
</ul>
`;

console.log("HTML generado:", listaHTML);

// --- Template con clases CSS condicionales ---
const activo = true;
const tipo = "primary";

const className = `btn btn-${tipo} ${activo ? "active" : "disabled"}`;
console.log("Clases:", className); // "btn btn-primary active"

// 🔥 En React: Template literals son muy comunes

// Clases CSS dinámicas:
// <div className={`card ${isSelected ? "selected" : ""} ${size}`}>

// URLs de imágenes:
// <img src={`/images/${product.id}.jpg`} alt={product.name} />

// Estilos dinámicos:
// <div style={{ width: `${progress}%`, height: `${barHeight}px` }}>

// Mensajes:
// <p>{`Mostrando ${filteredItems.length} de ${totalItems} resultados`}</p>

// Keys en listas:
// {items.map((item, i) => <li key={`item-${i}`}>{item}</li>)}
