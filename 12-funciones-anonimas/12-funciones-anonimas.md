# 12 - Funciones Anónimas

## Funciones sin nombre

Una **función anónima** es una función que no tiene nombre. Se almacena en una variable o se pasa como argumento.

### Función con nombre vs anónima

```javascript
// Con nombre
function saludar() {
    console.log("Hola");
}

// Anónima (almacenada en variable)
const saludar = function() {
    console.log("Hola");
};
```

### ¿Cuándo se usan?

Las funciones anónimas se usan principalmente como:

1. **Callbacks** (funciones que se pasan a otras funciones):
```javascript
setTimeout(function() {
    console.log("Pasaron 2 segundos");
}, 2000);
```

2. **Event handlers**:
```javascript
boton.addEventListener("click", function() {
    console.log("Click!");
});
```

3. **Métodos de arrays**:
```javascript
const numeros = [1, 2, 3];
const dobles = numeros.map(function(n) {
    return n * 2;
});
```

### 🔥 Conexión con React

En React las funciones anónimas aparecen constantemente:

```jsx
// Como event handler
<button onClick={function() { setCount(count + 1) }}>
    Incrementar
</button>

// En .map() para renderizar listas
{usuarios.map(function(usuario) {
    return <li key={usuario.id}>{usuario.nombre}</li>;
})}
```

> En la práctica, en React se usan más las **arrow functions** (tema siguiente) que son una forma más corta de funciones anónimas.

---

> 💡 **Tip:** Las funciones anónimas son la base para entender arrow functions, callbacks y programación funcional en JavaScript.
