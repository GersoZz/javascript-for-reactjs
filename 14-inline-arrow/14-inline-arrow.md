# 14 - Inline Arrow Functions

## Arrow functions en una sola línea

Las **inline arrow functions** son arrow functions escritas directamente donde se necesitan, generalmente en una sola línea. Son extremadamente comunes en React.

### ¿Qué es "inline"?

"Inline" significa que la función se escribe **directamente donde se usa**, sin asignarla a una variable primero.

### Ejemplos

```javascript
// NO inline (guardada en variable)
const duplicar = n => n * 2;
numeros.map(duplicar);

// Inline (escrita directamente)
numeros.map(n => n * 2);
```

### Inline en event handlers

```javascript
// NO inline
const handleClick = () => {
    console.log("Click!");
};
boton.addEventListener("click", handleClick);

// Inline
boton.addEventListener("click", () => console.log("Click!"));
```

### Retornando objetos inline

```javascript
// ⚠️ Envolver en paréntesis para retornar objeto
const usuarios = nombres.map(nombre => ({ nombre, activo: true }));
```

### ¿Cuándo usar inline vs variable?

| Inline ✅ | Variable ✅ |
|-----------|-------------|
| Lógica simple (1 línea) | Lógica compleja (múltiples líneas) |
| Se usa una sola vez | Se reutiliza en varios lugares |
| Event handlers simples | Funciones con lógica de negocio |

### 🔥 Conexión con React

React está **lleno** de inline arrow functions:

```jsx
// Event handler inline
<button onClick={() => setCount(count + 1)}>+1</button>

// Renderizar listas
{items.map(item => <Item key={item.id} {...item} />)}

// Condicionales inline
{isAdmin && <AdminPanel />}

// Style dinámico
<div style={{ color: isActive ? "green" : "gray" }}>
```

---

> 💡 **Tip:** Si la función inline se vuelve muy larga (más de 1-2 líneas), extráela a una variable para mayor legibilidad.
