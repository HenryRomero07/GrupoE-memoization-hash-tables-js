class Rendimiento {
    constructor() {
        this.inicio = 0;
        this.fin = 0;
        this.tiempo = 0;
    }

    // Mide el tiempo de ejecución de una función con un argumento N. 
    medir(funcionAlgoritmica, n) {
        this.inicio = performance.now();
        const resultado = funcionAlgoritmica(n);
        this.fin = performance.now();
        this.tiempo = this.fin - this.inicio;
        return { resultado, tiempo: this.tiempo };
    }

    // Mide el rendimiento promedio ejecutando la función varias veces (iteraciones).
    medirPromedio(funcionAlgoritmica, n, iteraciones = 10) {
        let tiempoTotal = 0;
        let ultimoResultado = null;

        for (let i = 0; i < iteraciones; i++) {
            this.inicio = performance.now();
            ultimoResultado = funcionAlgoritmica(n);
            this.fin = performance.now();
            tiempoTotal += (this.fin - this.inicio);
        }

        this.tiempo = tiempoTotal / iteraciones;
        return { resultado: ultimoResultado, tiempoPromedio: this.tiempo };
    }

    reiniciar() {
        this.inicio = 0;
        this.fin = 0;
        this.tiempo = 0;
    }

    // Permite comparar el impacto algorítmico real independiente del hardware.
    estimarLlamadasRecurrentesCPU(n, esOptimizado = false) {
        if (n <= 1) return 1;
        
        if (esOptimizado) {
            // El método de Franz con Map procesa (2 * N) - 1 operaciones la primera vez.
            return (2 * n) - 1;
        } else {
            // Fórmula exacta de Binet para el total de llamadas de F(N) recursivo puro.
            const phi = (1 + Math.sqrt(5)) / 2; 
            const psi = (1 - Math.sqrt(5)) / 2; 
            return Math.round((2 * (Math.pow(phi, n + 1) - Math.pow(psi, n + 1)) / Math.sqrt(5)) - 1);
        }
    }

    // Calcula la tasa de transferencia de operaciones de la CPU.
    calcularEficienciaProcesamiento(n, tiempoMilisegundos, esOptimizado = false) {
        const operacionesEstimadas = this.estimarLlamadasRecurrentesCPU(n, esOptimizado);
        
        if (tiempoMilisegundos <= 0) {
            return {
                operacionesEjecutadas: operacionesEstimadas,
                opsPorMilisegundo: Infinity,
                descripcion: "Uso óptimo de CPU (recuperado instantáneamente de la memoria caché)."
            };
        }

        const opsPorMilisegundo = operacionesEstimadas / tiempoMilisegundos;

        return {
            operacionesEjecutadas: operacionesEstimadas,
            opsPorMilisegundo: Number(opsPorMilisegundo.toFixed(2)),
            descripcion: esOptimizado 
                ? "Bajo impacto de CPU. Pocas operaciones ejecutadas con un consumo mínimo de recursos."
                : "Alto impacto de CPU. Millones de operaciones redundantes sobrecargando el hilo de procesamiento."
        };
    }

    /**
     * Compara los perfiles de impacto recibiendo los tiempos ya calculados externamente.
     * Esto evita recalcular el método tradicional lento si no es necesario.
     */
    compararMetricasCalculadas(n, tiempoTradicional, tiempoOptimizado) {
        const cpuTradicional = this.calcularEficienciaProcesamiento(n, tiempoTradicional, false);
        const cpuOptimizada = this.calcularEficienciaProcesamiento(n, tiempoOptimizado, true);

        const factorReduccionCarga = cpuTradicional.operacionesEjecutadas / cpuOptimizada.operacionesEjecutadas;

        // Evitar divisiones erróneas si los tiempos son idénticos o 0
        const porcentajeAlivio = factorReduccionCarga > 1 
            ? ((1 - (1 / factorReduccionCarga)) * 100).toFixed(6) 
            : "0.000000";

        return {
            analisisTradicional: {
                tiempoMilisegundos: tiempoTradicional,
                operacionesCPU: cpuTradicional.operacionesEjecutadas,
                rendimientoOpsPorMs: cpuTradicional.opsPorMilisegundo
            },
            analisisOptimizado: {
                tiempoMilisegundos: tiempoOptimizado,
                operacionesCPU: cpuOptimizada.operacionesEjecutadas,
                rendimientoOpsPorMs: cpuOptimizada.opsPorMilisegundo
            },
            diagnosticoDeImpacto: {
                alivioCargaTrabajoCPU: `El algoritmo optimizado le ahorró a la CPU realizar el ${porcentajeAlivio}% de los cálculos redundantes.`,
                factorEsfuerzoDisminuido: `El procesador tuvo que trabajar ${Number(factorReduccionCarga.toFixed(2))} veces MENOS utilizando la tabla hash.`
            }
        };
    }
}