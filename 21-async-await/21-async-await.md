# 21 - Async / Await

## Programación asíncrona

JavaScript es **single-threaded** (un solo hilo), pero puede manejar operaciones asíncronas como llamadas a APIs, lecturas de archivos, etc. `async/await` es la forma moderna y más legible de manejar código asíncrono.

### ¿Qué es asíncrono?

Código que **no se ejecuta inmediatamente** sino que espera a que algo termine (ej: una petición HTTP).

### Promesas (la base)

```javascript
// Una promesa puede estar: pending, fulfilled, o rejected
const promesa = fetch("https://api.example.com/datos");

promesa
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error));
```

### async/await (la forma moderna ✅)

```javascript
async function obtenerDatos() {
    try {
        const response = await fetch("https://api.example.com/datos");
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Error:", error);
    }
}
```

### Reglas de async/await

1. `await` solo se puede usar dentro de una función `async`
2. `async` convierte la función en una que retorna una Promesa
3. `await` "pausa" la ejecución hasta que la promesa se resuelve

### Manejo de errores

```javascript
async function fetchData() {
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        return data;
    } catch (error) {
        console.error("Error:", error.message);
        return null;
    }
}
```

### 🔥 Conexión con React

En React, `async/await` se usa para **llamadas a APIs**:

```jsx
function ListaUsuarios() {
    const [usuarios, setUsuarios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUsuarios = async () => {
            try {
                const res = await fetch("https://api.example.com/users");
                const data = await res.json();
                setUsuarios(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUsuarios();
    }, []);

    if (loading) return <p>Cargando...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <ul>
            {usuarios.map(u => <li key={u.id}>{u.name}</li>)}
        </ul>
    );
}
```

---

> 💡 **Tip:** En React, nunca hagas la función de `useEffect` directamente `async`. Crea una función async **dentro** del useEffect y llámala.
