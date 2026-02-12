# 19 - ECMAScript Modules (ESM)

## import / export

Los **módulos ES** permiten dividir el código en archivos separados y compartir funcionalidades entre ellos. Es el sistema de módulos **estándar** de JavaScript moderno.

### export — Exportar desde un módulo

#### Named exports (exportaciones con nombre)

```javascript
// utils.js
export const PI = 3.14159;

export function sumar(a, b) {
    return a + b;
}

export const multiplicar = (a, b) => a * b;
```

#### Default export (exportación por defecto)

```javascript
// Componente.js
const Componente = () => {
    return "Hola";
};

export default Componente;
```

### import — Importar en otro módulo

```javascript
// Named imports (llaves obligatorias)
import { sumar, PI } from "./utils.js";

// Default import (sin llaves)
import Componente from "./Componente.js";

// Ambos
import Componente, { sumar, PI } from "./modulo.js";

// Renombrar
import { sumar as suma } from "./utils.js";

// Importar todo
import * as Utils from "./utils.js";
Utils.sumar(1, 2);
```

### Named vs Default

| Característica | Named Export | Default Export |
|---|---|---|
| Cantidad por archivo | Múltiples | Solo 1 |
| Importación | Con `{ }` | Sin `{ }` |
| Nombre al importar | Debe coincidir | Puede ser cualquiera |
| Uso típico | Funciones utilidad | Componente principal |

### 🔥 Conexión con React

**Cada archivo React es un módulo:**

```jsx
// Button.jsx (default export)
export default function Button({ text, onClick }) {
    return <button onClick={onClick}>{text}</button>;
}

// App.jsx (importando)
import Button from "./components/Button";
import { useState, useEffect } from "react";

function App() {
    const [count, setCount] = useState(0);
    return <Button text={`Count: ${count}`} onClick={() => setCount(count + 1)} />;
}

export default App;
```

---

> 💡 **Tip:** En React, la convención es usar **default export** para componentes y **named exports** para funciones utilitarias, constantes y hooks personalizados.
