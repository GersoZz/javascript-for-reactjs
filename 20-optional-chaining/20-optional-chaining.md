# 20 - Optional Chaining

## Acceder a propiedades de forma segura

El **optional chaining** (`?.`) permite acceder a propiedades de objetos anidados sin que el código lance un error si alguna propiedad intermedia es `null` o `undefined`.

### El problema

```javascript
const usuario = {
    nombre: "María",
    // direccion no existe
};

// ❌ Esto lanza ERROR: Cannot read property 'ciudad' of undefined
console.log(usuario.direccion.ciudad);

// ✅ Con optional chaining: retorna undefined (sin error)
console.log(usuario.direccion?.ciudad);
```

### Sintaxis

```javascript
obj?.propiedad        // Propiedad opcional
obj?.[expresion]      // Propiedad computada opcional
obj?.metodo()         // Método opcional
arr?.[index]          // Índice de array opcional
```

### Encadenamiento

```javascript
const valor = obj?.nivel1?.nivel2?.nivel3;
// Si cualquier nivel es null/undefined, retorna undefined
```

### Con nullish coalescing (`??`)

```javascript
const ciudad = usuario.direccion?.ciudad ?? "Ciudad no especificada";
// Si es undefined/null → usa el valor por defecto
```

### 🔥 Conexión con React

En React, los datos de APIs pueden llegar incompletos o aún no haber cargado:

```jsx
function Perfil({ usuario }) {
    return (
        <div>
            <h1>{usuario?.nombre ?? "Cargando..."}</h1>
            <p>{usuario?.direccion?.ciudad ?? "Sin ciudad"}</p>
            <img src={usuario?.avatar?.url} alt="Avatar" />
        </div>
    );
}
```

También es útil con:
```jsx
// Datos de API que aún no cargan
const [data, setData] = useState(null);
<p>{data?.results?.length} resultados</p>

// Callbacks opcionales
props.onChange?.(value);
```

---

> 💡 **Tip:** Usa optional chaining cuando no estés seguro de que un objeto o propiedad exista. Es mejor que múltiples `if` anidados.
