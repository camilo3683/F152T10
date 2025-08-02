const ventas = [100, 120, 130, 125, 140, 150, 160, 155, 170, 180];

let maxRacha = 1;
let rachaActual = 1;
let inicioMaxRacha = 0;
let inicioRacha = 0;

for (let i = 1; i < ventas.length; i++) {
    if (ventas[i] > ventas[i - 1]) {
        rachaActual++;
        if (rachaActual > maxRacha) {
            maxRacha = rachaActual;
            inicioMaxRacha = inicioRacha;
        }
    } else {
        rachaActual = 1;
        inicioRacha = i;
    }
}

const mejorRacha = ventas.slice(inicioMaxRacha, inicioMaxRacha + maxRacha);

console.log(`Mejor racha de ventas crecientes: [${mejorRacha.join(', ')}]`);
console.log(`Longitud de la mejor racha: ${maxRacha}`);

<footer>
     <p> camilo gaviria - F152t04
            <a href="../../index.html">Volver al índice</a>
        </p>
    </footer>