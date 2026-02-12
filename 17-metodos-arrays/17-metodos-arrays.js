// ============================================
// 17 - Métodos de Arrays
// ============================================

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const productos = [
    { id: 1, nombre: "Laptop", precio: 999, categoria: "tech" },
    { id: 2, nombre: "Camiseta", precio: 25, categoria: "ropa" },
    { id: 3, nombre: "Mouse", precio: 35, categoria: "tech" },
    { id: 4, nombre: "Libro JS", precio: 40, categoria: "libros" },
    { id: 5, nombre: "Teclado", precio: 75, categoria: "tech" },
    { id: 6, nombre: "Pantalón", precio: 50, categoria: "ropa" },
];

// ==================
// .map() — Transformar cada elemento (retorna nuevo array)
// ==================
console.log("=== .map() ===");

const dobles = numeros.map(n => n * 2);
console.log("Dobles:", dobles);

const nombresProductos = productos.map(p => p.nombre);
console.log("Nombres:", nombresProductos);

// .map() para transformar objetos
const productosConIGV = productos.map(p => ({
    ...p,
    precioConIGV: (p.precio * 1.18).toFixed(2),
}));
console.log("Con IGV:", productosConIGV);

// ==================
// .filter() — Filtrar elementos (retorna nuevo array)
// ==================
console.log("\n=== .filter() ===");

const pares = numeros.filter(n => n % 2 === 0);
console.log("Pares:", pares);

const productosTech = productos.filter(p => p.categoria === "tech");
console.log("Tech:", productosTech);

const productosBaratos = productos.filter(p => p.precio < 50);
console.log("Baratos (<50):", productosBaratos);

// ==================
// .filter() + .map() — Filtrar Y transformar (muy común en React)
// ==================
console.log("\n=== .filter() + .map() ===");

const nombresTech = productos
    .filter(p => p.categoria === "tech")
    .map(p => p.nombre);
console.log("Nombres tech:", nombresTech);

// ==================
// .forEach() — Iterar (NO retorna nada)
// ==================
console.log("\n=== .forEach() ===");

productos.forEach(p => {
    console.log(`  ${p.nombre}: $${p.precio}`);
});

// ⚠️ .forEach() retorna undefined
const resultadoForEach = numeros.forEach(n => n * 2);
console.log("forEach retorna:", resultadoForEach); // undefined

// ==================
// .find() — Encontrar UN elemento
// ==================
console.log("\n=== .find() ===");

const laptop = productos.find(p => p.nombre === "Laptop");
console.log("Encontrado:", laptop);

const productoId3 = productos.find(p => p.id === 3);
console.log("ID 3:", productoId3);

const noExiste = productos.find(p => p.id === 999);
console.log("No existe:", noExiste); // undefined

// ==================
// .findIndex() — Encontrar el ÍNDICE
// ==================
console.log("\n=== .findIndex() ===");

const indiceLaptop = productos.findIndex(p => p.nombre === "Laptop");
console.log("Índice de Laptop:", indiceLaptop); // 0

// ==================
// .concat() — Unir arrays (retorna nuevo array)
// ==================
console.log("\n=== .concat() ===");

const frutas = ["🍎", "🍌"];
const verduras = ["🥕", "🥦"];
const comida = frutas.concat(verduras);
console.log("Concat:", comida);

// También se puede usar spread (más moderno):
const comidaSpread = [...frutas, ...verduras];
console.log("Spread:", comidaSpread);

// ==================
// .reduce() — Reducir a un solo valor
// ==================
console.log("\n=== .reduce() ===");

const sumaTotal = numeros.reduce((acc, n) => acc + n, 0);
console.log("Suma total:", sumaTotal);

const totalPrecio = productos.reduce((acc, p) => acc + p.precio, 0);
console.log("Precio total:", totalPrecio);

// Agrupar por categoría
const porCategoria = productos.reduce((acc, p) => {
    if (!acc[p.categoria]) {
        acc[p.categoria] = [];
    }
    acc[p.categoria].push(p.nombre);
    return acc;
}, {});
console.log("Por categoría:", porCategoria);

// ==================
// .some() y .every() — Verificaciones
// ==================
console.log("\n=== .some() y .every() ===");

const hayCaros = productos.some(p => p.precio > 500);
console.log("¿Hay productos caros?:", hayCaros); // true

const todosBaratos = productos.every(p => p.precio < 50);
console.log("¿Todos baratos?:", todosBaratos); // false

// ==================
// .includes() — ¿Contiene un valor?
// ==================
console.log("\n=== .includes() ===");

const colores = ["rojo", "verde", "azul"];
console.log("¿Tiene verde?:", colores.includes("verde"));   // true
console.log("¿Tiene amarillo?:", colores.includes("amarillo")); // false

// ==================
// .sort() — Ordenar (⚠️ MUTA el array original)
// ==================
console.log("\n=== .sort() ===");

// Copia primero para no mutar el original
const productosOrdenados = [...productos].sort((a, b) => a.precio - b.precio);
console.log("Ordenados por precio:", productosOrdenados.map(p => `${p.nombre}: $${p.precio}`));

// 🔥 En React: Estos métodos son FUNDAMENTALES

// .map() para renderizar listas:
// {productos.map(producto => (
//     <ProductCard key={producto.id} {...producto} />
// ))}

// .filter() + .map() para búsquedas:
// {productos
//     .filter(p => p.nombre.toLowerCase().includes(busqueda))
//     .map(p => <ProductCard key={p.id} {...p} />)
// }

// .find() para obtener un item:
// const producto = productos.find(p => p.id === selectedId);

// .reduce() para calcular totales en un carrito:
// const total = carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);
