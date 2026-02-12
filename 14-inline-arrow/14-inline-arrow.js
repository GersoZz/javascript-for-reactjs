// ============================================
// 14 - Inline Arrow Functions
// ============================================

// --- Comparación: guardada en variable vs inline ---

const numeros = [1, 2, 3, 4, 5];

// Guardada en variable (NO inline)
const duplicar = n => n * 2;
const resultadoVariable = numeros.map(duplicar);
console.log("Con variable:", resultadoVariable);

// Inline (escrita directamente)
const resultadoInline = numeros.map(n => n * 2);
console.log("Inline:", resultadoInline);

// Ambas producen el mismo resultado: [2, 4, 6, 8, 10]

// --- Inline en diferentes métodos de arrays ---
const personas = [
    { nombre: "María", edad: 25 },
    { nombre: "Carlos", edad: 17 },
    { nombre: "Ana", edad: 30 },
    { nombre: "Pedro", edad: 15 },
];

// .filter() inline
const mayoresDeEdad = personas.filter(p => p.edad >= 18);
console.log("Mayores de edad:", mayoresDeEdad);

// .map() inline
const nombres = personas.map(p => p.nombre);
console.log("Solo nombres:", nombres);

// .find() inline
const encontrado = personas.find(p => p.nombre === "Ana");
console.log("Encontrado:", encontrado);

// .sort() inline
const ordenados = [...personas].sort((a, b) => a.edad - b.edad);
console.log("Ordenados por edad:", ordenados);

// .some() y .every() inline
const hayMenores = personas.some(p => p.edad < 18);
console.log("¿Hay menores?:", hayMenores); // true

const todosMayores = personas.every(p => p.edad >= 18);
console.log("¿Todos mayores?:", todosMayores); // false

// --- Encadenamiento con inline arrows ---
const resultado = personas
    .filter(p => p.edad >= 18)
    .map(p => p.nombre.toUpperCase())
    .sort((a, b) => a.localeCompare(b));

console.log("Adultos en mayúsculas:", resultado);
// ['ANA', 'CARLOS', 'MARÍA'] ← según el filtro

// --- Inline retornando objetos ---
// ⚠️ Paréntesis obligatorios para retornar objeto
const perfiles = personas.map(p => ({
    nombre: p.nombre,
    esMayor: p.edad >= 18,
    categoria: p.edad >= 18 ? "adulto" : "menor",
}));

console.log("Perfiles:", perfiles);

// --- Inline en funciones de orden superior ---
const aplicar = (arr, fn) => arr.map(fn);

console.log("Triplicar:", aplicar(numeros, n => n * 3));
console.log("Al cuadrado:", aplicar(numeros, n => n ** 2));
console.log("Es par:", aplicar(numeros, n => n % 2 === 0));

// --- Inline con operador ternario ---
const etiquetas = numeros.map(n => n % 2 === 0 ? `${n} es par` : `${n} es impar`);
console.log("Etiquetas:", etiquetas);

// --- Inline en setTimeout/setInterval ---
setTimeout(() => console.log("⏰ Timeout con inline arrow"), 300);

// 🔥 En React: Inline arrows son EL PAN DE CADA DÍA

// Event handlers:
// <button onClick={() => setOpen(!open)}>Toggle</button>
// <input onChange={e => setNombre(e.target.value)} />

// Renderizar listas:
// {users.map(user => <li key={user.id}>{user.name}</li>)}

// Condicional:
// {items.filter(item => item.active).map(item => (
//     <Card key={item.id} title={item.title} />
// ))}

// setState con función:
// setCount(prev => prev + 1)
// setItems(prev => [...prev, nuevoItem])
