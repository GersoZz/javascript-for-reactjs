// ============================================
// 19 - ECMAScript Modules - Archivo de utilidades
// ============================================
// Este archivo EXPORTA funciones y constantes

// --- Named exports ---

// Exportar constantes
export const PI = 3.14159;
export const GRAVEDAD = 9.8;
export const APP_NAME = "Mi Aplicación";

// Exportar funciones
export function sumar(a, b) {
    return a + b;
}

export function restar(a, b) {
    return a - b;
}

export const multiplicar = (a, b) => a * b;

export const dividir = (a, b) => {
    if (b === 0) throw new Error("No se puede dividir por cero");
    return a / b;
};

// Exportar una función más compleja
export function calcularAreaCirculo(radio) {
    return PI * radio * radio;
}

// Exportar un objeto
export const config = {
    tema: "oscuro",
    idioma: "es",
    version: "1.0.0",
};

// Exportar un array
export const colores = ["rojo", "verde", "azul", "amarillo"];

// --- Default export ---
// Solo puede haber UN default export por archivo

const Calculadora = {
    sumar,
    restar,
    multiplicar,
    dividir,
    historial: [],
    calcular(operacion, a, b) {
        let resultado;
        switch (operacion) {
            case "+": resultado = this.sumar(a, b); break;
            case "-": resultado = this.restar(a, b); break;
            case "*": resultado = this.multiplicar(a, b); break;
            case "/": resultado = this.dividir(a, b); break;
            default: throw new Error("Operación no válida");
        }
        this.historial.push({ operacion, a, b, resultado });
        return resultado;
    },
};

export default Calculadora;
