// ============================================
// 20 - Optional Chaining (?.)
// ============================================

// --- El problema: acceder a propiedades que no existen ---
const usuario = {
    nombre: "María",
    edad: 25,
    // 'direccion' no existe
};

// ❌ Sin optional chaining → ERROR
// console.log(usuario.direccion.ciudad);
// TypeError: Cannot read properties of undefined (reading 'ciudad')

// ✅ Con optional chaining → undefined (sin error)
console.log("Ciudad:", usuario.direccion?.ciudad); // undefined

// --- Ejemplo con objeto completo ---
const usuarioCompleto = {
    nombre: "Carlos",
    edad: 30,
    direccion: {
        calle: "Av. Principal 123",
        ciudad: "Bogotá",
        pais: "Colombia",
    },
    contacto: {
        email: "carlos@email.com",
        telefono: null,
    },
    mascotas: [
        { nombre: "Max", tipo: "perro" },
    ],
};

console.log("\n=== Acceso seguro a propiedades ===");
console.log("Ciudad:", usuarioCompleto.direccion?.ciudad);              // "Bogotá"
console.log("Código postal:", usuarioCompleto.direccion?.codigoPostal); // undefined
console.log("Email:", usuarioCompleto.contacto?.email);                 // "carlos@email.com"
console.log("Teléfono:", usuarioCompleto.contacto?.telefono);           // null

// --- Encadenamiento múltiple ---
console.log("\n=== Encadenamiento ===");

const empresa = {
    nombre: "TechCorp",
    // No tiene departamentos definidos
};

console.log("Depto:", empresa.departamentos?.ingenieria?.jefe?.nombre);
// undefined (no lanza error aunque nada existe)

// --- Optional chaining con métodos ---
console.log("\n=== Con métodos ===");

const arr = [1, 2, 3];
const nulo = null;

console.log("Array toString:", arr?.toString());  // "1,2,3"
console.log("Null toString:", nulo?.toString());   // undefined (no error)

// Método que podría no existir
const obj = {
    saludar() {
        return "¡Hola!";
    },
};

console.log(obj.saludar?.());     // "¡Hola!"
console.log(obj.despedir?.());    // undefined

// --- Optional chaining con arrays ---
console.log("\n=== Con arrays ===");

const datos = {
    usuarios: [
        { nombre: "Ana" },
        { nombre: "Luis" },
    ],
};

const sinDatos = {};

console.log("Primer usuario:", datos.usuarios?.[0]?.nombre);     // "Ana"
console.log("Usuario 5:", datos.usuarios?.[5]?.nombre);           // undefined
console.log("Sin datos:", sinDatos.usuarios?.[0]?.nombre);        // undefined

// --- Combinando con Nullish Coalescing (??) ---
console.log("\n=== Con ?? (Nullish Coalescing) ===");

// ?? retorna el valor de la derecha SOLO si el izquierdo es null o undefined
const nombre = usuario.nombre ?? "Anónimo";
console.log("Nombre:", nombre); // "María"

const ciudad = usuario.direccion?.ciudad ?? "Ciudad no especificada";
console.log("Ciudad:", ciudad); // "Ciudad no especificada"

const telefono = usuarioCompleto.contacto?.telefono ?? "Sin teléfono";
console.log("Teléfono:", telefono); // "Sin teléfono" (porque es null)

// --- ⚠️ Diferencia entre ?? y || ---
console.log("\n=== ?? vs || ===");

const valor1 = 0;
const valor2 = "";
const valor3 = false;

// || trata 0, "" y false como "falsy"
console.log("0 || 'default':", valor1 || "default");      // "default" ← incorrecto si 0 es válido
console.log("'' || 'default':", valor2 || "default");      // "default"

// ?? solo trata null y undefined como "nulish"
console.log("0 ?? 'default':", valor1 ?? "default");       // 0 ← correcto!
console.log("'' ?? 'default':", valor2 ?? "default");      // ""

// --- Caso práctico: datos de una API ---
console.log("\n=== Caso práctico: API ===");

// Simular respuesta de API (puede venir incompleta)
const apiResponse = {
    status: 200,
    data: {
        user: {
            name: "María",
            profile: {
                avatar: "https://example.com/avatar.jpg",
                // bio no existe
            },
            // settings no existe
        },
    },
};

const avatarUrl = apiResponse.data?.user?.profile?.avatar ?? "/default-avatar.png";
const bio = apiResponse.data?.user?.profile?.bio ?? "Sin biografía";
const theme = apiResponse.data?.user?.settings?.theme ?? "light";

console.log("Avatar:", avatarUrl);
console.log("Bio:", bio);
console.log("Theme:", theme);

// 🔥 En React: Optional chaining es VITAL para datos async

// Datos que aún no cargan:
// const [user, setUser] = useState(null);
//
// return (
//     <div>
//         <h1>{user?.name ?? "Cargando..."}</h1>
//         <p>{user?.address?.city ?? "Sin ciudad"}</p>
//         <img src={user?.avatar?.url ?? "/placeholder.png"} />
//         <p>{user?.posts?.length ?? 0} publicaciones</p>
//     </div>
// );

// Callbacks opcionales en props:
// const handleClick = () => {
//     props.onItemSelect?.(selectedItem);
//     props.onAnalytics?.("item_clicked", { id: selectedItem.id });
// };
