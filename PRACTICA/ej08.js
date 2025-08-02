const numeros = 17;
const esprimo = true;
console.log(`Verificando si ${numeros} es un número primo...`);
for (let i = 2; i < numeros; i++) {
    if (numeros % i === 0) {
        esprimo = false;
        break;
    }
}
if (esprimo) {
    console.log(`${numeros} es un número primo.`);
} else {
    console.log(`${numeros} no es un número primo.`);
}
<footer>
     <p> camilo gaviria - F152t04
            <a href="../../index.html">Volver al índice</a>
        </p>
    </footer>