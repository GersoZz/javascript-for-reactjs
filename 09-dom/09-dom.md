# 09 - Manipulación del DOM

## ¿Qué es el DOM?

El **DOM** (Document Object Model) es la representación en memoria del HTML de tu página. JavaScript puede **leer y modificar** el DOM para hacer páginas interactivas.

### Seleccionar elementos

```javascript
// Por ID
const titulo = document.getElementById("mi-titulo");

// Por selector CSS (el primero que encuentre)
const parrafo = document.querySelector(".mi-clase");

// Todos los que coincidan
const items = document.querySelectorAll("li");
```

### Modificar contenido

```javascript
titulo.textContent = "Nuevo título";           // Solo texto
titulo.innerHTML = "<em>Título en itálica</em>"; // Con HTML
```

### Modificar estilos

```javascript
titulo.style.color = "red";
titulo.style.fontSize = "24px";
```

### Crear y agregar elementos

```javascript
const nuevoParrafo = document.createElement("p");
nuevoParrafo.textContent = "Soy un párrafo nuevo";
document.body.appendChild(nuevoParrafo);
```

### Escuchar eventos

```javascript
const boton = document.querySelector("#mi-boton");
boton.addEventListener("click", function() {
    alert("¡Hiciste click!");
});
```

### 🔥 Conexión con React

React se encarga de la manipulación del DOM **por nosotros**. Esto es lo que lo hace tan poderoso:

| JavaScript puro | React |
|---|---|
| `document.getElementById()` | No necesario, React gestiona el DOM |
| `element.textContent = "..."` | JSX: `<p>{variable}</p>` |
| `element.addEventListener("click", fn)` | `<button onClick={fn}>` |
| `document.createElement()` | Retornar JSX |

**¿Por qué aprender DOM entonces?**
- Para entender qué hace React internamente
- Para apreciar cuánto trabajo nos ahorra React
- Para depurar problemas

---

> 💡 **Tip:** En React, casi **nunca** manipularás el DOM directamente. Si necesitas hacerlo, usarás `useRef()`.
