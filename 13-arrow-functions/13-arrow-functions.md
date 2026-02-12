# 13 - Arrow Functions

## La forma moderna de escribir funciones

Las **arrow functions** (funciones flecha) son una sintaxis más corta para escribir funciones anónimas. Fueron introducidas en ES6 y son **la forma preferida** en React.

### Sintaxis

```javascript
// Función tradicional
const saludar = function(nombre) {
    return "Hola, " + nombre;
};

// Arrow function
const saludar = (nombre) => {
    return "Hola, " + nombre;
};
```

### Reglas de las arrow functions

| Caso | Sintaxis |
|------|----------|
| Con paréntesis y llaves | `(a, b) => { return a + b; }` |
| Sin paréntesis (1 parámetro) | `a => { return a * 2; }` |
| Sin parámetros | `() => { console.log("Hola"); }` |
| Return implícito (1 línea) | `(a, b) => a + b` |

### Arrow function vs función tradicional

```javascript
// Tradicional
const dobles = numeros.map(function(n) {
    return n * 2;
});

// Arrow function
const dobles = numeros.map((n) => {
    return n * 2;
});

// Arrow function corta (return implícito)
const dobles = numeros.map(n => n * 2);
```

### ⚠️ Diferencia importante: `this`

Las arrow functions **no tienen su propio `this`**. Heredan el `this` del contexto donde se crean. Esto es importante pero no es un problema en React moderno (componentes funcionales).

### 🔥 Conexión con React

Las arrow functions son **el estándar** en React:

```jsx
// Componente como arrow function
const MiComponente = () => {
    return <h1>Hola</h1>;
};

// Event handlers
<button onClick={() => setCount(count + 1)}>+1</button>

// Renderizar listas
{items.map(item => <li key={item.id}>{item.nombre}</li>)}

// useEffect
useEffect(() => {
    fetchData();
}, []);
```

---

> 💡 **Tip:** En React, el 95% de las funciones que escribirás serán arrow functions.
