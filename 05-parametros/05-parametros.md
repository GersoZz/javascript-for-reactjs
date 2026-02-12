# 05 - Parámetros de Funciones

## Pasando datos a las funciones

Los **parámetros** son variables que reciben las funciones cuando las llamamos.

### Sintaxis básica

```javascript
function saludar(nombre) {
    console.log("Hola, " + nombre);
}

saludar("María");  // "Hola, María"
saludar("Carlos"); // "Hola, Carlos"
```

- **Parámetro**: La variable en la declaración (`nombre`)
- **Argumento**: El valor que pasamos al llamar la función (`"María"`)

### Múltiples parámetros

```javascript
function presentar(nombre, edad, ciudad) {
    console.log(`${nombre} tiene ${edad} años y vive en ${ciudad}`);
}

presentar("Ana", 25, "Lima");
```

### ¿Qué pasa si no paso un argumento?

```javascript
function saludar(nombre) {
    console.log("Hola, " + nombre);
}

saludar(); // "Hola, undefined" ← ¡JavaScript no da error!
```

### 🔥 Conexión con React

En React, los componentes reciben datos a través de **props** (propiedades), que son básicamente **parámetros de la función**:

```jsx
function Saludo(props) {
    return <h1>Hola, {props.nombre}</h1>;
}

// Uso:
<Saludo nombre="María" />
```

Entender parámetros = entender props en React.

---

> 💡 **Tip:** JavaScript no verifica cuántos argumentos pasas. No da error si pasas de más o de menos.
