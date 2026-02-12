# 11 - Destructuring de Objetos

## Extraer propiedades de un objeto en variables

El **destructuring** es una forma elegante de extraer valores de un objeto y asignarlos a variables individuales.

### Sintaxis básica

```javascript
const persona = { nombre: "María", edad: 25, ciudad: "Lima" };

// Sin destructuring
const nombre = persona.nombre;
const edad = persona.edad;

// Con destructuring ✅
const { nombre, edad, ciudad } = persona;
```

### Renombrar variables

```javascript
const { nombre: nombreUsuario, edad: edadUsuario } = persona;
// nombreUsuario = "María", edadUsuario = 25
```

### Valores por defecto

```javascript
const { nombre, telefono = "No proporcionado" } = persona;
// telefono = "No proporcionado" (porque no existe en persona)
```

### Destructuring en parámetros de función

```javascript
// Sin destructuring
function saludar(persona) {
    console.log("Hola, " + persona.nombre);
}

// Con destructuring ✅
function saludar({ nombre, edad }) {
    console.log(`Hola, ${nombre}. Tienes ${edad} años.`);
}
```

### Destructuring anidado

```javascript
const usuario = {
    nombre: "Carlos",
    direccion: { ciudad: "Bogotá", pais: "Colombia" }
};

const { direccion: { ciudad, pais } } = usuario;
```

### 🔥 Conexión con React

El destructuring es **esencial** en React. Se usa en:

1. **Destructuring de props** (la forma más común):
```jsx
function Saludo({ nombre, edad }) {
    return <p>Hola, {nombre}. Tienes {edad} años.</p>;
}
```

2. **Destructuring de useState**:
```jsx
const [contador, setContador] = useState(0);
// Esto es destructuring de un ARRAY
```

3. **Destructuring de eventos**:
```jsx
const handleChange = ({ target: { name, value } }) => {
    setForm(prev => ({ ...prev, [name]: value }));
};
```

---

> 💡 **Tip:** El destructuring no modifica el objeto original, solo extrae copias de sus valores.
