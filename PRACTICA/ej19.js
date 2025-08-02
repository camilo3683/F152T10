const numeros = [64, 34, 25, 12, 22, 11, 90];

for (let i = 0; i < numeros.length - 1; i++) {
    for (let j = 0; j < numeros.length - 1 - i; j++) {
        if (numeros[j] > numeros[j + 1]) {
            // Intercambio
            let temp = numeros[j];
            numeros[j] = numeros[j + 1];
            numeros[j + 1] = temp;
            console.log(`Intercambio: ${numeros[j]} <-> ${numeros[j + 1]} => [${numeros.join(', ')}]`);
        }
    }
}

console.log(`Array ordenado: [${numeros.join(', ')}]`);
<footer>
     <p> camilo gaviria - F152t04
            <a href="../../index.html">Volver al índice</a>
        </p>
    </footer>