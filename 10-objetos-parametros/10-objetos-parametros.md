# 10 - Objetos como Parámetros

## Pasando objetos a funciones

En lugar de pasar muchos parámetros individuales, podemos pasar **un solo objeto**. Esto hace el código más limpio y flexible.

### El problema con muchos parámetros

```javascript
// Difícil de leer y recordar el orden
function crearUsuario(nombre, edad, email, ciudad, rol, activo) {
    // ...
}

crearUsuario("María", 25, "maria@email.com", "Lima", "admin", true);
```

### La solución: pasar un objeto

```javascript
function crearUsuario(datos) {
    console.log(`${datos.nombre} (${datos.email})`);
}

crearUsuario({
    nombre: "María",
    email: "maria@email.com",
    edad: 25,
    ciudad: "Lima"
});
```

### Ventajas

1. **No importa el orden** de las propiedades
2. **Más legible** al llamar la función
3. **Fácil de extender** (agregar más propiedades sin romper nada)
4. **Auto-documentado** (sabes qué es cada valor)

### 🔥 Conexión con React

En React, los componentes reciben **un objeto `props`**:

```jsx
// React pasa TODAS las props como un solo objeto
function Tarjeta(props) {
    return (
        <div>
            <h2>{props.titulo}</h2>
            <p>{props.descripcion}</p>
            <span>Autor: {props.autor}</span>
        </div>
    );
}

// Uso:
<Tarjeta titulo="Mi Post" descripcion="Un gran post" autor="María" />
// React internamente crea: { titulo: "Mi Post", descripcion: "Un gran post", autor: "María" }
```

---

> 💡 **Tip:** Si una función necesita más de 2-3 parámetros, considera usar un objeto en su lugar.
