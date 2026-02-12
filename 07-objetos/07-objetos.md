# 07 - Objetos de JavaScript

## ¿Qué es un objeto?

Un **objeto** es una colección de **propiedades** (pares clave-valor). Es la estructura de datos más importante en JavaScript y en React.

### Crear un objeto

```javascript
const persona = {
    nombre: "María",
    edad: 25,
    ciudad: "Lima"
};
```

### Acceder a propiedades

```javascript
// Notación de punto (la más común)
console.log(persona.nombre);  // "María"

// Notación de corchetes (útil con variables)
const propiedad = "edad";
console.log(persona[propiedad]);  // 25
```

### Modificar propiedades

```javascript
persona.edad = 26;
persona.profesion = "Desarrolladora";  // Agrega nueva propiedad
```

### Objetos anidados

```javascript
const usuario = {
    nombre: "Carlos",
    direccion: {
        calle: "Av. Principal 123",
        ciudad: "Bogotá"
    }
};

console.log(usuario.direccion.ciudad);  // "Bogotá"
```

### Métodos (funciones dentro de objetos)

```javascript
const calculadora = {
    sumar(a, b) {
        return a + b;
    },
    restar(a, b) {
        return a - b;
    }
};
```

### 🔥 Conexión con React

En React, **todo es objetos**:

- **Props** es un objeto: `{ nombre: "María", edad: 25 }`
- **State** es un objeto: `{ contador: 0, activo: true }`
- **Style inline** es un objeto: `{ color: "red", fontSize: "16px" }`
- **Eventos** son objetos: `event.target.value`

```jsx
// Las props son un objeto
function Tarjeta(props) {
    return <h1>{props.titulo}</h1>;
}

// El estado es un objeto
const [usuario, setUsuario] = useState({ nombre: "", email: "" });
```

---

> 💡 **Tip:** Los objetos en JavaScript son **mutables**. En React, nunca mutes el estado directamente; siempre crea un nuevo objeto.
