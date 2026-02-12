// ============================================
// 18 - Spread Operator (...)
// ============================================

// ==================
// Spread con ARRAYS
// ==================
console.log("=== SPREAD CON ARRAYS ===");

const frutas = ["🍎", "🍌", "🍊"];

// Copiar un array
const copiaFrutas = [...frutas];
console.log("Copia:", copiaFrutas);

// Agregar elementos al final
const masFrutas = [...frutas, "🍇", "🍓"];
console.log("Más frutas:", masFrutas);

// Agregar elementos al inicio
const conMango = ["🥭", ...frutas];
console.log("Con mango al inicio:", conMango);

// Combinar arrays
const verduras = ["🥕", "🥦", "🌽"];
const comida = [...frutas, ...verduras];
console.log("Combinado:", comida);

// Insertar en el medio
const conPiña = [...frutas.slice(0, 2), "🍍", ...frutas.slice(2)];
console.log("Con piña en el medio:", conPiña);

// Eliminar un elemento (sin mutar)
const sinBanana = frutas.filter(f => f !== "🍌");
console.log("Sin banana:", sinBanana);
console.log("Original intacto:", frutas);

// ==================
// Spread con OBJETOS
// ==================
console.log("\n=== SPREAD CON OBJETOS ===");

const persona = {
    nombre: "María",
    edad: 25,
    ciudad: "Lima",
};

// Copiar un objeto
const copiaPersona = { ...persona };
console.log("Copia:", copiaPersona);

// Actualizar una propiedad (la última gana)
const personaActualizada = { ...persona, edad: 26 };
console.log("Actualizada:", personaActualizada);
console.log("Original intacto:", persona);

// Agregar propiedades
const personaConEmail = { ...persona, email: "maria@email.com", telefono: "999888777" };
console.log("Con email:", personaConEmail);

// Combinar objetos
const base = { tema: "oscuro", idioma: "es", fontSize: 14 };
const custom = { idioma: "en", fontSize: 16, colorAccent: "blue" };
const config = { ...base, ...custom };
console.log("Config combinada:", config);
// { tema: "oscuro", idioma: "en", fontSize: 16, colorAccent: "blue" }
// ⚠️ idioma y fontSize se sobrescribieron con los valores de custom

// ==================
// Spread en PARÁMETROS de función
// ==================
console.log("\n=== SPREAD EN FUNCIONES ===");

const nums = [5, 3, 8, 1, 9];
console.log("Máximo:", Math.max(...nums)); // 9
console.log("Mínimo:", Math.min(...nums)); // 1

// ==================
// REST operator (el "opuesto")
// ==================
console.log("\n=== REST OPERATOR ===");

// Rest en destructuring de objetos
const { nombre, ...restoPersona } = persona;
console.log("Nombre:", nombre);
console.log("Resto:", restoPersona); // { edad: 25, ciudad: "Lima" }

// Rest en destructuring de arrays
const [primera, ...restoFrutas] = frutas;
console.log("Primera:", primera);
console.log("Resto:", restoFrutas);

// Rest en parámetros de función
const sumarTodos = (...numeros) => numeros.reduce((acc, n) => acc + n, 0);
console.log("Suma:", sumarTodos(1, 2, 3, 4, 5)); // 15

// ==================
// Patrones comunes en React
// ==================
console.log("\n=== PATRONES REACT ===");

// Simular estado de React
let state = {
    usuarios: [
        { id: 1, nombre: "Ana" },
        { id: 2, nombre: "Carlos" },
    ],
    filtro: "",
    pagina: 1,
};

// 1. Agregar un usuario (como haríamos con setState)
const nuevoUsuario = { id: 3, nombre: "María" };
state = { ...state, usuarios: [...state.usuarios, nuevoUsuario] };
console.log("Después de agregar:", state.usuarios);

// 2. Eliminar un usuario
state = { ...state, usuarios: state.usuarios.filter(u => u.id !== 2) };
console.log("Después de eliminar id 2:", state.usuarios);

// 3. Actualizar un usuario
state = {
    ...state,
    usuarios: state.usuarios.map(u =>
        u.id === 1 ? { ...u, nombre: "Ana María" } : u
    ),
};
console.log("Después de actualizar:", state.usuarios);

// 4. Actualizar una propiedad simple
state = { ...state, filtro: "búsqueda", pagina: 2 };
console.log("State final:", state);

// 🔥 En React: Spread es ESENCIAL para el estado inmutable

// Agregar a lista:
// setTodos(prev => [...prev, { id: Date.now(), text: newTodo }]);

// Actualizar objeto:
// setUser(prev => ({ ...prev, nombre: e.target.value }));

// Pasar props:
// const cardProps = { title: "Hola", color: "blue", size: "lg" };
// <Card {...cardProps} />
// Equivale a: <Card title="Hola" color="blue" size="lg" />

// Eliminar de lista:
// setTodos(prev => prev.filter(todo => todo.id !== idToDelete));

// Actualizar item en lista:
// setTodos(prev => prev.map(todo =>
//     todo.id === id ? { ...todo, completed: !todo.completed } : todo
// ));
