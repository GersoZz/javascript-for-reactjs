// ============================================
// 03 - Configuración del Proyecto
// ============================================

// Este archivo se ejecuta cuando el HTML lo carga mediante <script>

// Puedes usar console.log() para ver mensajes en la consola
console.log("✅ El archivo JavaScript se cargó correctamente");

// También puedes modificar el HTML desde JavaScript
const output = document.getElementById("output");
if (output) {
    output.innerHTML = `
        <p>✅ <strong>JavaScript está funcionando correctamente</strong></p>
        <p>Node version recomendada: 18+</p>
        <p>Fecha actual: ${new Date().toLocaleDateString("es-ES")}</p>
    `;
}

// Verificación rápida
console.log("📦 Entorno configurado y listo para empezar");
console.log("📅 Fecha:", new Date().toLocaleDateString("es-ES"));
