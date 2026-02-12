# 06 - Parámetros por Defecto

## Valores predeterminados en funciones

Los **parámetros por defecto** permiten asignar un valor a un parámetro cuando no se pasa un argumento.

### Sintaxis

```javascript
function saludar(nombre = "Mundo") {
    console.log("Hola, " + nombre);
}

saludar();         // "Hola, Mundo"     ← usa el valor por defecto
saludar("María");  // "Hola, María"     ← usa el valor pasado
```

### Antes de ES6 (la forma antigua)

```javascript
function saludar(nombre) {
    nombre = nombre || "Mundo";  // Si nombre es falsy, usa "Mundo"
    console.log("Hola, " + nombre);
}
```

### Con ES6+ (la forma moderna ✅)

```javascript
function saludar(nombre = "Mundo") {
    console.log("Hola, " + nombre);
}
```

### Múltiples parámetros con valores por defecto

```javascript
function crearUsuario(nombre = "Anónimo", rol = "usuario", activo = true) {
    return { nombre, rol, activo };
}
```

### 🔥 Conexión con React

En React, los **valores por defecto** se usan para:

1. **Props con valores predeterminados:**
```jsx
function Boton({ texto = "Click aquí", color = "blue" }) {
    return <button style={{ backgroundColor: color }}>{texto}</button>;
}

<Boton />                    // texto="Click aquí", color="blue"
<Boton texto="Enviar" />     // texto="Enviar", color="blue"
```

2. **defaultProps** (forma clásica, menos usada hoy):
```jsx
Boton.defaultProps = {
    texto: "Click aquí",
    color: "blue"
};
```

---

> 💡 **Tip:** Usa parámetros por defecto siempre que una función tenga un valor "razonable" en caso de que no se pase un argumento.
