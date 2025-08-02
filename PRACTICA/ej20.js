const fibonacci = [0, 1];

for (let i = 2; i < 15; i++) {
    fibonacci[i] = fibonacci[i - 1] + fibonacci[i - 2];
}

console.log(`Primeros 15 números de Fibonacci: [${fibonacci.join(', ')}]`);

const pares = fibonacci.filter(num => num % 2 === 0);
console.log(`Números pares en la secuencia: [${pares.join(', ')}]`);
<footer>
     <p> camilo gaviria - F152t04
            <a href="../../index.html">Volver al índice</a>
        </p>
    </footer>