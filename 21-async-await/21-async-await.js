// ============================================
// 21 - Async / Await
// ============================================

// ==================
// Promesas (la base de async/await)
// ==================
console.log("=== PROMESAS ===");

// Crear una promesa manualmente
const miPromesa = new Promise((resolve, reject) => {
    const exito = true;
    setTimeout(() => {
        if (exito) {
            resolve("✅ Operación exitosa");
        } else {
            reject("❌ Algo falló");
        }
    }, 1000);
});

// Consumir la promesa con .then/.catch
miPromesa
    .then(resultado => console.log("Then:", resultado))
    .catch(error => console.error("Catch:", error));

// ==================
// Función que retorna una promesa (simular API)
// ==================
function simularAPI(datos, demora = 1000, debesFallar = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (debesFallar) {
                reject(new Error("Error de servidor"));
            } else {
                resolve(datos);
            }
        }, demora);
    });
}

// ==================
// async/await (forma moderna ✅)
// ==================
console.log("\n=== ASYNC/AWAIT ===");

// Función async con await
async function obtenerUsuarios() {
    console.log("⏳ Obteniendo usuarios...");
    try {
        const usuarios = await simularAPI(
            [
                { id: 1, nombre: "Ana" },
                { id: 2, nombre: "Carlos" },
                { id: 3, nombre: "María" },
            ],
            1500
        );
        console.log("👥 Usuarios:", usuarios);
        return usuarios;
    } catch (error) {
        console.error("❌ Error:", error.message);
        return [];
    }
}

obtenerUsuarios();

// --- Arrow function async ---
const obtenerProductos = async () => {
    console.log("⏳ Obteniendo productos...");
    try {
        const productos = await simularAPI(
            [
                { id: 1, nombre: "Laptop", precio: 999 },
                { id: 2, nombre: "Mouse", precio: 25 },
            ],
            800
        );
        console.log("📦 Productos:", productos);
        return productos;
    } catch (error) {
        console.error("❌ Error:", error.message);
        return [];
    }
};

obtenerProductos();

// --- Manejo de errores ---
const obtenerConError = async () => {
    try {
        const datos = await simularAPI(null, 500, true); // Forzar error
        console.log("Datos:", datos);
    } catch (error) {
        console.error("⚠️ Error capturado:", error.message);
    } finally {
        console.log("🏁 Finally: siempre se ejecuta (exitoso o error)");
    }
};

obtenerConError();

// --- Múltiples awaits secuenciales ---
const obtenerTodo = async () => {
    console.log("\n⏳ Obteniendo datos secuencialmente...");
    const inicio = Date.now();

    const usuarios = await simularAPI(["Ana", "Carlos"], 500);
    console.log("  Usuarios OK");

    const productos = await simularAPI(["Laptop", "Mouse"], 500);
    console.log("  Productos OK");

    const categorias = await simularAPI(["Tech", "Ropa"], 500);
    console.log("  Categorías OK");

    const tiempoTotal = Date.now() - inicio;
    console.log(`  ⏱️ Tiempo total (secuencial): ${tiempoTotal}ms`);
    // ~1500ms (500 + 500 + 500)

    return { usuarios, productos, categorias };
};

obtenerTodo().then(data => console.log("📊 Todo:", data));

// --- Promise.all (ejecutar en paralelo) ---
const obtenerTodoParalelo = async () => {
    console.log("\n⏳ Obteniendo datos en PARALELO...");
    const inicio = Date.now();

    const [usuarios, productos, categorias] = await Promise.all([
        simularAPI(["Ana", "Carlos"], 500),
        simularAPI(["Laptop", "Mouse"], 500),
        simularAPI(["Tech", "Ropa"], 500),
    ]);

    const tiempoTotal = Date.now() - inicio;
    console.log(`  ⏱️ Tiempo total (paralelo): ${tiempoTotal}ms`);
    // ~500ms (todos al mismo tiempo)

    return { usuarios, productos, categorias };
};

obtenerTodoParalelo().then(data => console.log("📊 Paralelo:", data));

// --- Ejemplo real: fetch a una API pública ---
// (Descomenta si tienes acceso a internet/navegador)

// async function obtenerPokemon(nombre) {
//     try {
//         const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
//         if (!response.ok) {
//             throw new Error(`Pokemon no encontrado: ${response.status}`);
//         }
//         const data = await response.json();
//         console.log(`🎮 ${data.name} - Tipos: ${data.types.map(t => t.type.name).join(", ")}`);
//         return data;
//     } catch (error) {
//         console.error("❌", error.message);
//         return null;
//     }
// }
//
// obtenerPokemon("pikachu");
// obtenerPokemon("charizard");

// 🔥 En React: async/await en useEffect

// function PokemonList() {
//     const [pokemons, setPokemons] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//
//     useEffect(() => {
//         // ⚠️ No hagas useEffect async directamente
//         // ❌ useEffect(async () => { ... })
//
//         // ✅ Crea una función async DENTRO del useEffect
//         const fetchPokemons = async () => {
//             try {
//                 const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
//                 if (!res.ok) throw new Error("Error al obtener pokemon");
//                 const data = await res.json();
//                 setPokemons(data.results);
//             } catch (err) {
//                 setError(err.message);
//             } finally {
//                 setLoading(false);
//             }
//         };
//
//         fetchPokemons();
//     }, []); // [] = solo se ejecuta al montar el componente
//
//     if (loading) return <p>Cargando...</p>;
//     if (error) return <p>Error: {error}</p>;
//
//     return (
//         <ul>
//             {pokemons.map(pokemon => (
//                 <li key={pokemon.name}>{pokemon.name}</li>
//             ))}
//         </ul>
//     );
// }
