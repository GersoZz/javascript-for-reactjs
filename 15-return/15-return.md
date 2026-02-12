# 15 - Return en JavaScript

## Retornando valores desde funciones

El `return` es la forma en que una función **devuelve un valor** al código que la llamó. En React, `return` define **qué se renderiza** en pantalla.

### Return explícito

```javascript
function sumar(a, b) {
    return a + b;  // Retorna el resultado
}

const resultado = sumar(5, 3);  // resultado = 8
```

### Return implícito (arrow functions)

```javascript
// Con llaves: return EXPLÍCITO obligatorio
const sumar = (a, b) => {
    return a + b;
};

// Sin llaves: return IMPLÍCITO
const sumar = (a, b) => a + b;
```

### Sin return = undefined

```javascript
function sinReturn() {
    console.log("Hola");
    // No hay return
}

const resultado = sinReturn(); // undefined
```

### Return detiene la función

```javascript
function verificarEdad(edad) {
    if (edad < 0) {
        return "Edad inválida";  // La función se detiene aquí
    }
    return `Tienes ${edad} años`;
}
```

### Retornando diferentes tipos

```javascript
const retornaNumero = () => 42;
const retornaString = () => "Hola";
const retornaArray = () => [1, 2, 3];
const retornaObjeto = () => ({ nombre: "María" });
const retornaFuncion = () => () => "Soy una función retornada";
```

### 🔥 Conexión con React

En React, el `return` define **la UI** del componente:

```jsx
// Return explícito
const Componente = () => {
    return (
        <div>
            <h1>Hola</h1>
        </div>
    );
};

// Return implícito (componentes simples)
const Titulo = () => <h1>Hola</h1>;

// Return condicional (renderizado condicional)
const Mensaje = ({ logueado }) => {
    if (logueado) {
        return <p>Bienvenido</p>;
    }
    return <p>Inicia sesión</p>;
};
```

### ⚠️ Cuidado con los paréntesis en el return

```jsx
// ❌ Esto retorna undefined (el return está solo en la línea)
const Componente = () => {
    return
        <h1>Hola</h1>;
};

// ✅ Esto funciona (paréntesis después del return)
const Componente = () => {
    return (
        <h1>Hola</h1>
    );
};
```

---

> 💡 **Tip:** En React, si tu componente tiene más de una línea de JSX, siempre usa paréntesis después del `return`.
