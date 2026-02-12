# 08 - Shorthand Property Names

## Sintaxis abreviada para propiedades de objetos

Cuando el **nombre de la variable** coincide con el **nombre de la propiedad**, puedes usar la sintaxis abreviada.

### Forma larga (sin shorthand)

```javascript
const nombre = "María";
const edad = 25;

const persona = {
    nombre: nombre,
    edad: edad
};
```

### Forma corta (con shorthand) ✅

```javascript
const nombre = "María";
const edad = 25;

const persona = { nombre, edad };
// Equivale a: { nombre: "María", edad: 25 }
```

### También funciona con funciones

```javascript
// Forma larga
const obj = {
    saludar: function() {
        return "Hola";
    }
};

// Forma corta (shorthand method)
const obj = {
    saludar() {
        return "Hola";
    }
};
```

### 🔥 Conexión con React

En React usamos shorthand **constantemente**:

```jsx
// Pasando state como props
const nombre = "María";
const edad = 25;

// Sin shorthand:
<Perfil nombre={nombre} edad={edad} />

// Al construir objetos para el estado:
const [form, setForm] = useState({ nombre, edad });
```

También al actualizar estado:

```jsx
const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
};
```

---

> 💡 **Tip:** Shorthand hace el código más limpio y legible. Úsalo siempre que puedas.
