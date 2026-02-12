// ============================================
// 09 - Manipulación del DOM
// ============================================
// ⚠️ Este archivo necesita ejecutarse en un navegador (con el index.html)
// No funcionará con Node.js directamente

// --- Seleccionar elementos ---
const titulo = document.getElementById("titulo");
const parrafos = document.querySelectorAll(".info");
const contenedor = document.querySelector("#contenedor");

// --- Modificar contenido ---
if (titulo) {
    titulo.textContent = "¡DOM Manipulado con JavaScript!";
}

// --- Crear elementos dinámicamente ---
function crearLista(items) {
    const lista = document.createElement("ul");

    items.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        li.style.padding = "5px";
        lista.appendChild(li);
    });

    return lista;
}

const frutas = ["🍎 Manzana", "🍌 Banana", "🍊 Naranja", "🍇 Uva"];

if (contenedor) {
    contenedor.appendChild(crearLista(frutas));
}

// --- Escuchar eventos ---
const boton = document.getElementById("btn-agregar");

if (boton) {
    boton.addEventListener("click", function () {
        const input = document.getElementById("input-fruta");
        if (input && input.value.trim() !== "") {
            const lista = contenedor.querySelector("ul");
            if (lista) {
                const li = document.createElement("li");
                li.textContent = input.value;
                li.style.padding = "5px";
                lista.appendChild(li);
                input.value = ""; // Limpiar input
            }
        }
    });
}

// --- Modificar estilos ---
const cambiarEstilo = document.getElementById("btn-estilo");

if (cambiarEstilo) {
    cambiarEstilo.addEventListener("click", function () {
        if (titulo) {
            titulo.style.color = titulo.style.color === "red" ? "#61dafb" : "red";
            titulo.style.transition = "color 0.3s ease";
        }
    });
}

// 🔥 En React: NO hacemos nada de esto manualmente
// React se encarga del DOM por nosotros.

// Equivalente en React de todo lo anterior:
// function ListaFrutas() {
//     const [frutas, setFrutas] = useState(["Manzana", "Banana", "Naranja"]);
//     const [nuevaFruta, setNuevaFruta] = useState("");
//
//     const agregar = () => {
//         setFrutas([...frutas, nuevaFruta]);
//         setNuevaFruta("");
//     };
//
//     return (
//         <div>
//             <input value={nuevaFruta} onChange={e => setNuevaFruta(e.target.value)} />
//             <button onClick={agregar}>Agregar</button>
//             <ul>
//                 {frutas.map(fruta => <li key={fruta}>{fruta}</li>)}
//             </ul>
//         </div>
//     );
// }

console.log("✅ DOM cargado y manipulado correctamente");
