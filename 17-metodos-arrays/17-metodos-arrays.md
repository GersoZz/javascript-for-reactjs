# 17 - Métodos de Arrays

## map, filter, forEach, find, reduce y más

Los métodos de arrays son **esenciales** para React. Se usan para transformar datos y renderizar listas.

### .map() — Transformar cada elemento

Crea un **nuevo array** aplicando una función a cada elemento.

```javascript
const numeros = [1, 2, 3, 4, 5];
const dobles = numeros.map(n => n * 2);
// [2, 4, 6, 8, 10]
```

### .filter() — Filtrar elementos

Crea un **nuevo array** solo con los elementos que cumplen una condición.

```javascript
const numeros = [1, 2, 3, 4, 5, 6];
const pares = numeros.filter(n => n % 2 === 0);
// [2, 4, 6]
```

### .forEach() — Iterar sin retornar

Ejecuta una función para cada elemento, pero **no retorna** un nuevo array.

```javascript
const nombres = ["Ana", "Carlos", "María"];
nombres.forEach(nombre => console.log(nombre));
```

### .find() — Encontrar un elemento

Retorna el **primer** elemento que cumple la condición.

```javascript
const usuarios = [{ id: 1, nombre: "Ana" }, { id: 2, nombre: "Carlos" }];
const encontrado = usuarios.find(u => u.id === 2);
// { id: 2, nombre: "Carlos" }
```

### .concat() — Unir arrays

Crea un **nuevo array** combinando dos o más arrays.

```javascript
const arr1 = [1, 2];
const arr2 = [3, 4];
const combinado = arr1.concat(arr2);
// [1, 2, 3, 4]
```

### .reduce() — Reducir a un solo valor

```javascript
const numeros = [1, 2, 3, 4, 5];
const suma = numeros.reduce((acc, n) => acc + n, 0);
// 15
```

### 🔥 Conexión con React

| Método | Uso en React |
|--------|-------------|
| `.map()` | Renderizar listas de componentes |
| `.filter()` | Filtrar datos antes de renderizar |
| `.find()` | Buscar un elemento específico |
| `.reduce()` | Calcular totales, agrupar datos |

```jsx
// .map() para renderizar listas (USO #1 en React)
{productos.map(producto => (
    <ProductCard key={producto.id} nombre={producto.nombre} />
))}

// .filter() + .map() para búsqueda
{productos
    .filter(p => p.nombre.includes(busqueda))
    .map(p => <ProductCard key={p.id} {...p} />)
}
```

> ⚠️ **Importante:** `.map()` retorna un nuevo array, `.forEach()` no. En React **siempre** usa `.map()` para renderizar listas.

---

> 💡 **Tip:** Estos métodos NO modifican el array original. Crean uno nuevo. Esto es fundamental en React donde el estado es **inmutable**.
