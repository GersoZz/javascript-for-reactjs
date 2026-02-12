# 03 - Configuración del Proyecto

## Configurando nuestro entorno de trabajo

### Estructura básica de un proyecto web

Para trabajar con JavaScript en el navegador, necesitamos al menos un archivo HTML y un archivo JS.

### Archivo HTML base

El archivo `index.html` incluido en esta carpeta es nuestra plantilla base. Observa cómo se vincula un archivo JavaScript:

```html
<script src="app.js"></script>
```

### El atributo `type="module"`

Cuando trabajemos con **módulos ES6** (import/export), necesitaremos agregar:

```html
<script type="module" src="app.js"></script>
```

> 🔥 **En React:** No te preocuparás por esto porque herramientas como Vite o Create React App lo configuran automáticamente.

### Usando la consola del navegador

1. Abre `index.html` con **Live Server** (click derecho → "Open with Live Server")
2. Abre las **DevTools** del navegador (F12 o Ctrl+Shift+I)
3. Ve a la pestaña **Console**
4. Ahí verás la salida de `console.log()`

### Usando Node.js

Para los ejemplos que no necesitan el navegador:

```bash
cd 03-configuracion
node 03-configuracion.js
```

### Package.json (opcional por ahora)

Cuando lleguemos a React, usaremos `npm` para instalar dependencias. Por ahora, no necesitamos un `package.json`, pero es bueno saber qué es:

```bash
npm init -y   # Crea un package.json básico
```

---

> 💡 **Tip:** Acostúmbrate a tener siempre la consola del navegador abierta. Es tu mejor amiga para depurar código.
