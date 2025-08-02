const votos = ["Ana", "Carlos", "Ana", "María", "Carlos", "Ana", "Luis", "María", "Carlos", "Ana"];

const conteo = {};

for (let i = 0; i < votos.length; i++) {
    const candidato = votos[i];
    if (conteo[candidato]) {
        conteo[candidato]++;
    } else {
        conteo[candidato] = 1;
    }
}

console.log("Conteo de votos:");
for (const candidato in conteo) {
    console.log(`${candidato}: ${conteo[candidato]}`);
}
let ganador = "";
let maxVotos = 0;

for (const candidato in conteo) {
    if (conteo[candidato] > maxVotos) {
        maxVotos = conteo[candidato];
        ganador = candidato;
    }
}
console.log(`El ganador es ${ganador} con ${maxVotos} votos.`);
<footer>
     <p> camilo gaviria - F152t04
            <a href="../../index.html">Volver al índice</a>
        </p>
    </footer>