const numeros = [1, 2, 3, 7, 8, 12, 13, 14, 15, 20];

let maxLongitud = 1;
let longitudActual = 1;
let inicioSecuencia = numeros[0];
let inicioMaxSecuencia = numeros[0];

for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] === numeros[i - 1] + 1) {
        longitudActual++;
    } else {
        if (longitudActual > maxLongitud) {
            maxLongitud = longitudActual;
            inicioMaxSecuencia = inicioSecuencia;
        }
        longitudActual = 1;
        inicioSecuencia = numeros[i];
    }
}
if (longitudActual > maxLongitud) {
    maxLongitud = longitudActual;
    inicioMaxSecuencia = inicioSecuencia;
}

const secuencia = [];
for (let i = 0; i < maxLongitud; i++) {
    secuencia.push(inicioMaxSecuencia + i);
}

console.log(`Secuencia consecutiva más larga: [${secuencia.join(', ')}]`);
<footer>
     <p> camilo gaviria - F152t04
            <a href="../../index.html">Volver al índice</a>
        </p>
    </footer>