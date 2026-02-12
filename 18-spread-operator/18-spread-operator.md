# 18 - Spread Operator

## El operador de propagación (`...`)

El **spread operator** (`...`) permite "expandir" o "desparramar" los elementos de un array u objeto. Es **fundamental** en React para manejar estado de forma inmutable.

### Spread con Arrays

```javascript
const frutas = ["🍎", "🍌", "🍊"];
const masFrutas = [...frutas, "🍇", "🍓"];
// ["🍎", "🍌", "🍊", "🍇", "🍓"]
```

### Spread con Objetos

```javascript
const persona = { nombre: "María", edad: 25 };
const personaActualizada = { ...persona, edad: 26 };
// { nombre: "María", edad: 26 }
```

### Copiar arrays/objetos

```javascript
const original = [1, 2, 3];
const copia = [...original];  // Copia superficial (shallow copy)

const objOriginal = { a: 1, b: 2 };
const objCopia = { ...objOriginal };  // Copia superficial
```

### Combinar arrays/objetos

```javascript
const arr1 = [1, 2];
const arr2 = [3, 4];
const combinado = [...arr1, ...arr2];  // [1, 2, 3, 4]

const base = { tema: "oscuro", idioma: "es" };
const custom = { idioma: "en", fontSize: 16 };
const config = { ...base, ...custom };  // { tema: "oscuro", idioma: "en", fontSize: 16 }
```

> ⚠️ Si hay propiedades duplicadas, **la última gana**.

### Rest operator (el "opuesto")

```javascript
const { nombre, ...resto } = { nombre: "María", edad: 25, ciudad: "Lima" };
// nombre = "María", resto = { edad: 25, ciudad: "Lima" }
```

### 🔥 Conexión con React

El spread es **imprescindible** en React para actualizar estado:

```jsx
// Agregar elemento a un array en el estado
setItems(prev => [...prev, nuevoItem]);

// Actualizar una propiedad de un objeto en el estado
setUser(prev => ({ ...prev, nombre: "Carlos" }));

// Pasar todas las props de un objeto
<Componente {...props} />

// Eliminar un elemento del array
setItems(prev => prev.filter(item => item.id !== idAEliminar));
```

---

> 💡 **Tip:** En React **nunca** mutes el estado directamente. Siempre crea un nuevo objeto/array con spread.
