const temperaturas = [22, 25, 19, 27, 24, 21, 26];
let sumaTemperaturas = 0;
let diasConTemperaturaAlta = 0;
let diasConTemperaturaBaja = 0;
for (let i = 0; i < temperaturas.length; i++) {
    sumaTemperaturas += temperaturas[i];
    if (temperaturas[i] > 24) {
        diasConTemperaturaAlta++;
    } else if (temperaturas[i] < 20) {
        diasConTemperaturaBaja++;
    }
}
console.log(`Temperatura promedio: ${(sumaTemperaturas / temperaturas.length).toFixed(2)}`);
console.log(`Días con temperatura alta: ${diasConTemperaturaAlta}`);
console.log(`Días con temperatura baja: ${diasConTemperaturaBaja}`);
<footer>
     <p> camilo gaviria - F152t04
            <a href="../../index.html">Volver al índice</a>
        </p>
    </footer>