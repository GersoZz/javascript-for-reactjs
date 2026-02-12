# 16 - Template Literals (String Literals)

## Strings con superpoderes

Los **template literals** (o template strings) permiten crear strings con **interpolación de variables**, **multilínea** y **expresiones embebidas**.

### Sintaxis: backticks (\`\`)

```javascript
// String tradicional (comillas)
const saludo = "Hola, " + nombre + ". Tienes " + edad + " años.";

// Template literal (backticks) ✅
const saludo = `Hola, ${nombre}. Tienes ${edad} años.`;
```

### Interpolación de variables

```javascript
const nombre = "María";
const edad = 25;

console.log(`${nombre} tiene ${edad} años`);
// "María tiene 25 años"
```

### Expresiones dentro de ${}

```javascript
console.log(`2 + 3 = ${2 + 3}`);           // "2 + 3 = 5"
console.log(`Es mayor: ${edad >= 18}`);      // "Es mayor: true"
console.log(`Nombre en mayúsculas: ${nombre.toUpperCase()}`);
```

### Strings multilínea

```javascript
// Tradicional (necesitas \n)
const html = "<div>\n  <h1>Hola</h1>\n</div>";

// Template literal ✅
const html = `
  <div>
    <h1>Hola</h1>
  </div>
`;
```

### 🔥 Conexión con React

Template literals se usan en React para:

```jsx
// Clases CSS dinámicas
<div className={`card ${isActive ? "active" : ""}`}>

// URLs dinámicas
<img src={`https://api.com/users/${userId}/avatar`} />

// Estilos dinámicos
<div style={{ fontSize: `${size}px` }}>

// Concatenación de texto
<p>{`${user.nombre} ${user.apellido}`}</p>
```

---

> 💡 **Tip:** Siempre que necesites combinar strings con variables, usa template literals en lugar de concatenación con `+`.
