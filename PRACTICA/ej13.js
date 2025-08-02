for (let n = 2; n < 30; n++) {
    let suma = 0;
    for (let i = 1; i < n; i++) {
        if (n % i === 0) {
            suma += i;
        }
    }
    if (suma === n) {
        console.log(`${n} es un número perfecto`);
    }
}
<footer>
     <p> camilo gaviria - F152t04
            <a href="../../index.html">Volver al índice</a>
        </p>
    </footer>