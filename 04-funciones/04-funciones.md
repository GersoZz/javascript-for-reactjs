# 04 - Funciones de JavaScript

## ¿Qué es una función?

Una función es un **bloque de código reutilizable** que realiza una tarea específica.

### Declaración de función (Function Declaration)

```javascript
function saludar() {
    console.log("¡Hola!");
}

saludar(); // Llama a la función
```

### Expresión de función (Function Expression)

```javascript
const saludar = function() {
    console.log("¡Hola!");
};

saludar();
```

### ¿Cuál es la diferencia?

| Característica | Declaration | Expression |
|---|---|---|
| Hoisting | ✅ Sí (se puede llamar antes de declararla) | ❌ No |
| Nombre | Tiene nombre propio | Puede ser anónima |
| Uso en React | Poco común | Común |

### Funciones que retornan valores

```javascript
function sumar(a, b) {
    return a + b;
}

const resultado = sumar(5, 3); // resultado = 8
```

### 🔥 Conexión con React

En React, **los componentes son funciones** que retornan JSX (HTML):

```jsx
function MiComponente() {
    return <h1>Hola Mundo</h1>;
}
```

Entender funciones es **literalmente** entender la base de React.

---

> 💡 **Tip:** Si una función no tiene `return`, retorna `undefined` por defecto.
