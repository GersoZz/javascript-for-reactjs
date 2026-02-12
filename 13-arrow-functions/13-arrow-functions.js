// ============================================
// 13 - Arrow Functions
// ============================================

// --- Función tradicional ---
const sumarTradicional = function (a, b) {
    return a + b;
};

// --- Arrow function (equivalente) ---
const sumarArrow = (a, b) => {
    return a + b;
};

console.log("Tradicional:", sumarTradicional(5, 3));
console.log("Arrow:", sumarArrow(5, 3));

// --- Con un solo parámetro: paréntesis opcionales ---
const duplicar = (n) => {
    return n * 2;
};

// También válido sin paréntesis:
const triplicar = n => {
    return n * 3;
};

console.log("Duplicar 5:", duplicar(5));
console.log("Triplicar 5:", triplicar(5));

// --- Sin parámetros: paréntesis obligatorios ---
const saludar = () => {
    return "¡Hola Mundo!";
};

console.log(saludar());

// --- Return implícito (sin llaves, una sola expresión) ---
const cuadrado = n => n * n;
const sumarCorto = (a, b) => a + b;
const obtenerFecha = () => new Date().toLocaleDateString("es-ES");

console.log("Cuadrado de 4:", cuadrado(4));
console.log("Suma corta:", sumarCorto(10, 20));
console.log("Fecha:", obtenerFecha());

// --- Arrow functions con métodos de arrays ---
const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// .map() con arrow function
const dobles = numeros.map(n => n * 2);
console.log("Dobles:", dobles);

// .filter() con arrow function
const pares = numeros.filter(n => n % 2 === 0);
console.log("Pares:", pares);

// .find() con arrow function
const primerMayorA5 = numeros.find(n => n > 5);
console.log("Primer mayor a 5:", primerMayorA5);

// .reduce() con arrow function
const suma = numeros.reduce((acumulador, n) => acumulador + n, 0);
console.log("Suma total:", suma);

// --- Encadenando métodos con arrow functions ---
const resultado = numeros
    .filter(n => n % 2 === 0)    // [2, 4, 6, 8, 10]
    .map(n => n * 3)              // [6, 12, 18, 24, 30]
    .reduce((acc, n) => acc + n, 0); // 90

console.log("Filtrar → Mapear → Reducir:", resultado);

// --- Arrow function que retorna un objeto ---
// ⚠️ Hay que envolver en paréntesis para que no confunda {} con bloque de código
const crearUsuario = (nombre, edad) => ({ nombre, edad });

console.log(crearUsuario("María", 25));
// { nombre: 'María', edad: 25 }

// --- Arrow function como callback ---
setTimeout(() => {
    console.log("⏰ Arrow function en setTimeout");
}, 500);

// 🔥 En React: Arrow functions están EN TODAS PARTES

// Componente
// const Header = () => {
//     return <h1>Mi App</h1>;
// };

// Event handler inline
// <button onClick={() => setCount(prev => prev + 1)}>+1</button>

// useEffect
// useEffect(() => {
//     const fetchData = async () => {
//         const res = await fetch("/api/data");
//         const data = await res.json();
//         setData(data);
//     };
//     fetchData();
// }, []);

// Renderizar listas
// {users.map(user => (
//     <UserCard key={user.id} name={user.name} email={user.email} />
// ))}
