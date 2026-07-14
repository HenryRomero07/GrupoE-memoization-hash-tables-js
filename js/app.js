class  SolucionadorEficiente {
    constructor(){
         // Tabla Hash que almacena los resultados ya calculados
        this.cache = new Map;
    }

    /**
     * Calcula el número de Fibonacci de forma tradicional
     * recalcula los mismos valores varias veces.
     */
    fibonacci(n) {
        // Caso base: Fibonacci de 0 es 0.
        if (n == 0) {
            return 0;
        }
        // Caso base: Fibonacci de 1 es 1.
        else if (n == 1) {
            return 1;
        }
        // Llamadas recursivas para calcular el resultado.
        return this.fibonacci(n - 1) + this.fibonacci(n - 2);
    }

    /**
     * Calcula el número de Fibonacci utilizando memoización.
     * Los resultados se almacenan en una tabla Hash para eviatr repetir operaciones
     */
    fibonacciOptimizado(n) {
        // Caso base: Fibonacci de 0 es 0.
        if (n == 0) {
            return 0;
        }
        // Caso base: Fibonacci de 1 es 1.
        else if (n == 1) {
            return 1;
        }
        // Verifica si el resultado ya fue calculado.
        if (this.cache.has(n)) {
            return this.cache.get(n);
        }
        // Calcula el resultado utilizando llamadas recursivas.
        let resultado = this.fibonacciOptimizado(n - 1) + this.fibonacciOptimizado(n - 2);
        // Guarda el resultado en la tabla Hash
        this.cache.set(n, resultado);
        // Devuelve el resultado obtenido.
        return resultado;
    }

}